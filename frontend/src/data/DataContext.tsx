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
  TawaranKenaikanJabatan,
  KandidatPemecatan,
  SKPemecatan,
  PegawaiLalu,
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
  dummyKandidatPemecatan,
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
  tawaranKenaikan: TawaranKenaikanJabatan[];
  kandidatPemecatan: KandidatPemecatan[];
  skPemecatan: SKPemecatan[];
  pegawaiLalu: PegawaiLalu[];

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
  hapusPegawai: (nip: string, alasan?: string) => void;

  // Actions - Kenaikan
  updateTawaranKenaikan: (data: TawaranKenaikanJabatan[]) => void;

  // Actions - Pemecatan
  updateKandidatPemecatan: (data: KandidatPemecatan[]) => void;
  tambahSKPemecatan: (sk: SKPemecatan) => void;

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
      tawaranKenaikan: [], kandidatPemecatan: [], skPemecatan: [], pegawaiLalu: [],
      tambahCalonPegawai: () => {}, updateVerifikasi: () => {},
      tambahHasilUjian: () => {}, updateHasilUjian: () => {},
      tambahSesiWawancara: () => {}, updateHasilWawancara: () => {},
      tambahDokumenTambahan: () => {}, updateSKPegawai: () => {},
      tambahPegawai: () => {}, hapusPegawai: () => {},
      updateTawaranKenaikan: () => {}, updateKandidatPemecatan: () => {},
      tambahSKPemecatan: () => {},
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
  const [tawaranKenaikan, setTawaranKenaikan] = useState<TawaranKenaikanJabatan[]>(dummyTawaranKenaikan);
  const [kandidatPemecatan, setKandidatPemecatan] = useState<KandidatPemecatan[]>(dummyKandidatPemecatan);
  const [skPemecatan, setSKPemecatan] = useState<SKPemecatan[]>([]);
  const [pegawaiLalu, setPegawaiLalu] = useState<PegawaiLalu[]>([]);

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
        if (Array.isArray(data.kandidatPemecatan)) setKandidatPemecatan(data.kandidatPemecatan);
        if (Array.isArray(data.skPemecatan)) setSKPemecatan(data.skPemecatan);
        if (Array.isArray(data.pegawaiLalu)) setPegawaiLalu(data.pegawaiLalu);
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

  const hapusPegawai = (nip: string, alasan = 'Keputusan rapat petinggi') => {
    const target = pegawai.find(p => p.nip === nip);
    setPegawai(prev => prev.filter(p => p.nip !== nip));
    if (target) {
      setPegawaiLalu(prev => [
        ...prev,
        {
          nip: target.nip,
          nik: target.nik,
          nama: target.nama,
          tanggal_masuk: target.tanggal_masuk,
          jabatan_terakhir: target.jabatan,
          alasan_pemecatan: alasan,
          tanggal_pemecatan: new Date().toISOString().slice(0, 10),
        },
      ]);
    }
    void syncApi(`/api/pemecatan/proses/${encodeURIComponent(nip)}`, {
      method: 'POST',
      body: JSON.stringify({ alasan }),
    });
  };

  const updateTawaranKenaikan = (nextData: TawaranKenaikanJabatan[]) => {
    const prevMap = new Map(tawaranKenaikan.map(t => [t.nip, t]));
    setTawaranKenaikan(nextData);
    for (const item of nextData) {
      const prev = prevMap.get(item.nip);
      if (
        !prev ||
        prev.status_persetujuan !== item.status_persetujuan ||
        prev.alasan_persetujuan !== item.alasan_persetujuan ||
        prev.validasi !== item.validasi ||
        prev.catatan_validasi !== item.catatan_validasi
      ) {
        if (item.validasi === 'Valid') {
          setPegawai(curr =>
            curr.map(p => (p.nip === item.nip ? { ...p, jabatan: item.jabatan_tawaran } : p))
          );
        }
        void syncApi(`/api/kenaikan-jabatan/${encodeURIComponent(item.nip)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            status_persetujuan: item.status_persetujuan,
            alasan_persetujuan: item.alasan_persetujuan ?? null,
            validasi: item.validasi,
            catatan_validasi: item.catatan_validasi ?? null,
          }),
        });
      }
    }
  };

  const updateKandidatPemecatan = (nextData: KandidatPemecatan[]) => {
    const prevMap = new Map(kandidatPemecatan.map(k => [k.nip, k.keputusan_atasan]));
    setKandidatPemecatan(nextData);
    for (const item of nextData) {
      if (prevMap.get(item.nip) !== item.keputusan_atasan) {
        void syncApi(`/api/pemecatan/kandidat/${encodeURIComponent(item.nip)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            keputusan_atasan: item.keputusan_atasan,
            catatan: item.catatan,
          }),
        });
      }
    }
  };

  const tambahSKPemecatan = (sk: SKPemecatan) => {
    setSKPemecatan(prev => [...prev, sk]);
    void syncApi('/api/pemecatan/early-notice', {
      method: 'POST',
      body: JSON.stringify(sk),
    });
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
    tawaranKenaikan, kandidatPemecatan, skPemecatan, pegawaiLalu,
    tambahCalonPegawai, updateVerifikasi,
    tambahHasilUjian, updateHasilUjian,
    tambahSesiWawancara, updateHasilWawancara,
    tambahDokumenTambahan, updateSKPegawai,
    tambahPegawai, hapusPegawai,
    updateTawaranKenaikan, updateKandidatPemecatan, tambahSKPemecatan,
    getNamaCalon, getNamaPegawai, getJabatanPegawai, getCalonByNik,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
