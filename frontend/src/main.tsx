import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './assets/index.css';
import 'primeicons/primeicons.css';
import App from './App.tsx';
import '@fontsource-variable/inter/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);