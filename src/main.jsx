import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App';
import './styles/global.css';

// Synchronous render so the markup exists before the site script runs.
// No StrictMode: the site script owns these DOM nodes after the first render.
flushSync(() => createRoot(document.getElementById('root')).render(<App />));
