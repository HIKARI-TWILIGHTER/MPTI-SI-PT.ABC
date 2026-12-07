import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function EarlyNoticePage() {
  const { pegawai, getNamaPegawai, getJabatanPegawai, tambahSKPemecatan } = useData();
  const [form, setForm] = useState({
    kode_pegawai: pegawai[0]?.nip ?? '',
    tanggal_efektif: '',
    batas_tanggapan: '',
    alasan: '',
    lampirkan: true,
  });
  const [saved, setSaved] = useState(false);

  const selectedNip = form.kode_pegawai || pegawai[0]?.nip || '';

  const handleSave = () => {
    if (!selectedNip) return;
    tambahSKPemecatan({
      id_sk: 'EN-' + String(Date.now()).slice(-4),
      nip: selectedNip,
      tanggal_dibuat: new Date().toISOString().slice(0, 10),
      tanggal_efektif: form.tanggal_efektif || new Date().toISOString().slice(0, 10),
      tenggat_tanggapan: form.batas_tanggapan || new Date().toISOString().slice(0, 10),
      alasan: form.alasan || 'Evaluasi kinerja bulanan',
    });
    setSaved(true);
  };

  if (saved) {
    return (
      <div>
        <PageHeader title="Early Notice Pemecatan" breadcrumb={['Pemecatan', 'Early Notice']} />
        <div className="alert alert-success">Early notice berhasil disimpan! Surat pemecatan siap dicetak.</div>
        <button className="btn btn-outline" onClick={() => setSaved(false)}>Kembali</button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Buat Early Notice Pemecatan" breadcrumb={['Pemecatan', 'Early Notice']} />
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="card-header"><h3>Personalia &gt; Pemecatan &gt; Early Notice | HRD</h3></div>
        <div className="form-row">
          <div className="form-group"><label>No. Early Notice</label><input className="form-control" value="EN-0001" disabled /></div>
          <div className="form-group"><label>Kode Pegawai</label>
            <select className="form-control" value={selectedNip} onChange={e => setForm(p => ({ ...p, kode_pegawai: e.target.value }))}>
              {pegawai.map(p => <option key={p.nip} value={p.nip}>{p.nip}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Nama Pegawai</label><input className="form-control" value={getNamaPegawai(selectedNip)} disabled /></div>
          <div className="form-group"><label>Divisi</label><input className="form-control" value={getJabatanPegawai(selectedNip)} disabled /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Tanggal Dibuat</label><input className="form-control" type="date" defaultValue="2026-11-30" disabled /></div>
          <div className="form-group"><label className="required">Tgl. Efektif Pemecatan</label><input className="form-control" type="date" value={form.tanggal_efektif} onChange={e => setForm(p => ({ ...p, tanggal_efektif: e.target.value }))} /></div>
        </div>
        <div className="form-group"><label className="required">Batas Tanggapan</label><input className="form-control" type="date" value={form.batas_tanggapan} onChange={e => setForm(p => ({ ...p, batas_tanggapan: e.target.value }))} /></div>
        <div className="form-group"><label className="required">Alasan Pemecatan</label><textarea className="form-control" rows={3} value={form.alasan} onChange={e => setForm(p => ({ ...p, alasan: e.target.value }))} placeholder="Tuliskan alasan..." /></div>
        <div className="form-group"><label>Dasar Keputusan</label><input className="form-control" value="Laporan Pegawai yang Akan Dipecat" disabled /></div>
        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.lampirkan} onChange={e => setForm(p => ({ ...p, lampirkan: e.target.checked }))} /> Lampirkan Laporan Pegawai yang Akan Dipecat
          </label>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline">Batal</button>
          <button className="btn btn-primary" onClick={handleSave}>Simpan Early Notice</button>
          <button className="btn btn-outline" onClick={() => window.print()}>Cetak Surat</button>
        </div>
      </div>
    </div>
  );
}
