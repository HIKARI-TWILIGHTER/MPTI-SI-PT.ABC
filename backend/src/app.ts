import 'dotenv/config';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import { db, initDatabase } from './db/index.ts';
import {
  calonPegawai,
  verifikasiCalon,
  hasilUjian,
  sesiWawancara,
  hasilWawancara,
  dokumenTambahan,
  skPegawaiBaru,
  pegawai,
  tawaranKenaikanJabatan,
  kandidatPemecatan,
  skPemecatan,
  pegawaiLalu,
} from './db/schema.ts';
import { seedIfEmpty } from './db/seed.ts';
import lowonganRouter from './routes/lowongan.ts';
import pegawaiRouter from './routes/pegawai.ts';
import kenaikanRouter from './routes/kenaikanJabatan.ts';
import pemecatanRouter from './routes/pemecatan.ts';

const app: Express = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.send('Sistem Informasi Personalia PT. ABC API');
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'personalia-backend' });
});

// Bootstrap endpoint untuk menghidrasi seluruh state frontend sekaligus
app.get('/api/bootstrap', async (_req: Request, res: Response) => {
  const [
    calonPegawaiRows,
    verifikasiRows,
    hasilUjianRows,
    sesiWawancaraRows,
    hasilWawancaraRows,
    dokumenTambahanRows,
    skPegawaiRows,
    pegawaiRows,
    tawaranKenaikanRows,
    kandidatPemecatanRows,
    skPemecatanRows,
    pegawaiLaluRows,
  ] = await Promise.all([
    db.select().from(calonPegawai),
    db.select().from(verifikasiCalon),
    db.select().from(hasilUjian),
    db.select().from(sesiWawancara),
    db.select().from(hasilWawancara),
    db.select().from(dokumenTambahan),
    db.select().from(skPegawaiBaru),
    db.select().from(pegawai),
    db.select().from(tawaranKenaikanJabatan),
    db.select().from(kandidatPemecatan),
    db.select().from(skPemecatan),
    db.select().from(pegawaiLalu),
  ]);

  res.json({
    calonPegawai: calonPegawaiRows,
    verifikasi: verifikasiRows,
    hasilUjian: hasilUjianRows,
    sesiWawancara: sesiWawancaraRows,
    hasilWawancara: hasilWawancaraRows,
    dokumenTambahan: dokumenTambahanRows,
    skPegawai: skPegawaiRows,
    pegawai: pegawaiRows,
    tawaranKenaikan: tawaranKenaikanRows,
    kandidatPemecatan: kandidatPemecatanRows,
    skPemecatan: skPemecatanRows,
    pegawaiLalu: pegawaiLaluRows,
  });
});

app.use('/api/lowongan', lowonganRouter);
app.use('/api/pegawai', pegawaiRouter);
app.use('/api/kenaikan-jabatan', kenaikanRouter);
app.use('/api/pemecatan', pemecatanRouter);

// Fail-safe global error handler agar server tidak crash pada error request
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled API error:', err);
  res.status(500).json({ error: 'Terjadi kesalahan internal pada server' });
});

async function start() {
  try {
    await initDatabase();
    await seedIfEmpty();
    app.listen(port, () => {
      console.log(`Sistem Informasi PT. ABC listening on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to start backend server:', err);
    process.exit(1);
  }
}

start();
