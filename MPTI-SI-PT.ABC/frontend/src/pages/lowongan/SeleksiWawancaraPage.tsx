import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function SeleksiWawancaraPage() {
  const { hasilWawancara, updateHasilWawancara, getNamaCalon, getCalonByNik } = useData();
  const [saved, setSaved] = useState(false);

  const handleKeputusan = (nik: string, keputusan: 'Lulus' | 'Tidak Lulus') => {
    updateHasilWawancara(hasilWawancara.map(d => d.nik_peserta === nik ? { ...d, keputusan } : d));
    setSaved(false);
  };

  return (
    <div>
      <PageHeader title="Seleksi Pegawai Lulus Wawancara" breadcrumb={['Lowongan Kerja', 'Seleksi Wawancara']} />
      {saved && <div className="alert alert-success">Keputusan berhasil disimpan!</div>}
      <div className="card">
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Divisi HRD</h3></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Nomor Peserta</th><th>Nama Peserta</th><th>Pilihan</th><th>Nilai Wawancara</th><th>Keputusan</th></tr></thead>
            <tbody>
              {hasilWawancara.map((d, i) => {
                const calon = getCalonByNik(d.nik_peserta);
                return (
                  <tr key={d.nik_peserta + '-' + d.id_sesi}>
                    <td>{String(i + 1).padStart(2, '0')}</td><td>{'P-' + String(i + 1).padStart(4, '0')}</td>
                    <td>{getNamaCalon(d.nik_peserta)}</td><td>{calon?.posisi_pilihan ?? '-'}</td><td><strong>{d.nilai}</strong></td>
                    <td><select className="form-control" style={{ width: 'auto', minWidth: 130 }} value={d.keputusan}
                      onChange={(e) => handleKeputusan(d.nik_peserta, e.target.value as 'Lulus' | 'Tidak Lulus')}>
                      <option value="Lulus">Lulus</option><option value="Tidak Lulus">Tidak Lulus</option></select></td>
                  </tr>);
              })}
            </tbody>
          </table>
        </div>
        <div className="btn-group"><button className="btn btn-outline">Lihat Transkrip</button><button className="btn btn-primary" onClick={() => setSaved(true)}>Simpan Keputusan</button></div>
      </div>
    </div>
  );
}
