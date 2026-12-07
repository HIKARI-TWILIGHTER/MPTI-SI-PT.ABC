import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';
import { formatRupiah } from '../../utils/helpers';

export default function ValidasiSKPage() {
  const { skPegawai, updateSKPegawai } = useData();
  const [catatan, setCatatan] = useState('');
  const [saved, setSaved] = useState(false);
  const [previewSK, setPreviewSK] = useState<string | null>(null);

  const handleValidasi = (nomor_sk: string, status: 'Valid' | 'Tidak Valid' | 'Menunggu') => {
    updateSKPegawai(skPegawai.map(sk => sk.nomor_sk === nomor_sk ? { ...sk, status_validasi: status } : sk));
    setSaved(false);
  };
  const selectedSK = skPegawai.find(sk => sk.nomor_sk === previewSK);

  return (
    <div>
      <PageHeader title="Validasi SK Pegawai" breadcrumb={['Lowongan Kerja', 'Validasi SK']} />
      {saved && <div className="alert alert-success">SK yang divalidasi dikirim ke Divisi HRD dan Karyawan.</div>}
      <div className="card">
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Petinggi Perusahaan</h3></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Nomor SK</th><th>Nama Pegawai</th><th>Jabatan</th><th>Gaji Pokok</th><th>Status</th></tr></thead>
            <tbody>
              {skPegawai.map((sk, i) => (
                <tr key={sk.nomor_sk} style={{ cursor: 'pointer' }} onClick={() => setPreviewSK(sk.nomor_sk)}>
                  <td>{String(i + 1).padStart(2, '0')}</td><td>{sk.nomor_sk}</td><td>{sk.nama_pegawai}</td><td>{sk.jabatan}</td><td>{formatRupiah(sk.gaji_pokok)}</td>
                  <td><select className="form-control" style={{ width: 'auto', minWidth: 130 }} value={sk.status_validasi} onClick={e => e.stopPropagation()}
                    onChange={(e) => handleValidasi(sk.nomor_sk, e.target.value as 'Valid' | 'Tidak Valid' | 'Menunggu')}>
                    <option value="Menunggu">Menunggu</option><option value="Valid">Valid</option><option value="Tidak Valid">Tidak Valid</option></select></td>
                </tr>))}
            </tbody>
          </table>
        </div>
        {selectedSK && (
          <div style={{ marginTop: 20 }}>
            <h4 style={{ marginBottom: 12 }}>Pratinjau SK Pegawai</h4>
            <div className="surat-preview">
              <div className="surat-header"><h2>PT. ABC</h2><p>PT. ABC Cabang Padang</p><p>Jl. Prof. Hamka No. 11 Padang</p></div>
              <div className="surat-title"><h3>SURAT KEPUTUSAN</h3><p>Nomor: {selectedSK.nomor_sk}</p><p>tentang Pengangkatan Pegawai</p></div>
              <p>Dengan ini ditetapkan bahwa calon pegawai yang telah lulus seluruh tahapan seleksi diangkat sebagai pegawai PT. ABC Cabang Padang:</p>
              <table style={{ margin: '16px 0', width: '100%' }}><tbody>
                <tr><td style={{ fontWeight: 600, width: 180 }}>Nama Pegawai</td><td>{selectedSK.nama_pegawai}</td></tr>
                <tr><td style={{ fontWeight: 600 }}>NIP</td><td>{selectedSK.nip}</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Jabatan</td><td>{selectedSK.jabatan}</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Gaji Pokok</td><td>{formatRupiah(selectedSK.gaji_pokok)}</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Berlaku Mulai</td><td>{selectedSK.tanggal_mulai}</td></tr>
              </tbody></table>
              <div className="surat-footer">
                <div className="surat-sign"><p>Disusun oleh, HRD</p><div className="sign-line">(Harif)</div></div>
                <div className="surat-sign"><p>Divalidasi oleh,</p><div className="sign-line">(Petinggi Perusahaan)</div></div>
              </div>
            </div>
          </div>
        )}
        <div className="form-group mt-4"><label>Catatan validasi (opsional)</label><textarea className="form-control" rows={3} value={catatan} onChange={e => setCatatan(e.target.value)} placeholder="Isi catatan jika ada..." /></div>
        <div className="btn-group"><button className="btn btn-danger">Tolak</button><button className="btn btn-success" onClick={() => setSaved(true)}>Validasi SK</button></div>
      </div>
    </div>
  );
}
