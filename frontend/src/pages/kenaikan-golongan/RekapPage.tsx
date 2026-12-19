import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import { useData } from '../../data/DataContext';

export default function RekapKenaikanPage() {
  const { tawaranKenaikan, getNamaPegawai } = useData();
  const [filter, setFilter] = useState('Semua');
  const [selected, setSelected] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  const filtered = tawaranKenaikan.filter(t => filter === 'Semua' || t.status_persetujuan === filter);
  const toggleSelect = (nip: string) => {
    setSelected(prev => prev.includes(nip) ? prev.filter(n => n !== nip) : [...prev, nip]);
  };

  return (
    <div>
      <PageHeader title="Rekap Pegawai Naik Golongan" breadcrumb={['Kenaikan Golongan', 'Rekap']} />
      {saved && <div className="alert alert-success">Rekap berhasil disimpan dan dikirim ke Petinggi Perusahaan.</div>}
      <div className="card">
        <div className="card-header"><h3>PT. ABC | Sistem Informasi Personalia | HRD</h3></div>
        <div className="flex items-center gap-4" style={{ marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0 }}><label>Periode</label>
            <div className="flex gap-2">
              <input className="form-control" type="date" defaultValue="2026-11-01" style={{ width: 160 }} />
              <span style={{ lineHeight: '36px' }}>s/d</span>
              <input className="form-control" type="date" defaultValue="2026-12-31" style={{ width: 160 }} />
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}><label>Status</label>
            <select className="form-control" value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 'auto' }}>
              <option value="Semua">Semua</option>
              <option value="Setuju">Setuju</option>
              <option value="Tidak Setuju">Tidak Setuju</option>
              <option value="Menunggu">Menunggu</option>
            </select>
          </div>
        </div>
        <div className="table-wrapper"><table>
          <thead><tr><th>No</th><th>ID Karyawan</th><th>Nama</th><th>Golongan Lama</th><th>Golongan Baru</th><th>Tgl Efektif</th><th>Status</th><th>Pilih</th></tr></thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={t.nip}>
                <td>{String(i + 1).padStart(2, '0')}</td>
                <td>{t.nip}</td>
                <td>{getNamaPegawai(t.nip)}</td>
                <td>{t.golongan_sekarang}</td>
                <td>{t.golongan_tawaran}</td>
                <td>{t.tanggal_efektif}</td>
                <td><StatusBadge status={t.status_persetujuan} /></td>
                <td><input type="checkbox" checked={selected.includes(t.nip)} onChange={() => toggleSelect(t.nip)} /></td>
              </tr>
            ))}
          </tbody>
        </table></div>
        <p style={{ margin: '12px 0', color: '#64748b' }}>Total setuju: <strong>{tawaranKenaikan.filter(t => t.status_persetujuan === 'Setuju').length}</strong></p>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => setSaved(true)}>Simpan Rekap</button>
          <button className="btn btn-outline" onClick={() => window.print()}>Cetak Rekap</button>
        </div>
      </div>
    </div>
  );
}
