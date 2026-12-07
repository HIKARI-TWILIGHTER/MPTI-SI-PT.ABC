import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const rootEl = document.getElementById('root');

if (rootEl) {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  } catch (err) {
    rootEl.innerHTML = `
      <div style="padding:40px;text-align:center;font-family:sans-serif">
        <h2>Aplikasi Gagal Dimuat</h2>
        <p>Silakan refresh halaman.</p>
        <pre style="background:#f1f5f9;padding:16px;border-radius:8px;text-align:left;max-width:600px;margin:16px auto;overflow:auto">${err instanceof Error ? err.message : 'Unknown error'}</pre>
        <button onclick="location.reload()" style="padding:8px 24px;background:#1e40af;color:white;border:none;border-radius:6px;cursor:pointer">Refresh</button>
      </div>
    `;
  }
} else {
  document.body.innerHTML = '<p style="padding:40px;text-align:center">Root element not found.</p>';
}
