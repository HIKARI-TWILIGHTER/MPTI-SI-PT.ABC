import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function VerifikasiPage() {
  const { verifikasi, updateVerifikasi, getNamaCalon, getCalonByNik } = useData();
  const [saved, setSaved] = useState(false);

  const handleStatusChange = (nik: string, status: 'Lulus' | 'Tidak Lulus' | 'Menunggu') => {
    updateVerifikasi(verifikasi.map(v => v.nik === nik ? { ...v, status_verifikasi: status } : v));
    setSaved(false);
  };

  return (
    <div>
      <PageHeader title="Verifikasi Keberadaan Dokumen" breadcrumb={['Lowongan Kerja', 'Verifikasi Dokumen']} />
      {saved && <div className="alert alert-success">Hasil verifikasi berhasil disimpan!</div>}
      <div className="card">
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Divisi HRD</h3></div>
        <p className="form-hint" style={{ marginBottom: 16 }}>Verifikasi Keberadaan Dokumen (Informasi Dasar Calon Pegawai) - Total: {verifikasi.length} pelamar</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Nama Pelamar</th><th>Posisi Pilihan</th><th>KTP</th><th>Ijazah</th><th>CV</th><th>S. Lamaran</th><th>Hasil Verifikasi</th></tr></thead>
            <tbody>
              {verifikasi.map((v, i) => {
                const calon = getCalonByNik(v.nik);
                return (
                  <tr key={v.nik}>
                    <td>{String(i + 1).padStart(2, '0')}</td>
                    <td>{calon?.nama_lengkap ?? getNamaCalon(v.nik)}</td>
                    <td>{calon?.posisi_pilihan ?? 'N/A'}</td>
                    <td>{v.ada_ktp ? 'Ada' : 'Kosong'}</td>
                    <td>{v.ada_ijazah ? 'Ada' : 'Kosong'}</td>
                    <td>{v.ada_cv ? 'Ada' : 'Kosong'}</td>
                    <td>{v.ada_surat_lamaran ? 'Ada' : 'Kosong'}</td>
                    <td>
                      <select className="form-control" style={{ width: 'auto', minWidth: 130 }} value={v.status_verifikasi}
                        onChange={(e) => handleStatusChange(v.nik, e.target.value as 'Lulus' | 'Tidak Lulus' | 'Menunggu')}>
                        <option value="Menunggu">Menunggu</option>
                        <option value="Lulus">Lulus</option>
                        <option value="Tidak Lulus">Tidak Lulus</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline">Lihat Dokumen</button>
          <button className="btn btn-primary" onClick={() => setSaved(true)}>Simpan Hasil Verifikasi</button>
        </div>
        <p className="form-hint mt-4">Pelamar berstatus Lulus otomatis masuk ke Daftar Lulus Seleksi Administrasi.</p>
      </div>
    </div>
  );
}
