import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { installRussianLocale } from './locales/ru';

installRussianLocale();

const el = document.getElementById('root');
if (!el) throw new Error('#root element missing from index.html');

createRoot(el).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
