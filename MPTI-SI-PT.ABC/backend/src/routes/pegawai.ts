import { Router, type Request, type Response } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { pegawai, pegawaiLalu } from '../db/schema.ts';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const rows = await db.select().from(pegawai);
  res.json(rows);
});

router.post('/', async (req: Request, res: Response) => {
  const {
    nip, nik, nama, jenis_kelamin, tanggal_lahir,
    status_pernikahan, kk, pendidikan_terakhir, jabatan, tanggal_masuk,
  } = req.body;

  if (!nip || !nama || !jabatan) {
    res.status(400).json({ error: 'NIP, nama, dan jabatan wajib diisi' });
    return;
  }

  await db.insert(pegawai).values({
    nip,
    nik: nik || '1371010000000000',
    nama,
    jenis_kelamin: jenis_kelamin || 'L',
    tanggal_lahir: tanggal_lahir || '1998-01-01',
    status_pernikahan: status_pernikahan || 'Belum Menikah',
    kk: kk || '1371010000000000',
    pendidikan_terakhir: pendidikan_terakhir || 'S1',
    jabatan,
    tanggal_masuk: tanggal_masuk || new Date().toISOString().slice(0, 10),
  }).onConflictDoNothing();

  res.status(201).json({ ok: true, nip });
});

router.delete('/:nip', async (req: Request, res: Response) => {
  const nip = String(req.params.nip);
  const alasan = typeof req.body?.alasan === 'string' ? req.body.alasan : 'Diberhentikan';

  const [target] = await db.select().from(pegawai).where(eq(pegawai.nip, nip));
  if (target) {
    await db.insert(pegawaiLalu).values({
      nip: target.nip,
      nik: target.nik,
      nama: target.nama,
      tanggal_masuk: target.tanggal_masuk,
      jabatan_terakhir: target.jabatan,
      alasan_pemecatan: alasan,
      tanggal_pemecatan: new Date().toISOString().slice(0, 10),
    }).onConflictDoNothing();
    await db.delete(pegawai).where(eq(pegawai.nip, nip));
  }

  res.json({ ok: true });
});

export default router;
