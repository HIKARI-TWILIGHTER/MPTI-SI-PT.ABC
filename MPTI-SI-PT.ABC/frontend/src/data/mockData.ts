// ============================================================
// Dummy/mock data untuk development frontend
// Fail-safe: Semua data adalah static, tidak ada API call
// ============================================================

import type {
  CalonPegawai,
  VerifikasiCalon,
  HasilUjian,
  SesiWawancara,
  HasilWawancara,
  SKPegawaiBaru,
  Pegawai,
  TawaranKenaikanJabatan,
  KandidatPemecatan,
} from '../types';

export const dummyCalonPegawai: CalonPegawai[] = [
  { nik: '1371010101010001', nama_lengkap: 'Ucok', email: 'ucok@mail.com', no_hp: '081234567890', posisi_pilihan: 'Keuangan' },
  { nik: '1371010101010002', nama_lengkap: 'Rina Sari', email: 'rina@mail.com', no_hp: '081234567891', posisi_pilihan: 'Pemasaran' },
  { nik: '1371010101010003', nama_lengkap: 'Budi Santoso', email: 'budi@mail.com', no_hp: '081234567892', posisi_pilihan: 'Administrasi' },
  { nik: '1371010101010004', nama_lengkap: 'Dewi Lestari', email: 'dewi@mail.com', no_hp: '081234567893', posisi_pilihan: 'Keuangan' },
  { nik: '1371010101010005', nama_lengkap: 'Andi Wijaya', email: 'andi@mail.com', no_hp: '081234567894', posisi_pilihan: 'Pemasaran' },
];

