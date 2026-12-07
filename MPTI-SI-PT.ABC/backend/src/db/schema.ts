import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';

// === 1. LOWONGAN KERJA ===

export const calonPegawai = sqliteTable('calon_pegawai', {
  nik: text('nik').primaryKey(),
  nama_lengkap: text('nama_lengkap').notNull(),
  email: text('email').notNull(),
  no_hp: text('no_hp').notNull(),
  posisi_pilihan: text('posisi_pilihan').notNull(),
  unggah_ktp: text('unggah_ktp'),
  unggah_ijazah: text('unggah_ijazah'),
  unggah_cv: text('unggah_cv'),
  unggah_surat_lamaran: text('unggah_surat_lamaran'),
});

export const verifikasiCalon = sqliteTable('verifikasi_calon', {
  nik: text('nik')
    .primaryKey()
    .references(() => calonPegawai.nik, { onDelete: 'cascade' }),
  ada_ktp: integer('ada_ktp', { mode: 'boolean' }).notNull().default(true),
  ada_ijazah: integer('ada_ijazah', { mode: 'boolean' }).notNull().default(true),
  ada_cv: integer('ada_cv', { mode: 'boolean' }).notNull().default(true),
  ada_surat_lamaran: integer('ada_surat_lamaran', { mode: 'boolean' }).notNull().default(true),
  status_verifikasi: text('status_verifikasi').notNull().default('Menunggu'),
});

export const kredensialUjian = sqliteTable('kredensial_ujian', {
  nomor_peserta: text('nomor_peserta').primaryKey(),
  nik: text('nik')
    .notNull()
    .references(() => calonPegawai.nik, { onDelete: 'cascade' }),
  password: text('password').notNull(),
});

export const hasilUjian = sqliteTable('hasil_ujian', {
  nomor_peserta: text('nomor_peserta').primaryKey(),
  nik: text('nik')
    .notNull()
    .references(() => calonPegawai.nik, { onDelete: 'cascade' }),
  nilai: integer('nilai').notNull(),
  status_seleksi: text('status_seleksi').notNull().default('Menunggu'),
});

export const sesiWawancara = sqliteTable('sesi_wawancara', {
  id_sesi: text('id_sesi').primaryKey(),
  nama: text('nama').notNull(),
  tanggal: text('tanggal').notNull(),
  jam_mulai: text('jam_mulai').notNull(),
  jam_selesai: text('jam_selesai').notNull(),
  tautan: text('tautan').notNull(),
  kapasitas: integer('kapasitas').notNull(),
});

export const pewawancara = sqliteTable(
  'pewawancara',
  {
    id_sesi: text('id_sesi')
      .notNull()
      .references(() => sesiWawancara.id_sesi, { onDelete: 'cascade' }),
    nip: text('nip').notNull(),
  },
  (table) => [primaryKey({ columns: [table.id_sesi, table.nip] })]
);

export const anggotaWawancara = sqliteTable(
  'anggota_wawancara',
  {
    id_sesi: text('id_sesi')
      .notNull()
      .references(() => sesiWawancara.id_sesi, { onDelete: 'cascade' }),
    nik: text('nik')
      .notNull()
      .references(() => calonPegawai.nik, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.id_sesi, table.nik] })]
);

export const hasilWawancara = sqliteTable(
  'hasil_wawancara',
  {
    id_sesi: text('id_sesi')
      .notNull()
      .references(() => sesiWawancara.id_sesi, { onDelete: 'cascade' }),
    nik_peserta: text('nik_peserta')
      .notNull()
      .references(() => calonPegawai.nik, { onDelete: 'cascade' }),
    nip_pewawancara: text('nip_pewawancara').notNull(),
    transkrip: text('transkrip').notNull(),
    catatan_pewawancara: text('catatan_pewawancara').notNull(),
    nilai: integer('nilai').notNull(),
    keputusan: text('keputusan').notNull(),
  },
  (table) => [primaryKey({ columns: [table.id_sesi, table.nik_peserta] })]
);

