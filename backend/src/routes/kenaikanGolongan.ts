import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { pegawai, tawaranKenaikanGolongan as tawaran } from '../db/schema.ts';

const router = Router();

router.get('/', async (_req, res) => {
  res.json(await db.select().from(tawaran));
});

router.patch('/:nip', async (req, res) => {
  const nip = req.params.nip;
  const updates: Partial<typeof tawaran.$inferInsert> = {};
  const { status_persetujuan, alasan_persetujuan, validasi, catatan_validasi } = req.body ?? {};
  if (status_persetujuan !== undefined) {
    if (!['Menunggu', 'Setuju', 'Tidak Setuju'].includes(status_persetujuan)) {
      res.status(400).json({ error: 'Status persetujuan tidak valid' });
      return;
    }
    updates.status_persetujuan = status_persetujuan;
  }
  if (validasi !== undefined) {
    if (!['Menunggu', 'Valid', 'Tidak Valid'].includes(validasi)) {
      res.status(400).json({ error: 'Status validasi tidak valid' });
      return;
    }
    updates.validasi = validasi;
  }
  for (const [key, value] of Object.entries({ alasan_persetujuan, catatan_validasi })) {
    if (value === undefined) continue;
    if (value !== null && typeof value !== 'string') {
      res.status(400).json({ error: 'Catatan harus berupa teks' });
      return;
    }
    updates[key as 'alasan_persetujuan' | 'catatan_validasi'] = value;
  }

  const result = await db.transaction(async (tx) => {
    const [current] = await tx.select().from(tawaran).where(eq(tawaran.nip, nip));
    if (!current) return { status: 404, error: 'Tawaran tidak ditemukan' };
    const next = { ...current, ...updates };
    if (next.validasi !== 'Menunggu' && next.status_persetujuan !== 'Setuju') {
      return { status: 409, error: 'Pegawai belum menyetujui tawaran' };
    }
    if (current.validasi === 'Valid' && next.validasi !== 'Valid') {
      return { status: 409, error: 'SK yang sudah terbit tidak dapat ditarik dari halaman ini' };
    }
    if (Object.keys(updates).length) await tx.update(tawaran).set(updates).where(eq(tawaran.nip, nip));
    if (next.validasi === 'Valid' && current.validasi !== 'Valid') {
      await tx.update(pegawai).set({ golongan: next.golongan_tawaran }).where(eq(pegawai.nip, nip));
    }
    return { status: 200, tawaran: next };
  });
  res.status(result.status).json(result);
});

export default router;