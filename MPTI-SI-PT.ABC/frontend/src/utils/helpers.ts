export function formatRupiah(amount: number): string {
  try {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  } catch { return 'Rp ' + amount.toLocaleString(); }
}

export function formatTanggal(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch { return dateStr; }
}

export function formatTanggalPanjang(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return dateStr; }
}

export function generateNomorSK(prefix: string, index: number, bulan: number, tahun: number): string {
  return prefix + '/' + String(index).padStart(3, '0') + '/HRD/' + String(bulan).padStart(2, '0') + '/' + tahun;
}

export function generateNomorPeserta(index: number): string {
  return 'P-' + String(index).padStart(4, '0');
}
