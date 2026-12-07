import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function ValidasiSKKenaikanPage() {
  const { tawaranKenaikan, updateTawaranKenaikan, getNamaPegawai } = useData();
  const [catatan, setCatatan] = useState('');
  const [saved, setSaved] = useState(false);

  const kandidatValidasi = tawaranKenaikan.filter(t => t.status_persetujuan === 'Setuju');

  const handleValidasi = (nip: string, val: 'Menunggu' | 'Valid' | 'Tidak Valid') => {
    updateTawaranKenaikan(
      tawaranKenaikan.map(d =>
        d.nip === nip ? { ...d, validasi: val, catatan_validasi: catatan || d.catatan_validasi } : d
      )
    );
    setSaved(false);
  };

  return (
    <div>
      <PageHeader title="Validasi SK Kenaikan Jabatan" breadcrumb={['Kenaikan Jabatan', 'Validasi SK']} />
      {saved && <div className="alert alert-success">SK Baru berhasil diterbitkan!</div>}
      <div className="card">
        <div className="card-header"><h3>PT. ABC | Petinggi Perusahaan</h3></div>
        <div className="form-row" style={{ marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0 }}><label>No. Rekap</label><input className="form-control" value="RK-0001" disabled style={{ width: 150 }} /></div>
          <div className="form-group" style={{ marginBottom: 0 }}><label>Tanggal</label><input className="form-control" type="date" defaultValue="2026-11-30" style={{ width: 180 }} /></div>
        </div>
        <div className="table-wrapper"><table>
          <thead><tr><th>No</th><th>ID Karyawan</th><th>Nama</th><th>Jabatan Lama</th><th>Jabatan Baru</th><th>Draft SK</th><th>Validasi</th></tr></thead>
          <tbody>
            {kandidatValidasi.map((d, i) => (
              <tr key={d.nip}>
                <td>{String(i + 1).padStart(2, '0')}</td>
                <td>{d.nip}</td>
                <td>{getNamaPegawai(d.nip)}</td>
                <td>{d.jabatan_sekarang}</td>
                <td>{d.jabatan_tawaran}</td>
                <td><button className="btn btn-sm btn-outline">Lihat</button></td>
                <td>
                  <select
                    className="form-control"
                    style={{ width: 'auto', minWidth: 130 }}
                    value={d.validasi}
                    onChange={(e) => handleValidasi(d.nip, e.target.value as 'Menunggu' | 'Valid' | 'Tidak Valid')}
                  >
                    <option value="Menunggu">Menunggu</option>
                    <option value="Valid">Valid</option>
                    <option value="Tidak Valid">Tidak Valid</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table></div>
        <div className="form-group mt-4"><label>Catatan Validasi</label><textarea className="form-control" rows={3} value={catatan} onChange={e => setCatatan(e.target.value)} placeholder="Isi alasan jika ada..." /></div>
        <div className="btn-group">
          <button className="btn btn-outline">Kembalikan ke HRD</button>
          <button className="btn btn-success" onClick={() => setSaved(true)}>Validasi dan Terbitkan SK</button>
        </div>
      </div>
    </div>
  );
}
