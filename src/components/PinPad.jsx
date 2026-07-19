import { useState } from 'react';

export default function PinPad({ onSubmit }) {
  const [pin, setPin] = useState('');
  const press = (d) => setPin(p => (p + d).slice(0, 4));
  const clear = () => setPin('');
  const go = () => { onSubmit(pin); clear(); };

  return (
    <div>
      <div className="pin-display">{pin.padEnd(4, '•')}</div>
      <div className="pin-grid">
        {['1','2','3','4','5','6','7','8','9','','0','C'].map((d, i) => (
          <button
            key={i}
            className={`pin-key ${d === '' ? 'empty' : ''}`}
            onClick={() => d === 'C' ? clear() : d && press(d)}
          >{d === 'C' ? '⌫' : d}</button>
        ))}
      </div>
      <button className="pin-go" onClick={go} disabled={pin.length !== 4}>Clock In / Out</button>
    </div>
  );
}