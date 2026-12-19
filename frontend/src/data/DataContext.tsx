// ============================================================
// DataContext - Shared state management + sinkronisasi Backend API
// Fail-safe: Jika backend mati/error, aplikasi tetap berjalan
// menggunakan state lokal & dummy data tanpa crash.
// ============================================================

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type {
  CalonPegawai,
  VerifikasiCalon,
  HasilUjian,
  SesiWawancara,
  HasilWawancara,
  DokumenTambahan,
  SKPegawaiBaru,
  Pegawai,
  TawaranKenaikanGolongan,
  
} from '../types';
import {
  dummyCalonPegawai,
  dummyVerifikasi,
  dummyHasilUjian,
  dummySesiWawancara,
  dummyHasilWawancara,
  dummySKPegawai,
  dummyPegawai,
  dummyTawaranKenaikan,
  
} from '../data/mockData';

const API_BASE = import.meta.env.VITE_API_URL ?? '';

type ActiveRole = 'calon_karyawan' | 'karyawan' | 'hrd';

interface DataContextType {
  // Role aktif & status koneksi backend
  role: ActiveRole;
  setRole: (role: ActiveRole) => void;
  backendOnline: boolean;

  // Data
  calonPegawai: CalonPegawai[];
  verifikasi: VerifikasiCalon[];
  hasilUjian: HasilUjian[];
  sesiWawancara: SesiWawancara[];
  hasilWawancara: HasilWawancara[];
  dokumenTambahan: DokumenTambahan[];
  skPegawai: SKPegawaiBaru[];
  pegawai: Pegawai[];
  tawaranKenaikan: TawaranKenaikanGolongan[];
  

  // Actions - Lowongan
  tambahCalonPegawai: (calon: CalonPegawai) => void;
  updateVerifikasi: (data: VerifikasiCalon[]) => void;
  tambahHasilUjian: (hasil: HasilUjian) => void;
  updateHasilUjian: (data: HasilUjian[]) => void;
  tambahSesiWawancara: (sesi: SesiWawancara) => void;
  updateHasilWawancara: (data: HasilWawancara[]) => void;
  tambahDokumenTambahan: (dok: DokumenTambahan) => void;
  updateSKPegawai: (data: SKPegawaiBaru[]) => void;

  // Actions - Pegawai
  tambahPegawai: (p: Pegawai) => void;
  

  // Actions - Kenaikan
    updateTawaranKenaikan: (nip: string, perubahan: Partial<Pick<TawaranKenaikanGolongan, 'status_persetujuan' | 'alasan_persetujuan' | 'validasi' | 'catatan_validasi'>>) => Promise<boolean>;

  // Helpers
  getNamaCalon: (nik: string) => string;
  getNamaPegawai: (nip: string) => string;
  getJabatanPegawai: (nip: string) => string;
  getCalonByNik: (nik: string) => CalonPegawai | undefined;
}

const DataContext = createContext<DataContextType | null>(null);

