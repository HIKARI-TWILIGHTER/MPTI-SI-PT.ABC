import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import { useData } from '../../data/DataContext';
import { daftarPosisi } from '../../data/mockData';

export default function DashboardPage() {
  const {
    role,
    backendOnline,
    calonPegawai,
    verifikasi,
    hasilUjian,
    sesiWawancara,
    hasilWawancara,
    dokumenTambahan,
    skPegawai,
    pegawai,
    tawaranKenaikan,
    kandidatPemecatan,
    tambahPegawai,
  } = useData();

  // State khusus HRD (Admin)
  const [showTambah, setShowTambah] = useState(false);
  const [pesanSukses, setPesanSukses] = useState('');
  const [formPegawai, setFormPegawai] = useState({
    nip: '',
    nik: '',
    nama: '',
    jenis_kelamin: 'L' as 'L' | 'P',
    tanggal_lahir: '1998-01-01',
    status_pernikahan: 'Belum Menikah',
    kk: '',
    pendidikan_terakhir: 'S1',
    jabatan: 'Staf Keuangan',
    tanggal_masuk: new Date().toISOString().slice(0, 10),
  });

  // State selector akun demo untuk Karyawan & Calon Karyawan
  const [selectedNip, setSelectedNip] = useState(pegawai[0]?.nip ?? '');
  const [selectedNik, setSelectedNik] = useState(calonPegawai[0]?.nik ?? '');

  const handleTambahPegawai = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formPegawai.nip.trim() || !formPegawai.nama.trim()) return;
    tambahPegawai({
      ...formPegawai,
      nip: formPegawai.nip.trim(),
      nik: formPegawai.nik.trim() || '1371010000000000',
      nama: formPegawai.nama.trim(),
      kk: formPegawai.kk.trim() || '1371010000000000',
    });
    setPesanSukses(`Pegawai ${formPegawai.nama} (${formPegawai.nip}) berhasil ditambahkan.`);
    setShowTambah(false);
    setFormPegawai({
      nip: '', nik: '', nama: '', jenis_kelamin: 'L', tanggal_lahir: '1998-01-01',
      status_pernikahan: 'Belum Menikah', kk: '', pendidikan_terakhir: 'S1',
      jabatan: 'Staf Keuangan', tanggal_masuk: new Date().toISOString().slice(0, 10),
    });
  };

  // ============================================================
  // 1. DASHBOARD CALON KARYAWAN
  // ============================================================
  if (role === 'calon_karyawan') {
    const nikAktif = selectedNik || calonPegawai[0]?.nik || '';
    const calonAktif = calonPegawai.find(c => c.nik === nikAktif) ?? calonPegawai[0];
    const verifAktif = calonAktif ? verifikasi.find(v => v.nik === calonAktif.nik) : undefined;
    const ujianAktif = calonAktif ? hasilUjian.find(u => u.nik === calonAktif.nik) : undefined;
    const wawancaraAktif = calonAktif ? hasilWawancara.find(w => w.nik_peserta === calonAktif.nik) : undefined;
    const dokAktif = calonAktif ? dokumenTambahan.find(d => d.nik === calonAktif.nik) : undefined;
    const skAktif = calonAktif ? skPegawai.find(s => s.nik === calonAktif.nik) : undefined;

    return (
      <div>
        <PageHeader title="Dashboard Calon Karyawan" breadcrumb={['Portal Pelamar', 'Dashboard']} />

        <div className="card">
          <div className="card-header">
            <h3>Profil Pelamar & Simulasi Akun</h3>
            <span className={`badge ${backendOnline ? 'badge-success' : 'badge-warning'}`}>
              {backendOnline ? 'Terhubung ke Backend' : 'Mode Offline'}
            </span>
          </div>
          {calonPegawai.length > 0 ? (
            <div className="form-row">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Pilih Akun Pelamar (Demo)</label>
                <select className="form-control" value={calonAktif?.nik ?? ''} onChange={e => setSelectedNik(e.target.value)}>
                  {calonPegawai.map(c => (
                    <option key={c.nik} value={c.nik}>{c.nama_lengkap} - {c.posisi_pilihan} ({c.nik})</option>
                  ))}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Posisi Dilamar</label>
                <input className="form-control" value={calonAktif?.posisi_pilihan ?? '-'} disabled />
              </div>
            </div>
          ) : (
            <p style={{ color: '#64748b' }}>Belum ada data lamaran. Silakan kirim dokumen dasar terlebih dahulu.</p>
          )}
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value" style={{ fontSize: '1.3rem' }}>{verifAktif?.status_verifikasi ?? 'Belum Daftar'}</div>
            <div className="stat-label">Verifikasi Berkas</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ fontSize: '1.3rem' }}>{ujianAktif ? `${ujianAktif.nilai} (${ujianAktif.status_seleksi})` : 'Belum Ujian'}</div>
            <div className="stat-label">Hasil Psikotes</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ fontSize: '1.3rem' }}>{wawancaraAktif ? `${wawancaraAktif.nilai} (${wawancaraAktif.keputusan})` : 'Menunggu'}</div>
            <div className="stat-label">Hasil Wawancara</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ fontSize: '1.3rem' }}>{skAktif?.status_validasi ?? 'Belum Terbit'}</div>
            <div className="stat-label">Status SK Pegawai</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Alur Proses Rekrutmen Anda</h3></div>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Tahap</th><th>Keterangan</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                <tr>
                  <td>1. Upload Dokumen Dasar</td>
                  <td>KTP, Ijazah, CV, dan Surat Lamaran</td>
                  <td><StatusBadge status={calonAktif ? 'Selesai' : 'Menunggu'} /></td>
                  <td><Link to="/lowongan/upload-dokumen" className="btn btn-sm btn-outline">Buka Form</Link></td>
                </tr>
                <tr>
                  <td>2. Verifikasi Administrasi</td>
                  <td>Pemeriksaan kelengkapan dokumen oleh HRD</td>
                  <td><StatusBadge status={verifAktif?.status_verifikasi ?? 'Menunggu'} /></td>
                  <td><span style={{ fontSize: '0.8rem', color: '#64748b' }}>Diproses HRD</span></td>
                </tr>
                <tr>
                  <td>3. Ujian Psikotes Online</td>
                  <td>40 soal pilihan ganda (45 menit)</td>
                  <td><StatusBadge status={ujianAktif?.status_seleksi ?? 'Menunggu'} /></td>
                  <td><Link to="/lowongan/ujian-psikotes" className="btn btn-sm btn-primary">Mulai / Lihat Ujian</Link></td>
                </tr>
                <tr>
                  <td>4. Wawancara</td>
                  <td>{sesiWawancara[0] ? `${sesiWawancara[0].nama} (${sesiWawancara[0].tanggal}, ${sesiWawancara[0].jam_mulai})` : 'Menunggu jadwal HRD'}</td>
                  <td><StatusBadge status={wawancaraAktif?.keputusan ?? 'Menunggu'} /></td>
                  <td>
                    {sesiWawancara[0]?.tautan ? (
                      <a href={sesiWawancara[0].tautan} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">Tautan Zoom</a>
                    ) : '-'}
                  </td>
                </tr>
                <tr>
                  <td>5. Daftar Ulang</td>
                  <td>Upload KK, Nomor Rekening, Bank, dan NPWP</td>
                  <td><StatusBadge status={dokAktif ? 'Selesai' : 'Menunggu'} /></td>
                  <td><Link to="/lowongan/daftar-ulang" className="btn btn-sm btn-outline">Isi Daftar Ulang</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // 2. DASHBOARD KARYAWAN / PEGAWAI
  // ============================================================
  if (role === 'karyawan') {
    const nipAktif = selectedNip || pegawai[0]?.nip || '';
    const pegawaiAktif = pegawai.find(p => p.nip === nipAktif) ?? pegawai[0];
    const tawaranSaya = pegawaiAktif ? tawaranKenaikan.find(t => t.nip === pegawaiAktif.nip) : undefined;

    return (
      <div>
        <PageHeader title="Dashboard Karyawan" breadcrumb={['Portal Pegawai', 'Dashboard']} />

        <div className="card">
          <div className="card-header">
            <h3>Profil Karyawan Aktif</h3>
            <span className={`badge ${backendOnline ? 'badge-success' : 'badge-warning'}`}>
              {backendOnline ? 'Terhubung ke Backend' : 'Mode Offline'}
            </span>
          </div>
          {pegawaiAktif ? (
            <>
              <div className="form-group">
                <label>Pilih Akun Karyawan (Demo)</label>
                <select className="form-control" value={pegawaiAktif.nip} onChange={e => setSelectedNip(e.target.value)} style={{ maxWidth: 400 }}>
                  {pegawai.map(p => (
                    <option key={p.nip} value={p.nip}>{p.nip} - {p.nama} ({p.jabatan})</option>
                  ))}
                </select>
              </div>
              <div className="stats-grid" style={{ marginBottom: 0 }}>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div className="stat-value" style={{ fontSize: '1.2rem' }}>{pegawaiAktif.nip}</div>
                  <div className="stat-label">NIP</div>
                </div>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div className="stat-value" style={{ fontSize: '1.2rem' }}>{pegawaiAktif.jabatan}</div>
                  <div className="stat-label">Jabatan Saat Ini</div>
                </div>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div className="stat-value" style={{ fontSize: '1.2rem' }}>{pegawaiAktif.pendidikan_terakhir}</div>
                  <div className="stat-label">Pendidikan</div>
                </div>
                <div className="stat-card" style={{ padding: 14 }}>
                  <div className="stat-value" style={{ fontSize: '1.2rem' }}>{pegawaiAktif.tanggal_masuk}</div>
                  <div className="stat-label">Tanggal Masuk</div>
                </div>
              </div>
            </>
          ) : (
            <p style={{ color: '#64748b' }}>Data karyawan tidak tersedia.</p>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Tawaran Kenaikan Jabatan Saya</h3>
            {tawaranSaya && <StatusBadge status={tawaranSaya.status_persetujuan} />}
          </div>
          {tawaranSaya ? (
            <div>
              <table style={{ width: '100%', marginBottom: 16 }}>
                <tbody>
                  <tr><td style={{ fontWeight: 600, width: 200, padding: '6px 0' }}>Jabatan Sekarang</td><td>{tawaranSaya.jabatan_sekarang}</td></tr>
                  <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan Ditawarkan</td><td><strong>{tawaranSaya.jabatan_tawaran}</strong></td></tr>
                  <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Batas Konfirmasi</td><td>{tawaranSaya.batas_konfirmasi}</td></tr>
                  <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Tanggal Efektif</td><td>{tawaranSaya.tanggal_efektif}</td></tr>
                  <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Status Validasi SK</td><td><StatusBadge status={tawaranSaya.validasi} /></td></tr>
                </tbody>
              </table>
              <Link to="/kenaikan-jabatan/konfirmasi" className="btn btn-primary btn-sm">
                Buka Form Konfirmasi Kenaikan
              </Link>
            </div>
          ) : (
            <p style={{ color: '#64748b' }}>Belum ada tawaran kenaikan jabatan untuk akun Anda saat ini.</p>
          )}
        </div>
      </div>
    );
  }

  // ============================================================
  // 3. DASHBOARD HRD (ADMIN)
  // ============================================================
  return (
    <div>
      <PageHeader title="Dashboard HRD (Admin)" breadcrumb={['Sistem Personalia', 'Dashboard Admin']} />

      <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className={`badge ${backendOnline ? 'badge-success' : 'badge-warning'}`}>
          {backendOnline ? 'Terhubung ke Backend API (SQLite)' : 'Mode Offline / Fail-safe (Data Lokal)'}
        </span>
      </div>

      {pesanSukses && <div className="alert alert-success">{pesanSukses}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{calonPegawai.length}</div>
          <div className="stat-label">Calon Pegawai</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pegawai.length}</div>
          <div className="stat-label">Pegawai Aktif</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{tawaranKenaikan.length}</div>
          <div className="stat-label">Tawaran Kenaikan</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{kandidatPemecatan.filter(k => k.keputusan_atasan === 'Akan Dipecat').length}</div>
          <div className="stat-label">Kandidat Pemecatan</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Ringkasan Modul Personalia (HRD)</h3></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          <div className="card" style={{ borderLeft: '4px solid #3b82f6', marginBottom: 0 }}>
            <h4 style={{ marginBottom: 8 }}>Lowongan Kerja</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 12 }}>Verifikasi berkas, seleksi psikotes, wawancara, dan validasi SK pegawai baru.</p>
            <Link to="/lowongan/verifikasi" className="btn btn-sm btn-outline">Kelola Lowongan</Link>
          </div>
          <div className="card" style={{ borderLeft: '4px solid #10b981', marginBottom: 0 }}>
            <h4 style={{ marginBottom: 8 }}>Kenaikan Jabatan</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 12 }}>Rekap persetujuan karyawan dan validasi SK kenaikan jabatan.</p>
            <Link to="/kenaikan-jabatan/rekap" className="btn btn-sm btn-outline">Kelola Kenaikan</Link>
          </div>
          <div className="card" style={{ borderLeft: '4px solid #ef4444', marginBottom: 0 }}>
            <h4 style={{ marginBottom: 8 }}>Pemecatan</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 12 }}>Analisis kinerja, penerbitan early notice, dan penonaktifan pegawai.</p>
            <Link to="/pemecatan/analisis" className="btn btn-sm btn-outline">Kelola Pemecatan</Link>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Data Pegawai Aktif ({pegawai.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={() => { setShowTambah(v => !v); setPesanSukses(''); }}>
            {showTambah ? 'Tutup Form' : '+ Tambah Pegawai'}
          </button>
        </div>

        {showTambah && (
          <form onSubmit={handleTambahPegawai} className="card" style={{ background: '#f8fafc', marginBottom: 16 }}>
            <h4 style={{ marginBottom: 12 }}>Form Tambah Pegawai Baru (Khusus HRD)</h4>
            <div className="form-row">
              <div className="form-group">
                <label className="required">NIP</label>
                <input className="form-control" maxLength={8} required placeholder="Contoh: 2611005"
                  value={formPegawai.nip} onChange={e => setFormPegawai(p => ({ ...p, nip: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="required">NIK</label>
                <input className="form-control" maxLength={16} required placeholder="16 digit NIK"
                  value={formPegawai.nik} onChange={e => setFormPegawai(p => ({ ...p, nik: e.target.value }))} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="required">Nama Lengkap</label>
                <input className="form-control" required placeholder="Nama pegawai"
                  value={formPegawai.nama} onChange={e => setFormPegawai(p => ({ ...p, nama: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="required">Jabatan</label>
                <select className="form-control" value={formPegawai.jabatan}
                  onChange={e => setFormPegawai(p => ({ ...p, jabatan: e.target.value }))}>
                  {daftarPosisi.map(pos => <option key={pos} value={`Staf ${pos}`}>Staf {pos}</option>)}
                  <option value="Supervisor Keuangan">Supervisor Keuangan</option>
                  <option value="Manager Divisi">Manager Divisi</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Jenis Kelamin</label>
                <select className="form-control" value={formPegawai.jenis_kelamin}
                  onChange={e => setFormPegawai(p => ({ ...p, jenis_kelamin: e.target.value as 'L' | 'P' }))}>
                  <option value="L">Laki-laki (L)</option>
                  <option value="P">Perempuan (P)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Pendidikan Terakhir</label>
                <select className="form-control" value={formPegawai.pendidikan_terakhir}
                  onChange={e => setFormPegawai(p => ({ ...p, pendidikan_terakhir: e.target.value }))}>
                  <option value="SMA/SMK">SMA/SMK</option>
                  <option value="D3">D3</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                </select>
              </div>
              <div className="form-group">
                <label>Tanggal Masuk</label>
                <input className="form-control" type="date" value={formPegawai.tanggal_masuk}
                  onChange={e => setFormPegawai(p => ({ ...p, tanggal_masuk: e.target.value }))} />
              </div>
            </div>
            <div className="btn-group">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowTambah(false)}>Batal</button>
              <button type="submit" className="btn btn-primary btn-sm">Simpan Pegawai</button>
            </div>
          </form>
        )}

        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>NIP</th><th>Nama</th><th>Jabatan</th><th>Pendidikan</th><th>Tanggal Masuk</th></tr></thead>
            <tbody>
              {pegawai.map((p, i) => (
                <tr key={p.nip}>
                  <td>{String(i + 1).padStart(2, '0')}</td>
                  <td>{p.nip}</td><td>{p.nama}</td><td>{p.jabatan}</td><td>{p.pendidikan_terakhir}</td><td>{p.tanggal_masuk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
