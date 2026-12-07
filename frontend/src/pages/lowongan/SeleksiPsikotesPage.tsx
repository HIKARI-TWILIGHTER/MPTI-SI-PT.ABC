import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function SeleksiPsikotesPage() {
  const { hasilUjian, updateHasilUjian, getNamaCalon, getCalonByNik } = useData();
  const [batasNilai, setBatasNilai] = useState(70);
  const [saved, setSaved] = useState(false);

  const terapkanBatas = () => {
    updateHasilUjian(hasilUjian.map(h => ({ ...h, status_seleksi: h.nilai >= batasNilai ? 'Lulus' as const : 'Tidak Lulus' as const })));
  };

  const handleStatusChange = (nomor: string, status: 'Lulus' | 'Tidak Lulus') => {
    updateHasilUjian(hasilUjian.map(h => h.nomor_peserta === nomor ? { ...h, status_seleksi: status } : h));
    setSaved(false);
  };

  return (
    <div>
      <PageHeader title="Seleksi Lulus Ujian Psikotes" breadcrumb={['Lowongan Kerja', 'Seleksi Psikotes']} />
      {saved && <div className="alert alert-success">Hasil seleksi berhasil disimpan!</div>}
      <div className="card">
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Divisi HRD</h3></div>
        <div className="flex items-center gap-4" style={{ marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Batas nilai lulus:</label>
            <div className="flex gap-2">
              <input className="form-control" type="number" value={batasNilai} onChange={(e) => setBatasNilai(Number(e.target.value))} style={{ width: 80 }} />
              <button className="btn btn-primary btn-sm" onClick={terapkanBatas}>Terapkan</button>
            </div>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Nomor Peserta</th><th>Nama Peserta</th><th>Pilihan</th><th>Skor</th><th>Status Seleksi</th></tr></thead>
            <tbody>
              {hasilUjian.map((h, i) => {
                const calon = getCalonByNik(h.nik);
                return (
                  <tr key={h.nomor_peserta}>
                    <td>{String(i + 1).padStart(2, '0')}</td><td>{h.nomor_peserta}</td><td>{getNamaCalon(h.nik)}</td>
                    <td>{calon?.posisi_pilihan ?? '-'}</td><td><strong>{h.nilai}</strong></td>
                    <td><select className="form-control" style={{ width: 'auto', minWidth: 130 }} value={h.status_seleksi}
                      onChange={(e) => handleStatusChange(h.nomor_peserta, e.target.value as 'Lulus' | 'Tidak Lulus')}>
                      <option value="Lulus">Lulus</option><option value="Tidak Lulus">Tidak Lulus</option></select></td>
                  </tr>);
              })}
            </tbody>
          </table>
        </div>
        <div className="btn-group"><button className="btn btn-primary" onClick={() => setSaved(true)}>Simpan Hasil Seleksi</button></div>
      </div>
    </div>
  );
}
