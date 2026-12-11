import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'tingle.js/dist/tingle.min.css';
import App from './App';
import './styles/main.scss';

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
