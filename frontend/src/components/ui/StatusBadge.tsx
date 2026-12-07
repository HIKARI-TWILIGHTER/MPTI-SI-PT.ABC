interface Props { status: string; }

export default function StatusBadge({ status }: Props) {
  let className = 'badge badge-info';
  const s = (status ?? '').toLowerCase();
  if (s.includes('lulus') || s.includes('valid') || s.includes('setuju') || s.includes('aktif') || s.includes('aman')) {
    className = 'badge badge-success';
  } else if (s.includes('tidak') || s.includes('dipecat') || s.includes('nonaktif') || s.includes('tolak')) {
    className = 'badge badge-danger';
  } else if (s.includes('menunggu') || s.includes('peringatan') || s.includes('proses')) {
    className = 'badge badge-warning';
  }
  return <span className={className}>{status ?? '-'}</span>;
}
