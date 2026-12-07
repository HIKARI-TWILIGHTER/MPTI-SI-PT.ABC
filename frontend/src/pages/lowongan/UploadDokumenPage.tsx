import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';
import { daftarPosisi } from '../../data/mockData';

export default function UploadDokumenPage() {
  const { tambahCalonPegawai } = useData();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nama_lengkap: '', nik: '', email: '', no_hp: '', posisi_pilihan: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Tambah ke shared state - data akan muncul di halaman Verifikasi HRD
    tambahCalonPegawai({
      nik: form.nik,
      nama_lengkap: form.nama_lengkap,
      email: form.email,
      no_hp: form.no_hp,
      posisi_pilihan: form.posisi_pilihan,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <PageHeader title="Upload Dokumen Dasar" breadcrumb={['Lowongan Kerja', 'Upload Dokumen']} />
        <div className="alert alert-success">
          Dokumen berhasil dikirim! Data Anda (<strong>{form.nama_lengkap}</strong>) sudah masuk ke sistem dan akan diverifikasi oleh Divisi HRD.
        </div>
        <button className="btn btn-outline" onClick={() => {
          setSubmitted(false);
          setForm({ nama_lengkap: '', nik: '', email: '', no_hp: '', posisi_pilihan: '' });
        }}>Kirim Lamaran Baru</button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Upload Dokumen Dasar" breadcrumb={['Lowongan Kerja', 'Upload Dokumen']} />
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Lowongan Kerja</h3></div>
        <p className="form-hint" style={{ marginBottom: 16 }}>Upload Dokumen Dasar (Informasi Dasar Calon Karyawan)</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="required">Nama Lengkap</label>
            <input className="form-control" name="nama_lengkap" value={form.nama_lengkap} onChange={handleChange} placeholder="Ketik nama sesuai KTP" maxLength={25} required />
            <span className="form-hint">x[25]</span>
          </div>
          <div className="form-group">
            <label className="required">Nomor KTP (NIK)</label>
            <input className="form-control" name="nik" value={form.nik} onChange={handleChange} placeholder="16 digit angka" maxLength={16} required />
            <span className="form-hint">x[16]</span>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="required">Email</label>
              <input className="form-control" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email aktif" maxLength={100} required />
            </div>
            <div className="form-group">
              <label className="required">No. HP</label>
              <input className="form-control" name="no_hp" value={form.no_hp} onChange={handleChange} placeholder="Nomor HP" required />
            </div>
          </div>
          <div className="form-group">
            <label className="required">Posisi Pilihan</label>
            <select className="form-control" name="posisi_pilihan" value={form.posisi_pilihan} onChange={handleChange} required>
              <option value="">Pilih posisi lowongan</option>
              {daftarPosisi.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="required">Unggah KTP</label>
            <input className="form-control" type="file" accept=".jpg,.jpeg,.pdf" />
            <span className="form-hint">JPG/PDF, maks. 2 MB</span>
          </div>
          <div className="form-group">
            <label className="required">Unggah Ijazah (sesuai posisi)</label>
            <input className="form-control" type="file" accept=".pdf" />
            <span className="form-hint">PDF, maks. 2 MB</span>
          </div>
          <div className="form-group">
            <label className="required">Unggah CV</label>
            <input className="form-control" type="file" accept=".pdf" />
            <span className="form-hint">PDF, maks. 2 MB</span>
          </div>
          <div className="form-group">
            <label className="required">Unggah Surat Lamaran</label>
            <input className="form-control" type="file" accept=".pdf" />
            <span className="form-hint">PDF, maks. 2 MB</span>
          </div>
          <p className="form-hint" style={{ marginBottom: 16 }}>* wajib diisi. Setelah dikirim, Informasi Dasar diterima Divisi HRD untuk diverifikasi.</p>
          <div className="btn-group">
            <button type="button" className="btn btn-outline">Batal</button>
            <button type="submit" className="btn btn-primary">Kirim Dokumen</button>
          </div>
        </form>
      </div>
    </div>
  );
}
