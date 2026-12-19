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
import KonfirmasiKenaikanPage from './pages/kenaikan-golongan/KonfirmasiPage';
import RekapKenaikanPage from './pages/kenaikan-golongan/RekapPage';
import ValidasiSKKenaikanPage from './pages/kenaikan-golongan/ValidasiSKKenaikanPage';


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
            <Route path="/kenaikan-golongan/konfirmasi" element={<KonfirmasiKenaikanPage />} />

            {/* HRD - Kenaikan Jabatan */}
            <Route path="/kenaikan-golongan/rekap" element={<RekapKenaikanPage />} />
            <Route path="/kenaikan-golongan/validasi-sk" element={<ValidasiSKKenaikanPage />} />

            

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
