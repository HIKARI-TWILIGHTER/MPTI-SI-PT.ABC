import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function ValidasiSKKenaikanPage() {
  const { tawaranKenaikan, updateTawaranKenaikan, getNamaPegawai } = useData();
  const [catatan, setCatatan] = useState('');
  const [selectedNip, setSelectedNip] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; error: boolean }>();

  const kandidatValidasi = tawaranKenaikan.filter(t => t.status_persetujuan === 'Setuju');

    const sk = kandidatValidasi.find(t => t.nip === selectedNip);

  const handleValidasi = async (validasi: 'Valid' | 'Tidak Valid') => {
    if (!sk || saving || sk.validasi === 'Valid') return;
    setSaving(true);
    setMessage(undefined);
    const ok = await updateTawaranKenaikan(sk.nip, { validasi, catatan_validasi: catatan.trim() || null });
    setSaving(false);
    setMessage({ error: !ok, text: !ok ? 'Validasi tidak tersimpan. Coba lagi.' :
      validasi === 'Valid' ? 'SK berhasil divalidasi dan diterbitkan.' : 'SK ditandai Tidak Valid.' });
  };

  return (
    <div>
            <PageHeader title="Validasi SK Kenaikan Golongan" breadcrumb={['Kenaikan Golongan', 'Validasi SK']} />
      {message && <div role="status" className={`alert ${message.error ? 'alert-danger' : 'alert-success'}`}>{message.text}</div>}
      <div className="card">
        <div className="card-header"><h3>PT. ABC | Petinggi Perusahaan</h3></div>
                {!kandidatValidasi.length && <p>Belum ada tawaran kenaikan golongan yang disetujui pegawai.</p>}
        <div className="table-wrapper"><table>
          <thead><tr><th>No</th><th>ID Karyawan</th><th>Nama</th><th>Golongan Lama</th><th>Golongan Baru</th><th>Surat Keputusan</th><th>Validasi</th></tr></thead>
          <tbody>
            {kandidatValidasi.map((d, i) => (
              <tr key={d.nip}>
                <td>{String(i + 1).padStart(2, '0')}</td>
                <td>{d.nip}</td>
                <td>{getNamaPegawai(d.nip)}</td>
                                <td>{d.golongan_sekarang}</td>
                <td>{d.golongan_tawaran}</td>
                <td><button type="button" className="btn btn-sm btn-outline" disabled={saving}
                  aria-expanded={selectedNip === d.nip} aria-controls="detail-sk-kenaikan"
                  onClick={() => { setSelectedNip(d.nip); setCatatan(d.catatan_validasi ?? ''); setMessage(undefined); }}>
                  Lihat SK
                </button></td>
                <td>{d.validasi}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
                <div id="detail-sk-kenaikan">
          {sk && <section className="card" style={{ marginTop: 20 }} aria-labelledby="judul-sk-kenaikan">
            <article className="sk-kenaikan-cetak">
              <p>PT. ABC</p>
              <h3 id="judul-sk-kenaikan">{sk.validasi !== 'Valid' && 'Draf '}Surat Keputusan Kenaikan Golongan</h3>
              <p>Nomor: SK/KG/{sk.nip}/{sk.tanggal_efektif.slice(0, 4)}</p>
              <table><tbody>
                <tr><th scope="row">Nama Pegawai</th><td>{getNamaPegawai(sk.nip)}</td></tr>
                <tr><th scope="row">NIP</th><td>{sk.nip}</td></tr>
                <tr><th scope="row">Golongan Lama</th><td>{sk.golongan_sekarang}</td></tr>
                <tr><th scope="row">Golongan Baru</th><td>{sk.golongan_tawaran}</td></tr>
                <tr><th scope="row">Gaji Pokok Baru</th><td>{sk.gaji_pokok_baru == null ? '—' : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(sk.gaji_pokok_baru)}</td></tr>
                <tr><th scope="row">Tanggal Efektif</th><td>{sk.tanggal_efektif}</td></tr>
                <tr><th scope="row">Status Validasi</th><td>{sk.validasi}</td></tr>
              </tbody></table>
            </article>
            <div className="form-group mt-4">
              <label htmlFor="catatan-sk-kenaikan">Catatan Validasi</label>
              <textarea id="catatan-sk-kenaikan" className="form-control" rows={3} value={catatan}
                disabled={saving || sk.validasi === 'Valid'} onChange={e => setCatatan(e.target.value)} />
            </div>
            <div className="btn-group">
              <button type="button" className="btn btn-outline" disabled={saving} onClick={() => setSelectedNip(undefined)}>Tutup</button>
              <button type="button" className="btn btn-outline" onClick={() => window.print()}>Cetak SK</button>
              {sk.validasi !== 'Valid' && <>
                <button type="button" className="btn btn-outline" disabled={saving} onClick={() => void handleValidasi('Tidak Valid')}>Tandai Tidak Valid</button>
                <button type="button" className="btn btn-success" disabled={saving} onClick={() => void handleValidasi('Valid')}>Validasi dan Terbitkan SK</button>
              </>}
            </div>
          </section>}
        </div>
      </div>
    </div>
  );
}
