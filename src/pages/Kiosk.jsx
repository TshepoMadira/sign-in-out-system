import { useState } from 'react';
import PinPad from '../components/PinPad';
import { getWorkers, getRecords, saveRecords } from '../lib/storage';


export default function Kiosk() {
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handlePin = (pin) => {
    const worker = getWorkers().find(w => w.pin === pin && w.active !== false);
    if (!worker) { setIsError(true); return setMessage('PIN not recognized'); }

    const records = getRecords();
    const today = new Date().toISOString().slice(0, 10);
    const time = new Date().toTimeString().slice(0, 5);
    const open = records.find(r => r.pin === pin && r.date === today && !r.clockOut);

    setIsError(false);
    if (open) {
      open.clockOut = time;
      saveRecords(records);
      setMessage(`${worker.name}, clocked OUT at ${time}`);
    } else {
      records.push({ pin, name: worker.name, date: today, clockIn: time, clockOut: null });
      saveRecords(records);
      setMessage(`${worker.name}, clocked IN at ${time}`);
    }
  };

  return (
    <div className="kiosk-wrap">
      <div className="kiosk-mark">🌾</div>
      <h1 className="kiosk-title">Sign IN/OUT System</h1>
      <p className="kiosk-sub">Attendance Station</p>
      <div className="kiosk-card">
        <PinPad onSubmit={handlePin} />
      </div>
      {message && <p className={`kiosk-message ${isError ? 'error' : ''}`}>{message}</p>}
    </div>
  );
}