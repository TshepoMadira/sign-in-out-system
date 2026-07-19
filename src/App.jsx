import { useState } from 'react';
import Kiosk from './pages/Kiosk';
import Admin from './pages/Admin';
import './App.css';

export default function App() {
  const [tab, setTab] = useState('kiosk');

  return (
    <div>
      <nav style={{ padding: 10, background: '#eee' }}>
        <button onClick={() => setTab('kiosk')}>Kiosk</button>
        <button onClick={() => setTab('admin')}>Admin</button>
      </nav>
      {tab === 'kiosk' ? <Kiosk /> : <Admin />}
      <footer className="app-footer">Build & Imagined by Tshepo I Madira</footer>
    </div>
  );
}