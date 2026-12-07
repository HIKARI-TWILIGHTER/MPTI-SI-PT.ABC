import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './data/DataContext';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './pages/dashboard/DashboardPage';
import UploadDokumenPage from './pages/lowongan/UploadDokumenPage';
import VerifikasiPage from './pages/lowongan/VerifikasiPage';
import UjianPsikotesPage from './pages/lowongan/UjianPsikotesPage';
import SeleksiPsikotesPage from './pages/lowongan/SeleksiPsikotesPage';
import SesiWawancaraPage from './pages/lowongan/SesiWawancaraPage';
import SeleksiWawancaraPage from './pages/lowongan/SeleksiWawancaraPage';
import DaftarUlangPage from './pages/lowongan/DaftarUlangPage';
import ValidasiSKPage from './pages/lowongan/ValidasiSKPage';
import KonfirmasiKenaikanPage from './pages/kenaikan-jabatan/KonfirmasiPage';
import RekapKenaikanPage from './pages/kenaikan-jabatan/RekapPage';
import ValidasiSKKenaikanPage from './pages/kenaikan-jabatan/ValidasiSKKenaikanPage';
import AnalisisPage from './pages/pemecatan/AnalisisPage';
import EarlyNoticePage from './pages/pemecatan/EarlyNoticePage';
import ProsesPemecatanPage from './pages/pemecatan/ProsesPemecatanPage';

function NotFound() {
  return (
    <div className="empty-state">
      <h3>Halaman Tidak Ditemukan</h3>
      <p>Silakan pilih menu di sidebar.</p>
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DashboardPage />} />

            {/* Calon Karyawan */}
            <Route path="/lowongan/upload-dokumen" element={<UploadDokumenPage />} />
            <Route path="/lowongan/ujian-psikotes" element={<UjianPsikotesPage />} />
            <Route path="/lowongan/daftar-ulang" element={<DaftarUlangPage />} />

            {/* HRD - Lowongan */}
            <Route path="/lowongan/verifikasi" element={<VerifikasiPage />} />
            <Route path="/lowongan/seleksi-psikotes" element={<SeleksiPsikotesPage />} />
            <Route path="/lowongan/sesi-wawancara" element={<SesiWawancaraPage />} />
            <Route path="/lowongan/seleksi-wawancara" element={<SeleksiWawancaraPage />} />
            <Route path="/lowongan/validasi-sk" element={<ValidasiSKPage />} />

            {/* Karyawan */}
            <Route path="/kenaikan-jabatan/konfirmasi" element={<KonfirmasiKenaikanPage />} />

            {/* HRD - Kenaikan Jabatan */}
            <Route path="/kenaikan-jabatan/rekap" element={<RekapKenaikanPage />} />
            <Route path="/kenaikan-jabatan/validasi-sk" element={<ValidasiSKKenaikanPage />} />

            {/* HRD - Pemecatan */}
            <Route path="/pemecatan/analisis" element={<AnalisisPage />} />
            <Route path="/pemecatan/early-notice" element={<EarlyNoticePage />} />
            <Route path="/pemecatan/proses" element={<ProsesPemecatanPage />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
