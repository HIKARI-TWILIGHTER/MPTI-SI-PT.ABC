import { useState, useEffect, useRef, useMemo } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

const TOTAL_SOAL = 40;
const WAKTU_MENIT = 45;

interface SoalItem {
  nomor: number;
  kategori: string;
  pertanyaan: string;
  pilihan: Record<'A' | 'B' | 'C' | 'D', string>;
}

const BANK_SOAL: SoalItem[] = Array.from({ length: TOTAL_SOAL }, (_, i) => {
  const nomor = i + 1;
  const mod = i % 4;
  if (mod === 0) {
    const start = 2 + i;
    const step = 3 + (i % 5);
    return {
      nomor,
      kategori: 'Deret Angka',
      pertanyaan: `Lanjutkan pola deret angka berikut: ${start}, ${start + step}, ${start + step * 2}, ${start + step * 3}, ...`,
      pilihan: {
        A: `${start + step * 4}`,
        B: `${start + step * 4 + 1}`,
        C: `${start + step * 4 - 1}`,
        D: `${start + step * 5}`,
      },
    };
  }
  if (mod === 1) {
    const pasangan = [
      ['EFEKTIF', 'Tepat guna', 'Lambat', 'Mahal', 'Sulit'],
      ['AKURAT', 'Tepat dan teliti', 'Ragu-ragu', 'Kasar', 'Sementara'],
      ['EFISIEN', 'Hemat sumber daya', 'Boros', 'Rumit', 'Tertunda'],
      ['KOLABORASI', 'Kerja sama', 'Persaingan', 'Penolakan', 'Pemisahan'],
      ['INTEGRITAS', 'Kejujuran dan konsistensi', 'Keraguan', 'Keuntungan', 'Kelalaian'],
    ][Math.floor(i / 4) % 5];
    return {
      nomor,
      kategori: 'Sinonim Verbal',
      pertanyaan: `Pilih sinonim yang paling tepat untuk kata "${pasangan[0]}" pada soal nomor ${nomor}:`,
      pilihan: {
        A: pasangan[1],
        B: pasangan[2],
        C: pasangan[3],
        D: pasangan[4],
      },
    };
  }
  if (mod === 2) {
    const harga = (i + 5) * 10000;
    const persen = 10 + (i % 3) * 5;
    const akhir = harga - (harga * persen) / 100;
    return {
      nomor,
      kategori: 'Aritmatika Keuangan',
      pertanyaan: `Sebuah barang operasional kantor berharga Rp ${harga.toLocaleString('id-ID')} mendapat diskon ${persen}%. Berapa harga yang harus dibayar?`,
      pilihan: {
        A: `Rp ${akhir.toLocaleString('id-ID')}`,
        B: `Rp ${(akhir + 5000).toLocaleString('id-ID')}`,
        C: `Rp ${(akhir - 5000).toLocaleString('id-ID')}`,
        D: `Rp ${harga.toLocaleString('id-ID')}`,
      },
    };
  }
  return {
    nomor,
    kategori: 'Penalaran Logis',
    pertanyaan: `Semua staf divisi operasional wajib mengikuti pelatihan K3. Budi adalah staf divisi operasional (kasus #${nomor}). Kesimpulan yang paling tepat adalah:`,
    pilihan: {
      A: 'Budi wajib mengikuti pelatihan K3',
      B: 'Budi tidak perlu mengikuti pelatihan K3',
      C: 'Sebagian staf operasional tidak ikut pelatihan',
      D: 'Pelatihan K3 hanya untuk manajer divisi',
    },
  };
});

