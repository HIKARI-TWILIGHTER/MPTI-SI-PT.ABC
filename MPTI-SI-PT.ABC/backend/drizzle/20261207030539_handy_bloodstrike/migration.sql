CREATE TABLE `anggota_wawancara` (
	`id_sesi` text NOT NULL,
	`nik` text NOT NULL,
	CONSTRAINT `anggota_wawancara_pk` PRIMARY KEY(`id_sesi`, `nik`),
	CONSTRAINT `fk_anggota_wawancara_id_sesi_sesi_wawancara_id_sesi_fk` FOREIGN KEY (`id_sesi`) REFERENCES `sesi_wawancara`(`id_sesi`) ON DELETE CASCADE,
	CONSTRAINT `fk_anggota_wawancara_nik_calon_pegawai_nik_fk` FOREIGN KEY (`nik`) REFERENCES `calon_pegawai`(`nik`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `calon_pegawai` (
	`nik` text PRIMARY KEY,
	`nama_lengkap` text NOT NULL,
	`email` text NOT NULL,
	`no_hp` text NOT NULL,
	`posisi_pilihan` text NOT NULL,
	`unggah_ktp` text,
	`unggah_ijazah` text,
	`unggah_cv` text,
	`unggah_surat_lamaran` text
);
--> statement-breakpoint
CREATE TABLE `dokumen_tambahan` (
	`nik` text PRIMARY KEY,
	`unggah_kk` text,
	`no_rekening` text NOT NULL,
	`nama_bank` text NOT NULL,
	`npwp` text,
	CONSTRAINT `fk_dokumen_tambahan_nik_calon_pegawai_nik_fk` FOREIGN KEY (`nik`) REFERENCES `calon_pegawai`(`nik`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `hasil_ujian` (
	`nomor_peserta` text PRIMARY KEY,
	`nik` text NOT NULL,
	`nilai` integer NOT NULL,
	`status_seleksi` text DEFAULT 'Menunggu' NOT NULL,
	CONSTRAINT `fk_hasil_ujian_nik_calon_pegawai_nik_fk` FOREIGN KEY (`nik`) REFERENCES `calon_pegawai`(`nik`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `hasil_wawancara` (
	`id_sesi` text NOT NULL,
	`nik_peserta` text NOT NULL,
	`nip_pewawancara` text NOT NULL,
	`transkrip` text NOT NULL,
	`catatan_pewawancara` text NOT NULL,
	`nilai` integer NOT NULL,
	`keputusan` text NOT NULL,
	CONSTRAINT `hasil_wawancara_pk` PRIMARY KEY(`id_sesi`, `nik_peserta`),
	CONSTRAINT `fk_hasil_wawancara_id_sesi_sesi_wawancara_id_sesi_fk` FOREIGN KEY (`id_sesi`) REFERENCES `sesi_wawancara`(`id_sesi`) ON DELETE CASCADE,
	CONSTRAINT `fk_hasil_wawancara_nik_peserta_calon_pegawai_nik_fk` FOREIGN KEY (`nik_peserta`) REFERENCES `calon_pegawai`(`nik`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `kandidat_pemecatan` (
	`nip` text PRIMARY KEY,
	`skor_kinerja` integer NOT NULL,
	`bulan_di_bawah` integer NOT NULL,
	`catatan` text NOT NULL,
	`keputusan_atasan` text NOT NULL,
	CONSTRAINT `fk_kandidat_pemecatan_nip_pegawai_nip_fk` FOREIGN KEY (`nip`) REFERENCES `pegawai`(`nip`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `kredensial_ujian` (
	`nomor_peserta` text PRIMARY KEY,
	`nik` text NOT NULL,
	`password` text NOT NULL,
	CONSTRAINT `fk_kredensial_ujian_nik_calon_pegawai_nik_fk` FOREIGN KEY (`nik`) REFERENCES `calon_pegawai`(`nik`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `lampiran_pegawai` (
	`nip` text PRIMARY KEY,
	`unggah_ktp` text,
	`unggah_kk` text,
	`unggah_ijazah` text,
	CONSTRAINT `fk_lampiran_pegawai_nip_pegawai_nip_fk` FOREIGN KEY (`nip`) REFERENCES `pegawai`(`nip`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `pegawai` (
	`nip` text PRIMARY KEY,
	`nik` text NOT NULL,
	`nama` text NOT NULL,
	`jenis_kelamin` text NOT NULL,
	`tanggal_lahir` text NOT NULL,
	`status_pernikahan` text NOT NULL,
	`kk` text NOT NULL,
	`pendidikan_terakhir` text NOT NULL,
	`jabatan` text NOT NULL,
	`tanggal_masuk` text NOT NULL,
	`password` text
);
--> statement-breakpoint
CREATE TABLE `pegawai_lalu` (
	`nip` text PRIMARY KEY,
	`nik` text NOT NULL,
	`nama` text NOT NULL,
	`tanggal_masuk` text NOT NULL,
	`jabatan_terakhir` text NOT NULL,
	`alasan_pemecatan` text NOT NULL,
	`tanggal_pemecatan` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `pewawancara` (
	`id_sesi` text NOT NULL,
	`nip` text NOT NULL,
	CONSTRAINT `pewawancara_pk` PRIMARY KEY(`id_sesi`, `nip`),
	CONSTRAINT `fk_pewawancara_id_sesi_sesi_wawancara_id_sesi_fk` FOREIGN KEY (`id_sesi`) REFERENCES `sesi_wawancara`(`id_sesi`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `sesi_wawancara` (
	`id_sesi` text PRIMARY KEY,
	`nama` text NOT NULL,
	`tanggal` text NOT NULL,
	`jam_mulai` text NOT NULL,
	`jam_selesai` text NOT NULL,
	`tautan` text NOT NULL,
	`kapasitas` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sk_pegawai_baru` (
	`nomor_sk` text PRIMARY KEY,
	`nik` text NOT NULL,
	`nip` text NOT NULL,
	`nama_pegawai` text NOT NULL,
	`jabatan` text NOT NULL,
	`gaji_pokok` integer NOT NULL,
	`tanggal_mulai` text NOT NULL,
	`status_validasi` text DEFAULT 'Menunggu' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sk_pemecatan` (
	`id_sk` text PRIMARY KEY,
	`nip` text NOT NULL,
	`tanggal_dibuat` text NOT NULL,
	`tanggal_efektif` text NOT NULL,
	`tenggat_tanggapan` text NOT NULL,
	`alasan` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `tawaran_kenaikan_jabatan` (
	`nip` text PRIMARY KEY,
	`jabatan_sekarang` text NOT NULL,
	`jabatan_tawaran` text NOT NULL,
	`batas_konfirmasi` text NOT NULL,
	`tanggal_efektif` text NOT NULL,
	`gaji_pokok_baru` integer,
	`status_persetujuan` text DEFAULT 'Menunggu' NOT NULL,
	`alasan_persetujuan` text,
	`validasi` text DEFAULT 'Menunggu' NOT NULL,
	`catatan_validasi` text,
	CONSTRAINT `fk_tawaran_kenaikan_jabatan_nip_pegawai_nip_fk` FOREIGN KEY (`nip`) REFERENCES `pegawai`(`nip`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `verifikasi_calon` (
	`nik` text PRIMARY KEY,
	`ada_ktp` integer DEFAULT true NOT NULL,
	`ada_ijazah` integer DEFAULT true NOT NULL,
	`ada_cv` integer DEFAULT true NOT NULL,
	`ada_surat_lamaran` integer DEFAULT true NOT NULL,
	`status_verifikasi` text DEFAULT 'Menunggu' NOT NULL,
	CONSTRAINT `fk_verifikasi_calon_nik_calon_pegawai_nik_fk` FOREIGN KEY (`nik`) REFERENCES `calon_pegawai`(`nik`) ON DELETE CASCADE
);
