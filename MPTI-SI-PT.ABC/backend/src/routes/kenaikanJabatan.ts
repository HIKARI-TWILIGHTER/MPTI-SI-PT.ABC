import { Router, type Request, type Response } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { pegawai, tawaranKenaikanJabatan } from '../db/schema.ts';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const rows = await db.select().from(tawaranKenaikanJabatan);
  res.json(rows);
});

router.patch('/:nip', async (req: Request, res: Response) => {
  const nip = String(req.params.nip);
  const { status_persetujuan, alasan_persetujuan, validasi, catatan_validasi } = req.body;

  const updates: Record<string, string | null> = {};
  if (status_persetujuan !== undefined) updates.status_persetujuan = status_persetujuan;
  if (alasan_persetujuan !== undefined) updates.alasan_persetujuan = alasan_persetujuan;
  if (validasi !== undefined) updates.validasi = validasi;
  if (catatan_validasi !== undefined) updates.catatan_validasi = catatan_validasi;

  if (Object.keys(updates).length > 0) {
    await db.update(tawaranKenaikanJabatan)
      .set(updates)
      .where(eq(tawaranKenaikanJabatan.nip, nip));
  }

  if (validasi === 'Valid') {
    const [tawaran] = await db.select().from(tawaranKenaikanJabatan).where(eq(tawaranKenaikanJabatan.nip, nip));
    if (tawaran) {
      await db.update(pegawai)
        .set({ jabatan: tawaran.jabatan_tawaran })
        .where(eq(pegawai.nip, nip));
    }
  }

  res.json({ ok: true });
});

export default router;
