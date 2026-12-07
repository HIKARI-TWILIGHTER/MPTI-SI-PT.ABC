import 'dotenv/config';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';

const dbUrl = process.env.DB_FILE_NAME && process.env.DB_FILE_NAME.trim() !== ''
  ? process.env.DB_FILE_NAME.trim()
  : 'file:local.db';

export const client = createClient({
  url: dbUrl,
});

export const db = drizzle({ client });

export async function initDatabase(): Promise<void> {
  await client.executeMultiple(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS calon_pegawai (
      nik TEXT PRIMARY KEY,
      nama_lengkap TEXT NOT NULL,
      email TEXT NOT NULL,
      no_hp TEXT NOT NULL,
      posisi_pilihan TEXT NOT NULL,
      unggah_ktp TEXT,
      unggah_ijazah TEXT,
      unggah_cv TEXT,
      unggah_surat_lamaran TEXT
    );

    CREATE TABLE IF NOT EXISTS verifikasi_calon (
      nik TEXT PRIMARY KEY REFERENCES calon_pegawai(nik) ON DELETE CASCADE,
      ada_ktp INTEGER NOT NULL DEFAULT 1,
      ada_ijazah INTEGER NOT NULL DEFAULT 1,
      ada_cv INTEGER NOT NULL DEFAULT 1,
      ada_surat_lamaran INTEGER NOT NULL DEFAULT 1,
      status_verifikasi TEXT NOT NULL DEFAULT 'Menunggu'
    );

    CREATE TABLE IF NOT EXISTS kredensial_ujian (
      nomor_peserta TEXT PRIMARY KEY,
      nik TEXT NOT NULL REFERENCES calon_pegawai(nik) ON DELETE CASCADE,
      password TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS hasil_ujian (
      nomor_peserta TEXT PRIMARY KEY,
      nik TEXT NOT NULL REFERENCES calon_pegawai(nik) ON DELETE CASCADE,
      nilai INTEGER NOT NULL,
      status_seleksi TEXT NOT NULL DEFAULT 'Menunggu'
    );

    CREATE TABLE IF NOT EXISTS sesi_wawancara (
      id_sesi TEXT PRIMARY KEY,
      nama TEXT NOT NULL,
      tanggal TEXT NOT NULL,
      jam_mulai TEXT NOT NULL,
      jam_selesai TEXT NOT NULL,
      tautan TEXT NOT NULL,
      kapasitas INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pewawancara (
      id_sesi TEXT NOT NULL REFERENCES sesi_wawancara(id_sesi) ON DELETE CASCADE,
      nip TEXT NOT NULL,
      PRIMARY KEY (id_sesi, nip)
    );

    CREATE TABLE IF NOT EXISTS anggota_wawancara (
      id_sesi TEXT NOT NULL REFERENCES sesi_wawancara(id_sesi) ON DELETE CASCADE,
      nik TEXT NOT NULL REFERENCES calon_pegawai(nik) ON DELETE CASCADE,
      PRIMARY KEY (id_sesi, nik)
    );

    CREATE TABLE IF NOT EXISTS hasil_wawancara (
      id_sesi TEXT NOT NULL REFERENCES sesi_wawancara(id_sesi) ON DELETE CASCADE,
      nik_peserta TEXT NOT NULL REFERENCES calon_pegawai(nik) ON DELETE CASCADE,
      nip_pewawancara TEXT NOT NULL,
      transkrip TEXT NOT NULL,
      catatan_pewawancara TEXT NOT NULL,
      nilai INTEGER NOT NULL,
      keputusan TEXT NOT NULL,
      PRIMARY KEY (id_sesi, nik_peserta)
    );

    CREATE TABLE IF NOT EXISTS dokumen_tambahan (
      nik TEXT PRIMARY KEY REFERENCES calon_pegawai(nik) ON DELETE CASCADE,
      unggah_kk TEXT,
      no_rekening TEXT NOT NULL,
      nama_bank TEXT NOT NULL,
      npwp TEXT
    );

    CREATE TABLE IF NOT EXISTS sk_pegawai_baru (
      nomor_sk TEXT PRIMARY KEY,
      nik TEXT NOT NULL,
      nip TEXT NOT NULL,
      nama_pegawai TEXT NOT NULL,
      jabatan TEXT NOT NULL,
      gaji_pokok INTEGER NOT NULL,
      tanggal_mulai TEXT NOT NULL,
      status_validasi TEXT NOT NULL DEFAULT 'Menunggu'
    );

    CREATE TABLE IF NOT EXISTS pegawai (
      nip TEXT PRIMARY KEY,
      nik TEXT NOT NULL,
      nama TEXT NOT NULL,
      jenis_kelamin TEXT NOT NULL,
      tanggal_lahir TEXT NOT NULL,
      status_pernikahan TEXT NOT NULL,
      kk TEXT NOT NULL,
      pendidikan_terakhir TEXT NOT NULL,
      jabatan TEXT NOT NULL,
      tanggal_masuk TEXT NOT NULL,
      password TEXT
    );

    CREATE TABLE IF NOT EXISTS lampiran_pegawai (
      nip TEXT PRIMARY KEY REFERENCES pegawai(nip) ON DELETE CASCADE,
      unggah_ktp TEXT,
      unggah_kk TEXT,
      unggah_ijazah TEXT
    );

    CREATE TABLE IF NOT EXISTS tawaran_kenaikan_jabatan (
      nip TEXT PRIMARY KEY REFERENCES pegawai(nip) ON DELETE CASCADE,
      jabatan_sekarang TEXT NOT NULL,
      jabatan_tawaran TEXT NOT NULL,
      batas_konfirmasi TEXT NOT NULL,
      tanggal_efektif TEXT NOT NULL,
      gaji_pokok_baru INTEGER,
      status_persetujuan TEXT NOT NULL DEFAULT 'Menunggu',
      alasan_persetujuan TEXT,
      validasi TEXT NOT NULL DEFAULT 'Menunggu',
      catatan_validasi TEXT
    );

    CREATE TABLE IF NOT EXISTS kandidat_pemecatan (
      nip TEXT PRIMARY KEY REFERENCES pegawai(nip) ON DELETE CASCADE,
      skor_kinerja INTEGER NOT NULL,
      bulan_di_bawah INTEGER NOT NULL,
      catatan TEXT NOT NULL,
      keputusan_atasan TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sk_pemecatan (
      id_sk TEXT PRIMARY KEY,
      nip TEXT NOT NULL,
      tanggal_dibuat TEXT NOT NULL,
      tanggal_efektif TEXT NOT NULL,
      tenggat_tanggapan TEXT NOT NULL,
      alasan TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pegawai_lalu (
      nip TEXT PRIMARY KEY,
      nik TEXT NOT NULL,
      nama TEXT NOT NULL,
      tanggal_masuk TEXT NOT NULL,
      jabatan_terakhir TEXT NOT NULL,
      alasan_pemecatan TEXT NOT NULL,
      tanggal_pemecatan TEXT NOT NULL
    );
  `);
}
