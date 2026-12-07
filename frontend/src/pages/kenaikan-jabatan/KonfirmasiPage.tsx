import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function KonfirmasiKenaikanPage() {
  const { tawaranKenaikan, updateTawaranKenaikan, getNamaPegawai } = useData();
  const [selectedNip, setSelectedNip] = useState(tawaranKenaikan[0]?.nip ?? '');
  const [keputusan, setKeputusan] = useState<'Setuju' | 'Tidak Setuju' | ''>('');
  const [alasan, setAlasan] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const tawaran = tawaranKenaikan.find(t => t.nip === selectedNip) ?? tawaranKenaikan[0];

  if (!tawaran) {
    return (
      <div>
        <PageHeader title="Konfirmasi Kenaikan Jabatan" breadcrumb={['Kenaikan Jabatan', 'Konfirmasi']} />
        <div className="empty-state">
          <h3>Belum Ada Tawaran Kenaikan Jabatan</h3>
          <p>Saat ini tidak ada tawaran kenaikan jabatan yang tersedia.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!keputusan) return;
    updateTawaranKenaikan(
      tawaranKenaikan.map(t =>
        t.nip === tawaran.nip
          ? { ...t, status_persetujuan: keputusan, alasan_persetujuan: alasan || undefined }
          : t
      )
    );
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <PageHeader title="Konfirmasi Kenaikan Jabatan" breadcrumb={['Kenaikan Jabatan', 'Konfirmasi']} />
        <div className="alert alert-success">
          Konfirmasi untuk <strong>{getNamaPegawai(tawaran.nip)}</strong> berhasil dikirim ke HRD. Keputusan: <strong>{keputusan}</strong>
        </div>
        <button className="btn btn-outline" onClick={() => { setSubmitted(false); setKeputusan(''); setAlasan(''); }}>
          Kembali
        </button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Konfirmasi Kenaikan Jabatan" breadcrumb={['Kenaikan Jabatan', 'Konfirmasi']} />
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="card-header"><h3>PT. ABC | Sistem Informasi Personalia | Karyawan</h3></div>
        <h4 style={{ marginBottom: 16 }}>Form Konfirmasi Kenaikan Jabatan</h4>
        {tawaranKenaikan.length > 1 && (
          <div className="form-group">
            <label>Pilih Pegawai / Tawaran</label>
            <select
              className="form-control"
              value={tawaran.nip}
              onChange={(e) => { setSelectedNip(e.target.value); setKeputusan(''); setAlasan(''); }}
            >
              {tawaranKenaikan.map(t => (
                <option key={t.nip} value={t.nip}>
                  {t.nip} - {getNamaPegawai(t.nip)} ({t.jabatan_tawaran})
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="card" style={{ background: '#f8fafc' }}>
          <h4 style={{ marginBottom: 12 }}>Data Tawaran Kenaikan Jabatan</h4>
          <table style={{ width: '100%' }}><tbody>
            <tr><td style={{ fontWeight: 600, width: 180, padding: '6px 0' }}>ID Karyawan</td><td>{tawaran.nip}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Nama Karyawan</td><td>{getNamaPegawai(tawaran.nip)}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan Saat Ini</td><td>{tawaran.jabatan_sekarang}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan Ditawarkan</td><td>{tawaran.jabatan_tawaran}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Tanggal Efektif</td><td>{tawaran.tanggal_efektif}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Batas Konfirmasi</td><td>{tawaran.batas_konfirmasi}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Status Saat Ini</td><td>{tawaran.status_persetujuan}</td></tr>
          </tbody></table>
        </div>
        <div style={{ marginTop: 20 }}>
          <h4 style={{ marginBottom: 12 }}>Konfirmasi Karyawan</h4>
          <div className="form-group"><label className="required">Keputusan</label>
            <div style={{ display: 'flex', gap: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input type="radio" name="keputusan" checked={keputusan === 'Setuju'} onChange={() => setKeputusan('Setuju')} /> Setuju
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input type="radio" name="keputusan" checked={keputusan === 'Tidak Setuju'} onChange={() => setKeputusan('Tidak Setuju')} /> Tidak Setuju
              </label>
            </div>
          </div>
          <div className="form-group">
            <label>Alasan / Catatan</label>
            <textarea
              className="form-control"
              rows={3}
              value={alasan}
              onChange={e => setAlasan(e.target.value)}
              placeholder={keputusan === 'Tidak Setuju' ? 'Wajib diisi jika memilih Tidak Setuju' : 'Opsional'}
            />
          </div>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline" onClick={() => { setKeputusan(''); setAlasan(''); }}>Batal</button>
          <button
            className="btn btn-primary"
            disabled={!keputusan || (keputusan === 'Tidak Setuju' && !alasan)}
            onClick={handleSubmit}
          >
            Kirim Konfirmasi
          </button>
        </div>
      </div>
    </div>
  );
}