export const dummyVerifikasi: VerifikasiCalon[] = [
  { nik: '1371010101010001', ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Lulus' },
  { nik: '1371010101010002', ada_ktp: true, ada_ijazah: false, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Tidak Lulus' },
  { nik: '1371010101010003', ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Lulus' },
  { nik: '1371010101010004', ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true, status_verifikasi: 'Menunggu' },
  { nik: '1371010101010005', ada_ktp: true, ada_ijazah: true, ada_cv: false, ada_surat_lamaran: true, status_verifikasi: 'Menunggu' },
];

export const dummyHasilUjian: HasilUjian[] = [
  { nomor_peserta: 'P-0001', nik: '1371010101010001', nilai: 85, status_seleksi: 'Lulus' },
  { nomor_peserta: 'P-0002', nik: '1371010101010003', nilai: 62, status_seleksi: 'Tidak Lulus' },
  { nomor_peserta: 'P-0003', nik: '1371010101010004', nilai: 78, status_seleksi: 'Lulus' },
];

export const dummySesiWawancara: SesiWawancara[] = [
  { id_sesi: 'S-001', nama: 'Sesi 1', tanggal: '2026-11-15', jam_mulai: '09:00', jam_selesai: '10:00', tautan: 'https://zoom.us/j/123456', kapasitas: 4 },
  { id_sesi: 'S-002', nama: 'Sesi 2', tanggal: '2026-11-15', jam_mulai: '10:30', jam_selesai: '11:30', tautan: 'https://zoom.us/j/789012', kapasitas: 4 },
];

export const dummyHasilWawancara: HasilWawancara[] = [
  { id_sesi: 'S-001', nik_peserta: '1371010101010001', nip_pewawancara: 'NIP001', transkrip: 'Wawancara berjalan lancar...', catatan_pewawancara: 'Kandidat bagus', nilai: 88, keputusan: 'Lulus' },
  { id_sesi: 'S-001', nik_peserta: '1371010101010004', nip_pewawancara: 'NIP001', transkrip: 'Wawancara cukup baik...', catatan_pewawancara: 'Perlu pelatihan', nilai: 70, keputusan: 'Tidak Lulus' },
  { id_sesi: 'S-002', nik_peserta: '1371010101010005', nip_pewawancara: 'NIP002', transkrip: 'Kandidat sangat antusias...', catatan_pewawancara: 'Sangat baik', nilai: 91, keputusan: 'Lulus' },
];

export const dummySKPegawai: SKPegawaiBaru[] = [
  { nomor_sk: 'SK/001/HRD/11/2026', nik: '1371010101010001', nip: '2611001', nama_pegawai: 'Ucok', jabatan: 'Keuangan', gaji_pokok: 5500000, tanggal_mulai: '2026-12-01', status_validasi: 'Menunggu' },
  { nomor_sk: 'SK/002/HRD/11/2026', nik: '1371010101010005', nip: '2611002', nama_pegawai: 'Andi Wijaya', jabatan: 'Pemasaran', gaji_pokok: 5000000, tanggal_mulai: '2026-12-01', status_validasi: 'Menunggu' },
];

export const dummyPegawai: Pegawai[] = [
  { nip: '2611001', nik: '1371010101010001', nama: 'Ucok', jenis_kelamin: 'L', tanggal_lahir: '1995-05-15', status_pernikahan: 'Belum Menikah', kk: '1371010100000001', pendidikan_terakhir: 'S1', jabatan: 'Staf Keuangan', tanggal_masuk: '2024-01-15' },
  { nip: '2611002', nik: '1371010101010005', nama: 'Rina', jenis_kelamin: 'P', tanggal_lahir: '1996-08-20', status_pernikahan: 'Menikah', kk: '1371010100000002', pendidikan_terakhir: 'S1', jabatan: 'Staf Umum', tanggal_masuk: '2024-02-01' },
  { nip: '2611003', nik: '1371010101010003', nama: 'Budi', jenis_kelamin: 'L', tanggal_lahir: '1994-12-10', status_pernikahan: 'Menikah', kk: '1371010100000003', pendidikan_terakhir: 'D3', jabatan: 'Staf Gudang', tanggal_masuk: '2023-06-15' },
  { nip: '2611004', nik: '1371010101010004', nama: 'Dewi', jenis_kelamin: 'P', tanggal_lahir: '1997-03-25', status_pernikahan: 'Belum Menikah', kk: '1371010100000004', pendidikan_terakhir: 'S2', jabatan: 'Staf Keuangan', tanggal_masuk: '2024-03-01' },
];

export const dummyTawaranKenaikan: TawaranKenaikanJabatan[] = [
  { nip: '2611001', jabatan_sekarang: 'Staf Keuangan', jabatan_tawaran: 'Supervisor Keuangan', batas_konfirmasi: '2026-12-15', tanggal_efektif: '2027-01-01', gaji_pokok_baru: 7500000, status_persetujuan: 'Menunggu', validasi: 'Menunggu' },
  { nip: '2611002', jabatan_sekarang: 'Staf Umum', jabatan_tawaran: 'Supervisor Umum', batas_konfirmasi: '2026-12-15', tanggal_efektif: '2027-01-01', gaji_pokok_baru: 7000000, status_persetujuan: 'Menunggu', validasi: 'Menunggu' },
  { nip: '2611003', jabatan_sekarang: 'Staf Gudang', jabatan_tawaran: 'Supervisor Gudang', batas_konfirmasi: '2026-12-15', tanggal_efektif: '2027-01-01', gaji_pokok_baru: 6800000, status_persetujuan: 'Setuju', validasi: 'Menunggu' },
];

export const dummyKandidatPemecatan: KandidatPemecatan[] = [
  { nip: '2611001', skor_kinerja: 45, bulan_di_bawah: 3, catatan: 'Kinerja terus menurun selama 3 bulan berturut-turut', keputusan_atasan: 'Akan Dipecat' },
  { nip: '2611002', skor_kinerja: 52, bulan_di_bawah: 2, catatan: 'Perlu perbaikan kinerja', keputusan_atasan: 'Peringatan' },
  { nip: '2611003', skor_kinerja: 78, bulan_di_bawah: 0, catatan: 'Kinerja baik', keputusan_atasan: 'Aman' },
  { nip: '2611004', skor_kinerja: 81, bulan_di_bawah: 0, catatan: 'Kinerja sangat baik', keputusan_atasan: 'Aman' },
];

// Helper: cari nama pegawai dari NIP
export function getNamaPegawai(nip: string): string {
  const p = dummyPegawai.find(pg => pg.nip === nip);
  return p?.nama ?? 'N/A';
}

// Helper: cari nama calon dari NIK
export function getNamaCalon(nik: string): string {
  const c = dummyCalonPegawai.find(cp => cp.nik === nik);
  return c?.nama_lengkap ?? 'N/A';
}

// Helper: cari divisi/jabatan pegawai dari NIP
export function getJabatanPegawai(nip: string): string {
  const p = dummyPegawai.find(pg => pg.nip === nip);
  return p?.jabatan ?? 'N/A';
}

// Daftar posisi lowongan
export const daftarPosisi = ['Keuangan', 'Pemasaran', 'Administrasi', 'Operasional', 'Gudang', 'Umum'];

// Daftar bank
export const daftarBank = ['BCA', 'BNI', 'BRI', 'Mandiri', 'BSI', 'BTN', 'CIMB Niaga', 'Danamon'];
