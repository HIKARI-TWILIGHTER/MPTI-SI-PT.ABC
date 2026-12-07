import { Router, type Request, type Response } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { kandidatPemecatan, skPemecatan, pegawai, pegawaiLalu } from '../db/schema.ts';

const router = Router();

router.get('/kandidat', async (_req: Request, res: Response) => {
  const rows = await db.select().from(kandidatPemecatan);
  res.json(rows);
});

router.patch('/kandidat/:nip', async (req: Request, res: Response) => {
  const nip = String(req.params.nip);
  const { keputusan_atasan, catatan } = req.body;

  const updates: Record<string, string> = {};
  if (keputusan_atasan) updates.keputusan_atasan = keputusan_atasan;
  if (catatan !== undefined) updates.catatan = catatan;

  if (Object.keys(updates).length > 0) {
    await db.update(kandidatPemecatan)
      .set(updates)
      .where(eq(kandidatPemecatan.nip, nip));
  }
  res.json({ ok: true });
});

router.get('/early-notice', async (_req: Request, res: Response) => {
  const rows = await db.select().from(skPemecatan);
  res.json(rows);
});

router.post('/early-notice', async (req: Request, res: Response) => {
  const { id_sk, nip, tanggal_dibuat, tanggal_efektif, tenggat_tanggapan, alasan } = req.body;
  if (!id_sk || !nip || !alasan) {
    res.status(400).json({ error: 'Data early notice tidak lengkap' });
    return;
  }
  await db.insert(skPemecatan).values({
    id_sk,
    nip,
    tanggal_dibuat: tanggal_dibuat || new Date().toISOString().slice(0, 10),
    tanggal_efektif: tanggal_efektif || new Date().toISOString().slice(0, 10),
    tenggat_tanggapan: tenggat_tanggapan || new Date().toISOString().slice(0, 10),
    alasan,
  }).onConflictDoNothing();

  res.status(201).json({ ok: true });
});

router.post('/proses/:nip', async (req: Request, res: Response) => {
  const nip = String(req.params.nip);
  const alasan = typeof req.body?.alasan === 'string' ? req.body.alasan : 'Keputusan rapat petinggi';

  const [target] = await db.select().from(pegawai).where(eq(pegawai.nip, nip));
  if (!target) {
    res.status(404).json({ error: 'Pegawai tidak ditemukan' });
    return;
  }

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
  res.json({ ok: true });
});

router.get('/pegawai-lalu', async (_req: Request, res: Response) => {
  const rows = await db.select().from(pegawaiLalu);
  res.json(rows);
});

export default router;
