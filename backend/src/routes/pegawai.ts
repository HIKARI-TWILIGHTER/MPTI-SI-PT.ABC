import { Router, type Request, type Response } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { pegawai } from '../db/schema.ts';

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



export default router;
