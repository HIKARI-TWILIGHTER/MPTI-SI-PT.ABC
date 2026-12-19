import { client, db, initDatabase } from './index.ts';
import { calonPegawai, pegawai, skPegawaiBaru } from './schema.ts';

const namaDepan = ['Aditya', 'Nadia', 'Fajar', 'Putri', 'Rizky', 'Intan', 'Dimas', 'Ayu', 'Bagas', 'Citra'];
const namaBelakang = ['Pratama', 'Lestari', 'Saputra', 'Ramadhani', 'Nugraha', 'Wibowo', 'Kusuma', 'Permata', 'Hidayat', 'Wijaya'];
const unit = ['Keuangan', 'Operasional', 'Administrasi', 'Pemasaran', 'Logistik', 'Teknologi'];
const tanggal = (angka: number) => String(angka).padStart(2, '0');

function profil(index: number) {
  const nomor = String(index + 1).padStart(3, '0');
  return {
    nomor,
    nip: `DEMO-${nomor}`,
    nik: `0000000000000${nomor}`,
    nama: `${namaDepan[index % namaDepan.length]} ${namaBelakang[Math.floor(index / namaDepan.length) % namaBelakang.length]} (Demo ${nomor})`,
    unit: unit[index % unit.length],
  };
}

const jumlahHrd = 10;
const jumlahAktif = jumlahHrd + 150;
const aktif = Array.from({ length: jumlahAktif }, (_, index): typeof pegawai.$inferInsert => {
  const { nip, nik, nama, nomor, unit } = profil(index);
  return {
    nip, nik, nama,
    jenis_kelamin: index % 2 === 0 ? 'L' : 'P',
    tanggal_lahir: `${1987 + index % 15}-${tanggal(1 + index % 12)}-${tanggal(1 + index % 28)}`,
    status_pernikahan: index % 3 === 0 ? 'Menikah' : 'Belum Menikah',
    kk: `0000000001000${nomor}`,
    pendidikan_terakhir: index % 4 === 0 ? 'D3' : 'S1',
    jabatan: index < jumlahHrd ? 'Staf HRD' : `Staf ${unit}`,
    tanggal_masuk: `${2019 + index % 7}-${tanggal(1 + index % 12)}-01`,
  };
});

const baru = Array.from({ length: 40 }, (_, index) => {
  const { nip, nik, nama, nomor, unit } = profil(jumlahAktif + index);
  const calon: typeof calonPegawai.$inferInsert = {
    nik, nama_lengkap: nama,
    email: `pegawai-demo-${nomor}@example.invalid`,
    no_hp: `000000000${nomor}`,
    posisi_pilihan: unit,
  };
  const sk: typeof skPegawaiBaru.$inferInsert = {
    nomor_sk: `SK/DEMO/${nomor}`, nip, nik, nama_pegawai: nama,
    jabatan: `Staf ${unit}`,
    gaji_pokok: 5_000_000 + (index % 8) * 250_000,
    tanggal_mulai: '2027-01-04',
    status_validasi: 'Menunggu',
  };
  return { calon, sk };
});

try {
  await initDatabase();
  const ditambahkan = await db.transaction(async (tx) => {
    let hrd = 0;
    let pegawaiReguler = 0;
    for (let i = 0; i < aktif.length; i += 40) {
      const rows = await tx.insert(pegawai).values(aktif.slice(i, i + 40))
        .onConflictDoNothing({ target: pegawai.nip }).returning({ jabatan: pegawai.jabatan });
      hrd += rows.filter((row) => row.jabatan === 'Staf HRD').length;
      pegawaiReguler += rows.filter((row) => row.jabatan !== 'Staf HRD').length;
    }
    await tx.insert(calonPegawai).values(baru.map(({ calon }) => calon))
      .onConflictDoNothing({ target: calonPegawai.nik });
    const sk = await tx.insert(skPegawaiBaru).values(baru.map(({ sk }) => sk))
      .onConflictDoNothing({ target: skPegawaiBaru.nomor_sk }).returning({ nomor: skPegawaiBaru.nomor_sk });
    return { hrd, pegawaiReguler, pegawaiBaru: sk.length };
  });
  console.log('Data demo yang ditambahkan:', ditambahkan);
} finally {
  client.close();
}