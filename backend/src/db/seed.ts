import { count } from 'drizzle-orm';
import { db } from './index.ts';
import {
  calonPegawai,
  verifikasiCalon,
  hasilUjian,
  sesiWawancara,
  hasilWawancara,
  skPegawaiBaru,
  pegawai,
  tawaranKenaikanJabatan,
  kandidatPemecatan,
} from './schema.ts';

export async function seedIfEmpty(): Promise<void> {
  const [{ value: calonCount }] = await db.select({ value: count() }).from(calonPegawai);
  if (calonCount === 0) {
    await db.insert(calonPegawai).values([
      { nik: '1371010101010001', nama_lengkap: 'Ucok', email: 'ucok@mail.com', no_hp: '081234567890', posisi_pilihan: 'Keuangan' },
      { nik: '1371010101010002', nama_lengkap: 'Rina Sari', email: 'rina@mail.com', no_hp: '081234567891', posisi_pilihan: 'Pemasaran' },
      { nik: '1371010101010003', nama_lengkap: 'Budi Santoso', email: 'budi@mail.com', no_hp: '081234567892', posisi_pilihan: 'Administrasi' },
      { nik: '1371010101010004', nama_lengkap: 'Dewi Lestari', email: 'dewi@mail.com', no_hp: '081234567893', posisi_pilihan: 'Keuangan' },
      { nik: '1371010101010005', nama_lengkap: 'Andi Wijaya', email: 'andi@mail.com', no_hp: '081234567894', posisi_pilihan: 'Pemasaran' },
    ]).onConflictDoNothing();

    await db.insert(verifikasiCalon).values([
      { nik: '1371010101010001', ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Lulus' },
      { nik: '1371010101010002', ada_ktp: true, ada_ijazah: false, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Tidak Lulus' },
      { nik: '1371010101010003', ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Lulus' },
      { nik: '1371010101010004', ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Menunggu' },
      { nik: '1371010101010005', ada_ktp: true, ada_ijazah: true, ada_cv: false, ada_surat_lamaran: true, status_verifikasi: 'Menunggu' },
    ]).onConflictDoNothing();

    await db.insert(hasilUjian).values([
      { nomor_peserta: 'P-0001', nik: '1371010101010001', nilai: 85, status_seleksi: 'Lulus' },
      { nomor_peserta: 'P-0002', nik: '1371010101010003', nilai: 62, status_seleksi: 'Tidak Lulus' },
      { nomor_peserta: 'P-0003', nik: '1371010101010004', nilai: 78, status_seleksi: 'Lulus' },
    ]).onConflictDoNothing();

    await db.insert(sesiWawancara).values([
      { id_sesi: 'S-001', nama: 'Sesi 1', tanggal: '2026-11-15', jam_mulai: '09:00', jam_selesai: '10:00', tautan: 'https://zoom.us/j/123456', kapasitas: 4 },
      { id_sesi: 'S-002', nama: 'Sesi 2', tanggal: '2026-11-15', jam_mulai: '10:30', jam_selesai: '11:30', tautan: 'https://zoom.us/j/789012', kapasitas: 4 },
    ]).onConflictDoNothing();

    await db.insert(hasilWawancara).values([
      { id_sesi: 'S-001', nik_peserta: '1371010101010001', nip_pewawancara: 'NIP001', transkrip: 'Wawancara berjalan lancar...', catatan_pewawancara: 'Kandidat bagus', nilai: 88, keputusan: 'Lulus' },
      { id_sesi: 'S-001', nik_peserta: '1371010101010004', nip_pewawancara: 'NIP001', transkrip: 'Wawancara cukup baik...', catatan_pewawancara: 'Perlu pelatihan', nilai: 70, keputusan: 'Tidak Lulus' },
      { id_sesi: 'S-002', nik_peserta: '1371010101010005', nip_pewawancara: 'NIP002', transkrip: 'Kandidat sangat antusias...', catatan_pewawancara: 'Sangat baik', nilai: 91, keputusan: 'Lulus' },
    ]).onConflictDoNothing();

    await db.insert(skPegawaiBaru).values([
      { nomor_sk: 'SK/001/HRD/11/2026', nik: '1371010101010001', nip: '2611001', nama_pegawai: 'Ucok', jabatan: 'Keuangan', gaji_pokok: 5500000, tanggal_mulai: '2026-12-01', status_validasi: 'Menunggu' },
      { nomor_sk: 'SK/002/HRD/11/2026', nik: '1371010101010005', nip: '2611002', nama_pegawai: 'Andi Wijaya', jabatan: 'Pemasaran', gaji_pokok: 5000000, tanggal_mulai: '2026-12-01', status_validasi: 'Menunggu' },
    ]).onConflictDoNothing();
  }

  const [{ value: pegawaiCount }] = await db.select({ value: count() }).from(pegawai);
  if (pegawaiCount === 0) {
    await db.insert(pegawai).values([
      { nip: '2611001', nik: '1371010101010001', nama: 'Ucok', jenis_kelamin: 'L', tanggal_lahir: '1995-05-15', status_pernikahan: 'Belum Menikah', kk: '1371010100000001', pendidikan_terakhir: 'S1', jabatan: 'Staf Keuangan', tanggal_masuk: '2024-01-15' },
      { nip: '2611002', nik: '1371010101010005', nama: 'Rina', jenis_kelamin: 'P', tanggal_lahir: '1996-08-20', status_pernikahan: 'Menikah', kk: '1371010100000002', pendidikan_terakhir: 'S1', jabatan: 'Staf Umum', tanggal_masuk: '2024-02-01' },
      { nip: '2611003', nik: '1371010101010003', nama: 'Budi', jenis_kelamin: 'L', tanggal_lahir: '1994-12-10', status_pernikahan: 'Menikah', kk: '1371010100000003', pendidikan_terakhir: 'D3', jabatan: 'Staf Gudang', tanggal_masuk: '2023-06-15' },
      { nip: '2611004', nik: '1371010101010004', nama: 'Dewi', jenis_kelamin: 'P', tanggal_lahir: '1997-03-25', status_pernikahan: 'Belum Menikah', kk: '1371010100000004', pendidikan_terakhir: 'S2', jabatan: 'Staf Keuangan', tanggal_masuk: '2024-03-01' },
    ]).onConflictDoNothing();

    await db.insert(tawaranKenaikanJabatan).values([
      { nip: '2611001', jabatan_sekarang: 'Staf Keuangan', jabatan_tawaran: 'Supervisor Keuangan', batas_konfirmasi: '2026-12-15', tanggal_efektif: '2027-01-01', gaji_pokok_baru: 7500000, status_persetujuan: 'Menunggu', validasi: 'Menunggu' },
      { nip: '2611002', jabatan_sekarang: 'Staf Umum', jabatan_tawaran: 'Supervisor Umum', batas_konfirmasi: '2026-12-15', tanggal_efektif: '2027-01-01', gaji_pokok_baru: 7000000, status_persetujuan: 'Menunggu', validasi: 'Menunggu' },
      { nip: '2611003', jabatan_sekarang: 'Staf Gudang', jabatan_tawaran: 'Supervisor Gudang', batas_konfirmasi: '2026-12-15', tanggal_efektif: '2027-01-01', gaji_pokok_baru: 6800000, status_persetujuan: 'Setuju', validasi: 'Menunggu' },
    ]).onConflictDoNothing();

    await db.insert(kandidatPemecatan).values([
      { nip: '2611001', skor_kinerja: 45, bulan_di_bawah: 3, catatan: 'Kinerja terus menurun selama 3 bulan berturut-turut', keputusan_atasan: 'Akan Dipecat' },
      { nip: '2611002', skor_kinerja: 52, bulan_di_bawah: 2, catatan: 'Perlu perbaikan kinerja', keputusan_atasan: 'Peringatan' },
      { nip: '2611003', skor_kinerja: 78, bulan_di_bawah: 0, catatan: 'Kinerja baik', keputusan_atasan: 'Aman' },
      { nip: '2611004', skor_kinerja: 81, bulan_di_bawah: 0, catatan: 'Kinerja sangat baik', keputusan_atasan: 'Aman' },
    ]).onConflictDoNothing();
  }
}
