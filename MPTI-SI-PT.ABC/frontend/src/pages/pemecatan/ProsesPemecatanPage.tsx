import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import { useData } from '../../data/DataContext';

export default function ProsesPemecatanPage() {
  const { pegawai, hapusPegawai, getNamaPegawai, getJabatanPegawai } = useData();
  const [kodePegawai, setKodePegawai] = useState('');
  const [searchedNip, setSearchedNip] = useState('');
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [processedInfo, setProcessedInfo] = useState<{ nip: string; nama: string } | null>(null);

  const pegawaiDitemukan = pegawai.find(p => p.nip === searchedNip);

  const handleSearch = () => {
    setSearchedNip(kodePegawai.trim());
    setKonfirmasi(false);
    setProcessedInfo(null);
  };

  const handleProses = () => {
    if (!pegawaiDitemukan) return;
    const info = { nip: pegawaiDitemukan.nip, nama: pegawaiDitemukan.nama };
    hapusPegawai(pegawaiDitemukan.nip);
    setProcessedInfo(info);
  };

  if (processedInfo) {
    return (
      <div>
        <PageHeader title="Pecat Pegawai dari Sistem" breadcrumb={['Pemecatan', 'Proses']} />
        <div className="alert alert-warning">
          Pegawai <strong>{processedInfo.nama}</strong> ({processedInfo.nip}) telah dinonaktifkan dari daftar pegawai aktif. Status: Nonaktif. Akses: Dicabut.
        </div>
        <button
          className="btn btn-outline"
          onClick={() => { setProcessedInfo(null); setSearchedNip(''); setKodePegawai(''); }}
        >
          Proses Pegawai Lain
        </button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Pecat Pegawai dari Sistem" breadcrumb={['Pemecatan', 'Proses']} />
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="card-header"><h3>Personalia &gt; Pemecatan &gt; Pecat Pegawai | HRD</h3></div>
        <div className="flex gap-2 items-center" style={{ marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label>Kode Pegawai (NIP)</label>
            <input
              className="form-control"
              value={kodePegawai}
              onChange={e => setKodePegawai(e.target.value)}
              placeholder="Masukkan NIP (misal: 2611001)"
              list="nip-pegawai-list"
            />
            <datalist id="nip-pegawai-list">
              {pegawai.map(p => (
                <option key={p.nip} value={p.nip}>{p.nama} - {p.jabatan}</option>
              ))}
            </datalist>
          </div>
          <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={handleSearch}>Cari</button>
        </div>

        {pegawaiDitemukan && (
          <>
            <div className="card" style={{ background: '#f8fafc' }}>
              <h4 style={{ marginBottom: 12 }}>Data Pegawai</h4>
              <table style={{ width: '100%' }}><tbody>
                <tr><td style={{ fontWeight: 600, width: 180, padding: '6px 0' }}>Nama</td><td>{getNamaPegawai(pegawaiDitemukan.nip)}</td></tr>
                <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan</td><td>{getJabatanPegawai(pegawaiDitemukan.nip)}</td></tr>
                <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Status</td><td><StatusBadge status="Aktif" /></td></tr>
              </tbody></table>
            </div>
            <div className="card mt-4" style={{ background: '#fef2f2', border: '1px solid #fca5a5' }}>
              <h4 style={{ marginBottom: 12, color: '#991b1b' }}>Proses Pemecatan</h4>
              <table style={{ width: '100%' }}><tbody>
                <tr><td style={{ fontWeight: 600, width: 180, padding: '6px 0' }}>No. Surat</td><td>SP-0001/HRD/2026</td></tr>
                <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Tgl. Pemecatan</td><td>{new Date().toLocaleDateString('id-ID')}</td></tr>
                <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Status Setelah</td><td><StatusBadge status="Nonaktif" /></td></tr>
                <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Akses Sistem</td><td><span className="badge badge-danger">Dicabut</span></td></tr>
              </tbody></table>
            </div>
            <div className="form-group mt-4">
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={konfirmasi} onChange={e => setKonfirmasi(e.target.checked)} />
                Pemecatan telah disetujui Petinggi Perusahaan dan data sudah benar
              </label>
            </div>
            <div className="btn-group">
              <button className="btn btn-outline" onClick={() => { setSearchedNip(''); setKonfirmasi(false); }}>Batal</button>
              <button className="btn btn-danger" disabled={!konfirmasi} onClick={handleProses}>Proses Pemecatan</button>
            </div>
          </>
        )}

        {searchedNip && !pegawaiDitemukan && (
          <div className="empty-state">
            <div className="icon">?</div>
            <p>Pegawai dengan kode "{searchedNip}" tidak ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
