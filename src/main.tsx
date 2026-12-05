import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initPixel } from './services/metaPixel';
import './index.css';

initPixel(); // só injeta se houver pixelId + consentimento já concedido

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
