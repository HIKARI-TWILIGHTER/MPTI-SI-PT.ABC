import { Router, type Request, type Response } from 'express';
import { and, eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import {
  calonPegawai,
  verifikasiCalon,
  hasilUjian,
  sesiWawancara,
  hasilWawancara,
  dokumenTambahan,
  skPegawaiBaru,
  pegawai,
} from '../db/schema.ts';

const router = Router();

// === Calon Pegawai ===
router.get('/calon-pegawai', async (_req: Request, res: Response) => {
  const rows = await db.select().from(calonPegawai);
  res.json(rows);
});

router.post('/calon-pegawai', async (req: Request, res: Response) => {
  const { nik, nama_lengkap, email, no_hp, posisi_pilihan, unggah_ktp, unggah_ijazah, unggah_cv, unggah_surat_lamaran } = req.body;
  if (!nik || !nama_lengkap || !email || !no_hp || !posisi_pilihan) {
    res.status(400).json({ error: 'Field wajib belum lengkap' });
    return;
  }

  await db.insert(calonPegawai).values({
    nik, nama_lengkap, email, no_hp, posisi_pilihan,
    unggah_ktp: unggah_ktp ?? null,
    unggah_ijazah: unggah_ijazah ?? null,
    unggah_cv: unggah_cv ?? null,
    unggah_surat_lamaran: unggah_surat_lamaran ?? null,
  }).onConflictDoNothing();

  await db.insert(verifikasiCalon).values({
    nik,
    ada_ktp: true,
    ada_ijazah: true,
    ada_cv: true,
    ada_surat_lamaran: true,
    status_verifikasi: 'Menunggu',
  }).onConflictDoNothing();

  res.status(201).json({ ok: true, nik });
});

// === Verifikasi Calon ===
router.get('/verifikasi', async (_req: Request, res: Response) => {
  const rows = await db.select().from(verifikasiCalon);
  res.json(rows);
});

router.patch('/verifikasi/:nik', async (req: Request, res: Response) => {
  const nik = String(req.params.nik);
  const { status_verifikasi } = req.body;
  if (!['Menunggu', 'Lulus', 'Tidak Lulus'].includes(status_verifikasi)) {
    res.status(400).json({ error: 'Status verifikasi tidak valid' });
    return;
  }
  await db.update(verifikasiCalon)
    .set({ status_verifikasi })
    .where(eq(verifikasiCalon.nik, nik));
  res.json({ ok: true });
});

// === Hasil Ujian Psikotes ===
router.get('/hasil-ujian', async (_req: Request, res: Response) => {
  const rows = await db.select().from(hasilUjian);
  res.json(rows);
});

router.post('/hasil-ujian', async (req: Request, res: Response) => {
  const { nomor_peserta, nik, nilai, status_seleksi } = req.body;
  if (!nomor_peserta || !nik || typeof nilai !== 'number') {
    res.status(400).json({ error: 'Data hasil ujian tidak lengkap' });
    return;
  }
  await db.insert(hasilUjian).values({
    nomor_peserta,
    nik,
    nilai,
    status_seleksi: status_seleksi ?? (nilai >= 70 ? 'Lulus' : 'Tidak Lulus'),
  }).onConflictDoUpdate({
    target: hasilUjian.nomor_peserta,
    set: { nilai, status_seleksi: status_seleksi ?? (nilai >= 70 ? 'Lulus' : 'Tidak Lulus') },
  });
  res.status(201).json({ ok: true });
});

router.put('/hasil-ujian/batch', async (req: Request, res: Response) => {
  const items = req.body as Array<{ nomor_peserta: string; status_seleksi: string }>;
  if (!Array.isArray(items)) {
    res.status(400).json({ error: 'Payload harus berupa array' });
    return;
  }
  for (const item of items) {
    await db.update(hasilUjian)
      .set({ status_seleksi: item.status_seleksi })
      .where(eq(hasilUjian.nomor_peserta, item.nomor_peserta));
  }
  res.json({ ok: true });
});

// === Sesi Wawancara ===
router.get('/sesi-wawancara', async (_req: Request, res: Response) => {
  const rows = await db.select().from(sesiWawancara);
  res.json(rows);
});

router.post('/sesi-wawancara', async (req: Request, res: Response) => {
  const { id_sesi, nama, tanggal, jam_mulai, jam_selesai, tautan, kapasitas } = req.body;
  if (!id_sesi || !nama || !tanggal) {
    res.status(400).json({ error: 'Data sesi wawancara tidak lengkap' });
    return;
  }
  await db.insert(sesiWawancara).values({
    id_sesi,
    nama,
    tanggal,
    jam_mulai: jam_mulai ?? '',
    jam_selesai: jam_selesai ?? '',
    tautan: tautan ?? '',
    kapasitas: Number(kapasitas ?? 4),
  }).onConflictDoNothing();
  res.status(201).json({ ok: true });
});

// === Hasil Wawancara ===
router.get('/hasil-wawancara', async (_req: Request, res: Response) => {
  const rows = await db.select().from(hasilWawancara);
  res.json(rows);
});

router.patch('/hasil-wawancara', async (req: Request, res: Response) => {
  const { id_sesi, nik_peserta, keputusan } = req.body;
  if (!id_sesi || !nik_peserta || !['Lulus', 'Tidak Lulus'].includes(keputusan)) {
    res.status(400).json({ error: 'Payload hasil wawancara tidak valid' });
    return;
  }
  await db.update(hasilWawancara)
    .set({ keputusan })
    .where(and(eq(hasilWawancara.id_sesi, id_sesi), eq(hasilWawancara.nik_peserta, nik_peserta)));
  res.json({ ok: true });
});

// === Dokumen Tambahan (Daftar Ulang) ===
router.get('/dokumen-tambahan', async (_req: Request, res: Response) => {
  const rows = await db.select().from(dokumenTambahan);
  res.json(rows);
});

router.post('/dokumen-tambahan', async (req: Request, res: Response) => {
  const { nik, unggah_kk, no_rekening, nama_bank, npwp } = req.body;
  if (!nik || !no_rekening || !nama_bank) {
    res.status(400).json({ error: 'Data dokumen tambahan tidak lengkap' });
    return;
  }
  await db.insert(dokumenTambahan).values({
    nik,
    unggah_kk: unggah_kk ?? null,
    no_rekening,
    nama_bank,
    npwp: npwp ?? null,
  }).onConflictDoUpdate({
    target: dokumenTambahan.nik,
    set: { unggah_kk: unggah_kk ?? null, no_rekening, nama_bank, npwp: npwp ?? null },
  });
  res.status(201).json({ ok: true });
});

// === Validasi SK Pegawai Baru ===
router.get('/sk-pegawai', async (_req: Request, res: Response) => {
  const rows = await db.select().from(skPegawaiBaru);
  res.json(rows);
});

router.patch('/sk-pegawai', async (req: Request, res: Response) => {
  const { nomor_sk, status_validasi } = req.body;
  if (!nomor_sk || !['Menunggu', 'Valid', 'Tidak Valid'].includes(status_validasi)) {
    res.status(400).json({ error: 'Payload SK tidak valid' });
    return;
  }
  await db.update(skPegawaiBaru)
    .set({ status_validasi })
    .where(eq(skPegawaiBaru.nomor_sk, nomor_sk));

  if (status_validasi === 'Valid') {
    const [sk] = await db.select().from(skPegawaiBaru).where(eq(skPegawaiBaru.nomor_sk, nomor_sk));
    if (sk) {
      await db.insert(pegawai).values({
        nip: sk.nip,
        nik: sk.nik,
        nama: sk.nama_pegawai,
        jenis_kelamin: 'L',
        tanggal_lahir: '1998-01-01',
        status_pernikahan: 'Belum Menikah',
        kk: '1371010000000000',
        pendidikan_terakhir: 'S1',
        jabatan: `Staf ${sk.jabatan}`,
        tanggal_masuk: sk.tanggal_mulai,
      }).onConflictDoNothing();
    }
  }
  res.json({ ok: true });
});

export default router;
