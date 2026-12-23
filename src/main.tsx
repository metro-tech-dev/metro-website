/**
 * File: src/main.tsx
 * Purpose: Bootstraps the React application and loads global styles.
 * Used by: entry point.
 * Notes: Mounts App into the root HTML element.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/global.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
