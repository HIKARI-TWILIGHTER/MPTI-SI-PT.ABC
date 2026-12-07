import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function SesiWawancaraPage() {
  const { sesiWawancara, tambahSesiWawancara } = useData();
  const [form, setForm] = useState({ nama: '', tanggal: '', jam_mulai: '', jam_selesai: '', pewawancara: '', tautan: '', kapasitas: 4 });
  const [saved, setSaved] = useState(false);

  const handleAdd = () => {
    if (!form.nama || !form.tanggal) return;
    tambahSesiWawancara({
      id_sesi: 'S-' + String(sesiWawancara.length + 1).padStart(3, '0'),
      nama: form.nama, tanggal: form.tanggal, jam_mulai: form.jam_mulai,
      jam_selesai: form.jam_selesai, tautan: form.tautan, kapasitas: form.kapasitas,
    });
    setForm({ nama: '', tanggal: '', jam_mulai: '', jam_selesai: '', pewawancara: '', tautan: '', kapasitas: 4 });
  };

  return (
    <div>
      <PageHeader title="Susun Sesi Wawancara" breadcrumb={['Lowongan Kerja', 'Sesi Wawancara']} />
      {saved && <div className="alert alert-success">Jadwal wawancara berhasil disimpan!</div>}
      <div className="card" style={{ maxWidth: 700 }}>
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Divisi HRD</h3></div>
        <div className="form-row">
          <div className="form-group"><label className="required">Nama Sesi</label><input className="form-control" value={form.nama} onChange={e => setForm(p => ({ ...p, nama: e.target.value }))} placeholder="Sesi 1" /></div>
          <div className="form-group"><label className="required">Tanggal</label><input className="form-control" type="date" value={form.tanggal} onChange={e => setForm(p => ({ ...p, tanggal: e.target.value }))} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Jam Mulai</label><input className="form-control" type="time" value={form.jam_mulai} onChange={e => setForm(p => ({ ...p, jam_mulai: e.target.value }))} /></div>
          <div className="form-group"><label>Jam Selesai</label><input className="form-control" type="time" value={form.jam_selesai} onChange={e => setForm(p => ({ ...p, jam_selesai: e.target.value }))} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="required">Pewawancara</label>
            <select className="form-control" value={form.pewawancara} onChange={e => setForm(p => ({ ...p, pewawancara: e.target.value }))}>
              <option value="">Pilih pewawancara</option><option value="Harif">Harif (HRD)</option><option value="Manager1">Manager Divisi 1</option></select></div>
          <div className="form-group"><label>Kapasitas</label><input className="form-control" type="number" value={form.kapasitas} onChange={e => setForm(p => ({ ...p, kapasitas: Number(e.target.value) }))} /></div>
        </div>
        <div className="form-group"><label className="required">Tautan Zoom</label><input className="form-control" value={form.tautan} onChange={e => setForm(p => ({ ...p, tautan: e.target.value }))} placeholder="https://zoom.us/..." /></div>
        <div className="btn-group"><button className="btn btn-outline" onClick={handleAdd}>Tambah Sesi</button><button className="btn btn-primary" onClick={() => setSaved(true)}>Simpan Jadwal</button></div>
      </div>
      {sesiWawancara.length > 0 && (
        <div className="card mt-4"><div className="card-header"><h3>Daftar Sesi Wawancara ({sesiWawancara.length} sesi)</h3></div>
          <div className="table-wrapper"><table><thead><tr><th>Sesi</th><th>Tanggal</th><th>Jam</th><th>Tautan</th><th>Kapasitas</th></tr></thead>
            <tbody>{sesiWawancara.map(s => (<tr key={s.id_sesi}><td>{s.nama}</td><td>{s.tanggal}</td><td>{s.jam_mulai} - {s.jam_selesai}</td><td><a href={s.tautan} target="_blank" rel="noreferrer">{s.tautan}</a></td><td>{s.kapasitas}</td></tr>))}</tbody></table></div>
        </div>
      )}
    </div>
  );
}