export function useData(): DataContextType {
  const ctx = useContext(DataContext);
  if (!ctx) {
    console.warn('useData() called outside DataProvider, returning empty data');
    return {
      role: 'hrd', setRole: () => {},
      backendOnline: false,
      calonPegawai: [], verifikasi: [], hasilUjian: [], sesiWawancara: [],
      hasilWawancara: [], dokumenTambahan: [], skPegawai: [], pegawai: [],
      tawaranKenaikan: [],
      tambahCalonPegawai: () => {}, updateVerifikasi: () => {},
      tambahHasilUjian: () => {}, updateHasilUjian: () => {},
      tambahSesiWawancara: () => {}, updateHasilWawancara: () => {},
      tambahDokumenTambahan: () => {}, updateSKPegawai: () => {},
            tambahPegawai: () => {},
      updateTawaranKenaikan: async () => false,
      getNamaCalon: () => 'N/A', getNamaPegawai: () => 'N/A',
      getJabatanPegawai: () => 'N/A', getCalonByNik: () => undefined,
    };
  }
  return ctx;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<ActiveRole>('hrd');
  const [backendOnline, setBackendOnline] = useState(false);
  const [calonPegawai, setCalonPegawai] = useState<CalonPegawai[]>(dummyCalonPegawai);
  const [verifikasi, setVerifikasi] = useState<VerifikasiCalon[]>(dummyVerifikasi);
  const [hasilUjian, setHasilUjian] = useState<HasilUjian[]>(dummyHasilUjian);
  const [sesiWawancara, setSesiWawancara] = useState<SesiWawancara[]>(dummySesiWawancara);
  const [hasilWawancara, setHasilWawancara] = useState<HasilWawancara[]>(dummyHasilWawancara);
  const [dokumenTambahan, setDokumenTambahan] = useState<DokumenTambahan[]>([]);
  const [skPegawai, setSKPegawai] = useState<SKPegawaiBaru[]>(dummySKPegawai);
  const [pegawai, setPegawai] = useState<Pegawai[]>(dummyPegawai);
  const [tawaranKenaikan, setTawaranKenaikan] = useState<TawaranKenaikanGolongan[]>(dummyTawaranKenaikan);
  

  const syncApi = async (path: string, options?: RequestInit) => {
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
      });
      if (res.ok) {
        setBackendOnline(true);
        return res;
      }
    } catch {
      setBackendOnline(false);
    }
    return null;
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/bootstrap`);
        if (!res.ok || !active) return;
        const data = await res.json();
        if (!active) return;
        if (Array.isArray(data.calonPegawai)) setCalonPegawai(data.calonPegawai);
        if (Array.isArray(data.verifikasi)) setVerifikasi(data.verifikasi);
        if (Array.isArray(data.hasilUjian)) setHasilUjian(data.hasilUjian);
        if (Array.isArray(data.sesiWawancara)) setSesiWawancara(data.sesiWawancara);
        if (Array.isArray(data.hasilWawancara)) setHasilWawancara(data.hasilWawancara);
        if (Array.isArray(data.dokumenTambahan)) setDokumenTambahan(data.dokumenTambahan);
        if (Array.isArray(data.skPegawai)) setSKPegawai(data.skPegawai);
        if (Array.isArray(data.pegawai)) setPegawai(data.pegawai);
        if (Array.isArray(data.tawaranKenaikan)) setTawaranKenaikan(data.tawaranKenaikan);
        
        setBackendOnline(true);
      } catch {
        if (active) setBackendOnline(false);
      }
    })();
    return () => { active = false; };
  }, []);

  // === Actions ===
  const tambahCalonPegawai = (calon: CalonPegawai) => {
    setCalonPegawai(prev => (prev.some(c => c.nik === calon.nik) ? prev : [...prev, calon]));
    setVerifikasi(prev => {
      if (prev.some(v => v.nik === calon.nik)) return prev;
      return [...prev, {
        nik: calon.nik,
        ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true,
        status_verifikasi: 'Menunggu' as const,
      }];
    });
    void syncApi('/api/lowongan/calon-pegawai', {
      method: 'POST',
      body: JSON.stringify(calon),
    });
  };

  const updateVerifikasi = (nextData: VerifikasiCalon[]) => {
    const prevMap = new Map(verifikasi.map(v => [v.nik, v.status_verifikasi]));
    setVerifikasi(nextData);
    for (const item of nextData) {
      if (prevMap.get(item.nik) !== item.status_verifikasi) {
        void syncApi(`/api/lowongan/verifikasi/${encodeURIComponent(item.nik)}`, {
          method: 'PATCH',
          body: JSON.stringify({ status_verifikasi: item.status_verifikasi }),
        });
      }
    }
  };

  const tambahHasilUjian = (hasil: HasilUjian) => {
    setHasilUjian(prev => [...prev, hasil]);
    void syncApi('/api/lowongan/hasil-ujian', {
      method: 'POST',
      body: JSON.stringify(hasil),
    });
  };

  const updateHasilUjian = (nextData: HasilUjian[]) => {
    setHasilUjian(nextData);
    void syncApi('/api/lowongan/hasil-ujian/batch', {
      method: 'PUT',
      body: JSON.stringify(nextData.map(h => ({ nomor_peserta: h.nomor_peserta, status_seleksi: h.status_seleksi }))),
    });
  };

  const tambahSesiWawancara = (sesi: SesiWawancara) => {
    setSesiWawancara(prev => [...prev, sesi]);
    void syncApi('/api/lowongan/sesi-wawancara', {
      method: 'POST',
      body: JSON.stringify(sesi),
    });
  };

  const updateHasilWawancara = (nextData: HasilWawancara[]) => {
    const prevMap = new Map(hasilWawancara.map(h => [`${h.id_sesi}:${h.nik_peserta}`, h.keputusan]));
    setHasilWawancara(nextData);
    for (const item of nextData) {
      if (prevMap.get(`${item.id_sesi}:${item.nik_peserta}`) !== item.keputusan) {
        void syncApi('/api/lowongan/hasil-wawancara', {
          method: 'PATCH',
          body: JSON.stringify({
            id_sesi: item.id_sesi,
            nik_peserta: item.nik_peserta,
            keputusan: item.keputusan,
          }),
        });
      }
    }
  };

  const tambahDokumenTambahan = (dok: DokumenTambahan) => {
    setDokumenTambahan(prev => [...prev.filter(d => d.nik !== dok.nik), dok]);
    void syncApi('/api/lowongan/dokumen-tambahan', {
      method: 'POST',
      body: JSON.stringify(dok),
    });
  };

  const updateSKPegawai = (nextData: SKPegawaiBaru[]) => {
    const prevMap = new Map(skPegawai.map(s => [s.nomor_sk, s.status_validasi]));
    setSKPegawai(nextData);
    for (const item of nextData) {
      if (prevMap.get(item.nomor_sk) !== item.status_validasi) {
        if (item.status_validasi === 'Valid') {
          setPegawai(prev => {
            if (prev.some(p => p.nip === item.nip)) return prev;
            return [...prev, {
              nip: item.nip,
              nik: item.nik,
              nama: item.nama_pegawai,
              jenis_kelamin: 'L',
              tanggal_lahir: '1998-01-01',
              status_pernikahan: 'Belum Menikah',
              kk: '1371010000000000',
              pendidikan_terakhir: 'S1',
              jabatan: `Staf ${item.jabatan}`,
              tanggal_masuk: item.tanggal_mulai,
            }];
          });
        }
        void syncApi('/api/lowongan/sk-pegawai', {
          method: 'PATCH',
          body: JSON.stringify({ nomor_sk: item.nomor_sk, status_validasi: item.status_validasi }),
        });
      }
    }
  };

  const tambahPegawai = (p: Pegawai) => {
    setPegawai(prev => (prev.some(pg => pg.nip === p.nip) ? prev : [...prev, p]));
    void syncApi('/api/pegawai', {
      method: 'POST',
      body: JSON.stringify(p),
    });
  };

    const updateTawaranKenaikan: DataContextType['updateTawaranKenaikan'] = async (nip, perubahan) => {
    const response = await syncApi(`/api/kenaikan-golongan/${encodeURIComponent(nip)}`, {
      method: 'PATCH',
      body: JSON.stringify(perubahan),
    });
    if (!response) return false;
    const { tawaran }: { tawaran?: TawaranKenaikanGolongan } = await response.json().catch(() => ({}));
    if (!tawaran) return false;
    setTawaranKenaikan(prev => prev.map(t => t.nip === nip ? tawaran : t));
    if (tawaran.validasi === 'Valid') {
      setPegawai(prev => prev.map(p => p.nip === nip ? { ...p, golongan: tawaran.golongan_tawaran } : p));
    }
    return true;
  };

  // === Helpers ===
  const getNamaCalon = (nik: string) => calonPegawai.find(c => c.nik === nik)?.nama_lengkap ?? 'N/A';
  const getNamaPegawai = (nip: string) => pegawai.find(p => p.nip === nip)?.nama ?? 'N/A';
  const getJabatanPegawai = (nip: string) => pegawai.find(p => p.nip === nip)?.jabatan ?? 'N/A';
  const getCalonByNik = (nik: string) => calonPegawai.find(c => c.nik === nik);

  const value: DataContextType = {
    role, setRole,
    backendOnline,
    calonPegawai, verifikasi, hasilUjian, sesiWawancara,
    hasilWawancara, dokumenTambahan, skPegawai, pegawai,
    tawaranKenaikan,
    tambahCalonPegawai, updateVerifikasi,
    tambahHasilUjian, updateHasilUjian,
    tambahSesiWawancara, updateHasilWawancara,
    tambahDokumenTambahan, updateSKPegawai,
        tambahPegawai, updateTawaranKenaikan,
    getNamaCalon, getNamaPegawai, getJabatanPegawai, getCalonByNik,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