export default function UjianPsikotesPage() {
  const { calonPegawai, hasilUjian, tambahHasilUjian } = useData();
  const [stage, setStage] = useState<'start' | 'exam' | 'submitted'>('start');
  const [selectedNik, setSelectedNik] = useState(calonPegawai[0]?.nik ?? '');
  const [kodeUjian, setKodeUjian] = useState('PSIKO-2026');
  const [currentSoal, setCurrentSoal] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [timeLeft, setTimeLeft] = useState(WAKTU_MENIT * 60);
  const [skorTerhitung, setSkorTerhitung] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nikAktif = selectedNik || calonPegawai[0]?.nik || '1371010101010001';
  const calonIdx = calonPegawai.findIndex(c => c.nik === nikAktif);
  const calonAktif = calonIdx >= 0 ? calonPegawai[calonIdx] : undefined;
  const nomorPesertaAktif = 'P-' + String((calonIdx >= 0 ? calonIdx : 0) + 1).padStart(4, '0');

  useEffect(() => {
    if (stage !== 'exam') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setStage('submitted');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [stage]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
  };

  const handleStartExam = () => {
    setAnswers({});
    setFlagged({});
    setSearchQuery('');
    setCurrentSoal(1);
    setTimeLeft(WAKTU_MENIT * 60);
    setSkorTerhitung(null);
    setStage('exam');
  };

  const handleFinish = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const answered = Object.keys(answers).length;
    const nilai = Math.min(100, Math.round((answered / TOTAL_SOAL) * 100));
    const nomorPeserta = 'P-' + String(hasilUjian.length + 1).padStart(4, '0');
    tambahHasilUjian({
      nomor_peserta: nomorPeserta,
      nik: nikAktif,
      nilai,
      status_seleksi: nilai >= 70 ? 'Lulus' : 'Tidak Lulus',
    });
    setSkorTerhitung(nilai);
    setStage('submitted');
  };

  const filteredSoal = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BANK_SOAL;
    return BANK_SOAL.filter(s =>
      String(s.nomor).includes(q) ||
      s.kategori.toLowerCase().includes(q) ||
      s.pertanyaan.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleJumpFromSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const num = Number(searchQuery.trim());
    if (Number.isInteger(num) && num >= 1 && num <= TOTAL_SOAL) {
      setCurrentSoal(num);
      return;
    }
    if (filteredSoal.length > 0) {
      setCurrentSoal(filteredSoal[0].nomor);
    }
  };

  const soalAktif = BANK_SOAL[currentSoal - 1] ?? BANK_SOAL[0];
  const answeredCount = Object.keys(answers).length;

  // === STAGE 1: START MENU ===
  if (stage === 'start') {
    return (
      <div>
        <PageHeader title="Ujian Psikotes Online" breadcrumb={['Lowongan Kerja', 'Ujian Psikotes']} />
        <div className="card" style={{ maxWidth: 680 }}>
          <div className="card-header">
            <h3>Start Menu Ujian Psikotes | PT. ABC Cabang Padang</h3>
            <span className="badge badge-info">Siap Dimulai</span>
          </div>

          <div className="stats-grid" style={{ marginBottom: 20 }}>
            <div className="stat-card" style={{ padding: 14 }}>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>{TOTAL_SOAL}</div>
              <div className="stat-label">Jumlah Soal</div>
            </div>
            <div className="stat-card" style={{ padding: 14 }}>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>{WAKTU_MENIT} Menit</div>
              <div className="stat-label">Durasi Pengerjaan</div>
            </div>
            <div className="stat-card" style={{ padding: 14 }}>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>70</div>
              <div className="stat-label">Batas Nilai Lulus</div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="required">Pilih Peserta Ujian</label>
              <select className="form-control" value={nikAktif} onChange={e => setSelectedNik(e.target.value)}>
                {calonPegawai.map((c, idx) => (
                  <option key={c.nik} value={c.nik}>
                    {'P-' + String(idx + 1).padStart(4, '0')} - {c.nama_lengkap} ({c.posisi_pilihan})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="required">Token / Password Ujian</label>
              <input
                className="form-control"
                value={kodeUjian}
                onChange={e => setKodeUjian(e.target.value)}
                placeholder="Masukkan token ujian"
              />
              <span className="form-hint">Token demo default: PSIKO-2026</span>
            </div>
          </div>

          <div className="card" style={{ background: '#f8fafc', marginBottom: 16 }}>
            <h4 style={{ marginBottom: 8 }}>Petunjuk Pengerjaan</h4>
            <ul style={{ paddingLeft: 20, fontSize: '0.875rem', color: '#475569' }}>
              <li>Waktu ujian ({WAKTU_MENIT} menit) baru berjalan setelah tombol <strong>Mulai Ujian</strong> diklik.</li>
              <li>Seluruh soal nomor <strong>1 sampai {TOTAL_SOAL}</strong> dapat diakses bebas melalui panel nomor individual maupun kotak pencarian soal.</li>
              <li>Anda dapat menandai soal dengan status <em>Ragu-ragu</em> sebelum menekan <strong>Selesai dan Kirim</strong>.</li>
            </ul>
          </div>

          <div className="btn-group" style={{ justifyContent: 'flex-end' }}>
            <button
              className="btn btn-primary"
              disabled={!kodeUjian.trim()}
              onClick={handleStartExam}
            >
              Mulai Ujian Sekarang
            </button>
          </div>
        </div>
      </div>
    );
  }

  // === STAGE 3: SUBMITTED ===
  if (stage === 'submitted') {
    return (
      <div>
        <PageHeader title="Ujian Psikotes Online" breadcrumb={['Lowongan Kerja', 'Ujian Psikotes']} />
        <div className="card" style={{ maxWidth: 600 }}>
          <div className="alert alert-success">
            Ujian selesai untuk peserta <strong>{nomorPesertaAktif} - {calonAktif?.nama_lengkap ?? 'Ucok'}</strong>!
            Anda menjawab <strong>{answeredCount}</strong> dari <strong>{TOTAL_SOAL}</strong> soal.
            {skorTerhitung !== null && <> Skor sementara: <strong>{skorTerhitung}</strong> (telah dikirim ke HRD).</>}
          </div>
          <div className="btn-group">
            <button className="btn btn-outline" onClick={() => setStage('start')}>
              Kembali ke Start Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  // === STAGE 2: EXAM ===
  return (
    <div>
      <PageHeader title="Ujian Psikotes Online" breadcrumb={['Lowongan Kerja', 'Ujian Psikotes']} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, alignItems: 'start' }}>
        {/* Kolom Kiri: Soal Aktif */}
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <div className="card-header">
            <div>
              <h3>Ujian Psikotes Online | PT. ABC</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Peserta: {nomorPesertaAktif} - {calonAktif?.nama_lengkap ?? 'Ucok'}
              </p>
            </div>
            <span className="badge badge-warning" style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
              Sisa waktu {formatTime(timeLeft)}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h4>Soal {soalAktif.nomor} dari {TOTAL_SOAL}</h4>
            <span className="badge badge-info">{soalAktif.kategori}</span>
          </div>

          <p style={{ marginBottom: 16, padding: 16, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            {soalAktif.pertanyaan}
          </p>

          <div style={{ marginBottom: 20 }}>
            {(['A', 'B', 'C', 'D'] as const).map(opt => (
              <label
                key={opt}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  cursor: 'pointer',
                  background: answers[soalAktif.nomor] === opt ? '#dbeafe' : '#ffffff',
                  border: answers[soalAktif.nomor] === opt ? '1px solid #3b82f6' : '1px solid #e2e8f0',
                  borderRadius: 6,
                  marginBottom: 8,
                }}
              >
                <input
                  type="radio"
                  name={'soal-' + soalAktif.nomor}
                  checked={answers[soalAktif.nomor] === opt}
                  onChange={() => setAnswers(prev => ({ ...prev, [soalAktif.nomor]: opt }))}
                />
                <span><strong>{opt}.</strong> {soalAktif.pilihan[opt]}</span>
              </label>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div className="flex gap-2">
              <button
                className="btn btn-outline"
                disabled={currentSoal === 1}
                onClick={() => setCurrentSoal(prev => Math.max(1, prev - 1))}
              >
                Sebelumnya
              </button>
              <button
                className="btn btn-outline"
                disabled={currentSoal === TOTAL_SOAL}
                onClick={() => setCurrentSoal(prev => Math.min(TOTAL_SOAL, prev + 1))}
              >
                Selanjutnya
              </button>
            </div>
            <button
              type="button"
              className={flagged[soalAktif.nomor] ? 'btn btn-warning' : 'btn btn-outline'}
              onClick={() => setFlagged(prev => ({ ...prev, [soalAktif.nomor]: !prev[soalAktif.nomor] }))}
            >
              {flagged[soalAktif.nomor] ? 'Ditandai Ragu' : 'Tandai Ragu-ragu'}
            </button>
          </div>

          <div className="btn-group" style={{ justifyContent: 'space-between', marginTop: 24, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
            <button className="btn btn-outline" onClick={() => setStage('start')}>
              Kembali ke Start Menu
            </button>
            <button className="btn btn-primary" onClick={handleFinish}>
              Selesai dan Kirim ({answeredCount}/{TOTAL_SOAL})
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Search Soal + Semua Pilihan Individual 1..40 */}
        <div className="card">
          <div className="card-header">
            <h3>Navigasi & Pencarian Soal</h3>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              Terjawab {answeredCount}/{TOTAL_SOAL}
            </span>
          </div>

          <form onSubmit={handleJumpFromSearch} style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
              Cari Nomor atau Kata Kunci Soal
            </label>
            <div className="flex gap-2">
              <input
                className="form-control"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Ketik 11-40, deret, sinonim..."
              />
              <button type="submit" className="btn btn-primary btn-sm">Lompat</button>
              {searchQuery && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setSearchQuery('')}
                >
                  Reset
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="form-hint">
                Menampilkan {filteredSoal.length} dari {TOTAL_SOAL} soal
              </p>
            )}
          </form>

          {filteredSoal.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 12px' }}>
              <p>Soal yang cocok dengan "{searchQuery}" tidak ditemukan.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 6 }}>
              {filteredSoal.map(s => {
                const isActive = s.nomor === currentSoal;
                const isAnswered = Boolean(answers[s.nomor]);
                const isFlagged = Boolean(flagged[s.nomor]);
                let bg = '#e2e8f0';
                let color = '#1e293b';
                if (isActive) {
                  bg = '#1e40af';
                  color = '#ffffff';
                } else if (isFlagged) {
                  bg = '#f59e0b';
                  color = '#ffffff';
                } else if (isAnswered) {
                  bg = '#10b981';
                  color = '#ffffff';
                }

                return (
                  <button
                    key={s.nomor}
                    type="button"
                    title={`Soal ${s.nomor}: ${s.kategori}`}
                    className="btn btn-sm"
                    style={{
                      background: bg,
                      color,
                      justifyContent: 'center',
                      padding: '8px 4px',
                      fontWeight: isActive ? 700 : 500,
                    }}
                    onClick={() => setCurrentSoal(s.nomor)}
                  >
                    {s.nomor}
                  </button>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16, fontSize: '0.75rem', color: '#475569' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: '#1e40af', display: 'inline-block' }} /> Aktif
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: '#10b981', display: 'inline-block' }} /> Terjawab
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: '#f59e0b', display: 'inline-block' }} /> Ragu
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: '#e2e8f0', display: 'inline-block' }} /> Kosong
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
