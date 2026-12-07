import { NavLink } from 'react-router-dom';

interface Props {
  role: 'calon_karyawan' | 'karyawan' | 'hrd';
  onRoleChange: (role: 'calon_karyawan' | 'karyawan' | 'hrd') => void;
}

export default function Sidebar({ role, onRoleChange }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>PT. ABC</h2>
        <p>Sistem Informasi Personalia</p>
      </div>

      {/* Role Selector */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <label style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.5, display: 'block', marginBottom: 6 }}>
          Login sebagai
        </label>
        <select
          value={role}
          onChange={(e) => onRoleChange(e.target.value as Props['role'])}
          style={{
            width: '100%', padding: '6px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.8rem', cursor: 'pointer',
          }}
        >
          <option value="hrd" style={{ color: '#1e293b' }}>HRD (Admin)</option>
          <option value="karyawan" style={{ color: '#1e293b' }}>Karyawan / Pegawai</option>
          <option value="calon_karyawan" style={{ color: '#1e293b' }}>Calon Karyawan</option>
        </select>
      </div>

      <nav className="sidebar-nav">

        {/* === MENU UNTUK SEMUA ROLE === */}
        <div className="nav-section">Menu Utama</div>
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
          <span className="icon">D</span> Dashboard
        </NavLink>

        {/* === MENU CALON KARYAWAN === */}
        {role === 'calon_karyawan' && (
          <>
            <div className="nav-section">Lowongan Kerja</div>
            <NavLink to="/lowongan/upload-dokumen" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">1</span> Upload Dokumen Dasar
            </NavLink>
            <NavLink to="/lowongan/ujian-psikotes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">2</span> Ujian Psikotes Online
            </NavLink>
            <NavLink to="/lowongan/daftar-ulang" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">3</span> Daftar Ulang
            </NavLink>
          </>
        )}

        {/* === MENU KARYAWAN / PEGAWAI === */}
        {role === 'karyawan' && (
          <>
            <div className="nav-section">Kenaikan Jabatan</div>
            <NavLink to="/kenaikan-jabatan/konfirmasi" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">1</span> Konfirmasi Kenaikan
            </NavLink>
          </>
        )}

        {/* === MENU HRD (ADMIN) === */}
        {role === 'hrd' && (
          <>
            <div className="nav-section">Lowongan Kerja</div>
            <NavLink to="/lowongan/verifikasi" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">1</span> Verifikasi Dokumen
            </NavLink>
            <NavLink to="/lowongan/seleksi-psikotes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">2</span> Seleksi Psikotes
            </NavLink>
            <NavLink to="/lowongan/sesi-wawancara" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">3</span> Sesi Wawancara
            </NavLink>
            <NavLink to="/lowongan/seleksi-wawancara" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">4</span> Seleksi Wawancara
            </NavLink>
            <NavLink to="/lowongan/validasi-sk" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">5</span> Validasi SK Pegawai
            </NavLink>

            <div className="nav-section">Kenaikan Jabatan</div>
            <NavLink to="/kenaikan-jabatan/rekap" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">1</span> Rekap Kenaikan
            </NavLink>
            <NavLink to="/kenaikan-jabatan/validasi-sk" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">2</span> Validasi SK Kenaikan
            </NavLink>

            <div className="nav-section">Pemecatan</div>
            <NavLink to="/pemecatan/analisis" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">1</span> Analisis Pegawai
            </NavLink>
            <NavLink to="/pemecatan/early-notice" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">2</span> Early Notice
            </NavLink>
            <NavLink to="/pemecatan/proses" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="icon">3</span> Proses Pemecatan
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}
