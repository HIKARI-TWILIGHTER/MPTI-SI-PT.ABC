// ============================================================
// Types untuk Sistem Informasi Personalia PT. ABC
// Fail-safe: File ini hanya berisi type definitions,
// tidak ada runtime code yang bisa error.
// ============================================================

// === CALON PEGAWAI (Lowongan) ===

export interface CalonPegawai {
  nik: string;             // x[16] - Nomor KTP
  nama_lengkap: string;    // x[25]
  email: string;           // x[100]
  no_hp: string;
  posisi_pilihan: string;  // x[25]
  unggah_ktp?: string;     // file path
  unggah_ijazah?: string;
  unggah_cv?: string;
  unggah_surat_lamaran?: string;
}

export interface VerifikasiCalon {
  nik: string;
  ada_ktp: boolean;
  ada_ijazah: boolean;
  ada_cv: boolean;
  ada_surat_lamaran: boolean;
  status_verifikasi: 'Lulus' | 'Tidak Lulus' | 'Menunggu';
}

export interface KredensialUjian {
  nomor_peserta: string;   // x[5] e.g. P-0001
  nik: string;
  password: string;
}

export interface HasilUjian {
  nomor_peserta: string;
  nik: string;
  nilai: number;           // 0-100
  status_seleksi: 'Lulus' | 'Tidak Lulus' | 'Menunggu';
}

export interface SesiWawancara {
  id_sesi: string;
  nama: string;            // e.g. "Sesi 1"
  tanggal: string;         // date string
  jam_mulai: string;       // HH:mm
  jam_selesai: string;
  tautan: string;          // zoom link
  kapasitas: number;
}

export interface Pewawancara {
  id_sesi: string;
  nip: string;
}

export interface AnggotaWawancara {
  id_sesi: string;
  nik: string;
}

export interface HasilWawancara {
  id_sesi: string;
  nik_peserta: string;
  nip_pewawancara: string;
  transkrip: string;       // x[500]
  catatan_pewawancara: string; // x[200]
  nilai: number;
  keputusan: 'Lulus' | 'Tidak Lulus';
}

export interface DokumenTambahan {
  nik: string;
  unggah_kk?: string;
  no_rekening: string;     // x[12]
  nama_bank: string;       // x[25]
  npwp?: string;           // x[25] optional
}

export interface SKPegawaiBaru {
  nomor_sk: string;        // x[20]
  nik: string;
  nip: string;             // x[8]
  nama_pegawai: string;    // x[25]
  jabatan: string;         // x[25]
  gaji_pokok: number;
  tanggal_mulai: string;
  status_validasi: 'Menunggu' | 'Valid' | 'Tidak Valid';
}

// === PEGAWAI AKTIF ===

export interface Pegawai {
  nip: string;             // PK x[8]
  nik: string;
  nama: string;
  jenis_kelamin: 'L' | 'P';
  tanggal_lahir: string;
  status_pernikahan: string;
  kk: string;
  pendidikan_terakhir: string;
  jabatan: string;
  tanggal_masuk: string;
  password?: string;
  golongan?: string | null;
}

export interface LampiranPegawai {
  nip: string;
  unggah_ktp?: string;
  unggah_kk?: string;
  unggah_ijazah?: string;
}

// === KENAIKAN GOLONGAN ===

export interface TawaranKenaikanGolongan {
  nip: string;
    golongan_sekarang: string;
  golongan_tawaran: string;
  batas_konfirmasi: string;
  tanggal_efektif: string;
  gaji_pokok_baru?: number | null;
  status_persetujuan: 'Menunggu' | 'Setuju' | 'Tidak Setuju';
  alasan_persetujuan?: string | null;
  validasi: 'Menunggu' | 'Valid' | 'Tidak Valid';
  catatan_validasi?: string | null;
}



// === UI HELPER TYPES ===

export type UserRole = 'calon_karyawan' | 'karyawan' | 'hrd' | 'petinggi' | 'keuangan' | 'manager_divisi';

export interface NavItem {
  label: string;
  path: string;
  icon?: string;
  children?: NavItem[];
}
