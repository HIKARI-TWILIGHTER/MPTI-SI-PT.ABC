import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';
import { daftarBank } from '../../data/mockData';

export default function DaftarUlangPage() {
  const { calonPegawai, tambahDokumenTambahan } = useData();
  const [selectedNik, setSelectedNik] = useState(calonPegawai[0]?.nik ?? '');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ no_rekening: '', nama_bank: '', npwp: '', konfirmasi: false });

  const nikAktif = selectedNik || calonPegawai[0]?.nik || '';
  const calonAktif = calonPegawai.find(c => c.nik === nikAktif);
  const idx = calonPegawai.findIndex(c => c.nik === nikAktif);
  const nomorPeserta = idx >= 0 ? 'P-' + String(idx + 1).padStart(4, '0') : 'P-0001';

  const handleSubmit = () => {
    if (!nikAktif) return;
    tambahDokumenTambahan({
      nik: nikAktif,
      no_rekening: form.no_rekening,
      nama_bank: form.nama_bank,
      npwp: form.npwp || undefined,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <PageHeader title="Upload Dokumen Tambahan" breadcrumb={['Lowongan Kerja', 'Daftar Ulang']} />
        <div className="alert alert-success">
          Dokumen daftar ulang untuk <strong>{calonAktif?.nama_lengkap ?? nikAktif}</strong> berhasil dikirim! Data akan direkap oleh Divisi HRD.
        </div>
        <button
          className="btn btn-outline"
          onClick={() => { setSubmitted(false); setForm({ no_rekening: '', nama_bank: '', npwp: '', konfirmasi: false }); }}
        >
          Kembali
        </button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Upload Dokumen Tambahan (Daftar Ulang)" breadcrumb={['Lowongan Kerja', 'Daftar Ulang']} />
      <div className="card" style={{ maxWidth: 550 }}>
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Daftar Ulang</h3></div>
        {calonPegawai.length > 0 && (
          <div className="form-group">
            <label>Pilih Calon Pegawai</label>
            <select className="form-control" value={nikAktif} onChange={e => setSelectedNik(e.target.value)}>
              {calonPegawai.map((c, i) => (
                <option key={c.nik} value={c.nik}>
                  {'P-' + String(i + 1).padStart(4, '0')} - {c.nama_lengkap} ({c.nik})
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="form-row">
          <div className="form-group"><label>Nomor Peserta</label><input className="form-control" value={nomorPeserta} disabled /><span className="form-hint">Terisi otomatis</span></div>
          <div className="form-group"><label>Nama Peserta</label><input className="form-control" value={calonAktif?.nama_lengkap ?? 'Ucok'} disabled /><span className="form-hint">Terisi otomatis</span></div>
        </div>
        <div className="form-group"><label className="required">Unggah Kartu Keluarga (KK)</label><input className="form-control" type="file" accept=".pdf,.jpg,.jpeg" /><span className="form-hint">PDF/JPG, maks. 2 MB</span></div>
        <div className="form-group"><label className="required">Nomor Rekening</label><input className="form-control" value={form.no_rekening} onChange={e => setForm(p => ({ ...p, no_rekening: e.target.value }))} placeholder="Nomor rekening" maxLength={12} /><span className="form-hint">x[12]</span></div>
        <div className="form-group"><label className="required">Nama Bank</label>
          <select className="form-control" value={form.nama_bank} onChange={e => setForm(p => ({ ...p, nama_bank: e.target.value }))}>
            <option value="">Pilih bank</option>{daftarBank.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="form-group"><label>NPWP (opsional)</label><input className="form-control" value={form.npwp} onChange={e => setForm(p => ({ ...p, npwp: e.target.value }))} placeholder="Nomor NPWP" maxLength={25} /></div>
        <div className="form-group">
          <label className="required" style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.konfirmasi} onChange={e => setForm(p => ({ ...p, konfirmasi: e.target.checked }))} /> Saya bersedia bergabung dan data di atas benar
          </label>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline">Batal</button>
          <button className="btn btn-primary" disabled={!form.konfirmasi || !form.no_rekening || !form.nama_bank} onClick={handleSubmit}>Kirim Daftar Ulang</button>
        </div>
      </div>
    </div>
  );
}
