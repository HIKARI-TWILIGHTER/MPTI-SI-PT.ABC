import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card" style={{ margin: '40px auto', maxWidth: 600, textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>Terjadi Error</div>
          <h3>Terjadi Kesalahan</h3>
          <p style={{ color: '#64748b', margin: '12px 0' }}>
            Halaman ini mengalami error, tetapi aplikasi masih berjalan.
          </p>
          <pre style={{ background: '#f1f5f9', padding: 12, borderRadius: 6, fontSize: '0.75rem', textAlign: 'left', overflow: 'auto' }}>
            {this.state.error?.message ?? 'Unknown error'}
          </pre>
          <button className="btn btn-primary" style={{ marginTop: 16 }}
            onClick={() => this.setState({ hasError: false, error: null })}>
            Coba Lagi
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