export const dokumenTambahan = sqliteTable('dokumen_tambahan', {
  nik: text('nik')
    .primaryKey()
    .references(() => calonPegawai.nik, { onDelete: 'cascade' }),
  unggah_kk: text('unggah_kk'),
  no_rekening: text('no_rekening').notNull(),
  nama_bank: text('nama_bank').notNull(),
  npwp: text('npwp'),
});

export const skPegawaiBaru = sqliteTable('sk_pegawai_baru', {
  nomor_sk: text('nomor_sk').primaryKey(),
  nik: text('nik').notNull(),
  nip: text('nip').notNull(),
  nama_pegawai: text('nama_pegawai').notNull(),
  jabatan: text('jabatan').notNull(),
  gaji_pokok: integer('gaji_pokok').notNull(),
  tanggal_mulai: text('tanggal_mulai').notNull(),
  status_validasi: text('status_validasi').notNull().default('Menunggu'),
});

// === 2. PEGAWAI AKTIF ===

export const pegawai = sqliteTable('pegawai', {
  nip: text('nip').primaryKey(),
  nik: text('nik').notNull(),
  nama: text('nama').notNull(),
  jenis_kelamin: text('jenis_kelamin').notNull(),
  tanggal_lahir: text('tanggal_lahir').notNull(),
  status_pernikahan: text('status_pernikahan').notNull(),
  kk: text('kk').notNull(),
  pendidikan_terakhir: text('pendidikan_terakhir').notNull(),
  jabatan: text('jabatan').notNull(),
  tanggal_masuk: text('tanggal_masuk').notNull(),
  password: text('password'),
});

export const lampiranPegawai = sqliteTable('lampiran_pegawai', {
  nip: text('nip')
    .primaryKey()
    .references(() => pegawai.nip, { onDelete: 'cascade' }),
  unggah_ktp: text('unggah_ktp'),
  unggah_kk: text('unggah_kk'),
  unggah_ijazah: text('unggah_ijazah'),
});

// === 3. KENAIKAN JABATAN ===

export const tawaranKenaikanJabatan = sqliteTable('tawaran_kenaikan_jabatan', {
  nip: text('nip')
    .primaryKey()
    .references(() => pegawai.nip, { onDelete: 'cascade' }),
  jabatan_sekarang: text('jabatan_sekarang').notNull(),
  jabatan_tawaran: text('jabatan_tawaran').notNull(),
  batas_konfirmasi: text('batas_konfirmasi').notNull(),
  tanggal_efektif: text('tanggal_efektif').notNull(),
  gaji_pokok_baru: integer('gaji_pokok_baru'),
  status_persetujuan: text('status_persetujuan').notNull().default('Menunggu'),
  alasan_persetujuan: text('alasan_persetujuan'),
  validasi: text('validasi').notNull().default('Menunggu'),
  catatan_validasi: text('catatan_validasi'),
});

// === 4. PEMECATAN ===

export const kandidatPemecatan = sqliteTable('kandidat_pemecatan', {
  nip: text('nip')
    .primaryKey()
    .references(() => pegawai.nip, { onDelete: 'cascade' }),
  skor_kinerja: integer('skor_kinerja').notNull(),
  bulan_di_bawah: integer('bulan_di_bawah').notNull(),
  catatan: text('catatan').notNull(),
  keputusan_atasan: text('keputusan_atasan').notNull(),
});

export const skPemecatan = sqliteTable('sk_pemecatan', {
  id_sk: text('id_sk').primaryKey(),
  nip: text('nip').notNull(),
  tanggal_dibuat: text('tanggal_dibuat').notNull(),
  tanggal_efektif: text('tanggal_efektif').notNull(),
  tenggat_tanggapan: text('tenggat_tanggapan').notNull(),
  alasan: text('alasan').notNull(),
});

export const pegawaiLalu = sqliteTable('pegawai_lalu', {
  nip: text('nip').primaryKey(),
  nik: text('nik').notNull(),
  nama: text('nama').notNull(),
  tanggal_masuk: text('tanggal_masuk').notNull(),
  jabatan_terakhir: text('jabatan_terakhir').notNull(),
  alasan_pemecatan: text('alasan_pemecatan').notNull(),
  tanggal_pemecatan: text('tanggal_pemecatan').notNull(),
});
