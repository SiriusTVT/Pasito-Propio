import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './estilo.css';

export function montar(pagina) {
  const root = createRoot(document.getElementById('root'));
  flushSync(() => root.render(pagina));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}