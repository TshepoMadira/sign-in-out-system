import { useState } from 'react';
import { getWorkers, saveWorkers, getRecords, getPolicy, savePolicy } from '../lib/storage';
import { calcPay } from '../lib/payroll';

export default function Admin() {
  const [workers, setWorkers] = useState(getWorkers());
  const [policy, setPolicy] = useState(getPolicy());
  const [form, setForm] = useState({ name: '', pin: '', salary: '' });
  const records = getRecords();
  const activeWorkers = workers.filter(w => w.active !== false);
const formerWorkers = workers.filter(w => w.active === false);

 const [error, setError] = useState('');

const addWorker = () => {
  if (!form.name || !form.pin || !form.salary) {
    setError('Please fill in name, PIN, and salary.');
    return;
  }
  if (form.pin.length !== 4 || isNaN(form.pin)) {
    setError('PIN must be exactly 4 digits.');
    return;
  }
  if (workers.some(w => w.pin === form.pin)) {
    setError('That PIN is already used by another worker.');
    return;
  }
 const updated = [...workers, { ...form, salary: Number(form.salary), active: true }];
  setWorkers(updated);
  saveWorkers(updated);
  setForm({ name: '', pin: '', salary: '' });
  setError('');
};

const deactivateWorker = (pin) => {
  if (!window.confirm('Mark this worker as inactive? They won\'t be able to clock in, but their pay history stays available.')) return;
  const updated = workers.map(w => w.pin === pin ? { ...w, active: false } : w);
  setWorkers(updated);
  saveWorkers(updated);
};

const reactivateWorker = (pin) => {
  const updated = workers.map(w => w.pin === pin ? { ...w, active: true } : w);
  setWorkers(updated);
  saveWorkers(updated);
};

  return (
    <div className="admin-wrap">
      <h1 className="admin-title">Farm Admin</h1>

      <div className="card">
        <h3>Pay Policy</h3>
        <div className="field-row">
          <div className="field">Start time
            <input value={policy.startTime} onChange={e => updatePolicy('startTime', e.target.value)} />
          </div>
          <div className="field">Hours / day
            <input type="number" value={policy.hoursPerDay} onChange={e => updatePolicy('hoursPerDay', Number(e.target.value))} />
          </div>
          <div className="field">Work days / month
            <input type="number" value={policy.workDays} onChange={e => updatePolicy('workDays', Number(e.target.value))} />
          </div>
        </div>
      </div>

      <div className="card">
  <h3>Add Worker</h3>
  <div className="field-row">
    <div className="field">Name
      <input placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
    </div>
    <div className="field">PIN
      <input placeholder="4 digits" value={form.pin} onChange={e => setForm({ ...form, pin: e.target.value })} />
    </div>
    <div className="field">Monthly Salary (R)
      <input placeholder="1500" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
    </div>
    <button className="btn-primary" onClick={addWorker}>Add Worker</button>
  </div>
  {error && <p style={{ color: '#A63D2F', fontSize: 14, marginTop: 8 }}>{error}</p>}
</div>

      <div className="card">
  <h3>Payroll Report — Active Workers</h3>
  <table className="report-table">
    <thead><tr><th>Name</th><th>Days Worked</th><th>Late Days</th><th>Pay Due</th><th></th></tr></thead>
    <tbody>
      {activeWorkers.map(w => {
        const p = calcPay(w, records, policy);
        return (
          <tr key={w.pin}>
            <td>{w.name}</td>
            <td>{p.daysWorked}</td>
            <td>{p.lateDays}</td>
            <td className="pay-due">R{p.totalPay}</td>
            <td>
              <button
                onClick={() => deactivateWorker(w.pin)}
                style={{ background: 'none', border: '1px solid #A63D2F', color: '#A63D2F', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}
              >Mark Inactive</button>
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
</div>
{formerWorkers.length > 0 && (
  <div className="card">
    <h3>Former Workers</h3>
    <table className="report-table">
      <thead><tr><th>Name</th><th>Days Worked</th><th>Final Pay</th><th></th></tr></thead>
      <tbody>
        {formerWorkers.map(w => {
          const p = calcPay(w, records, policy);
          return (
            <tr key={w.pin}>
              <td>{w.name}</td>
              <td>{p.daysWorked}</td>
              <td className="pay-due">R{p.totalPay}</td>
              <td>
                <button
                  onClick={() => reactivateWorker(w.pin)}
                  style={{ background: 'none', border: '1px solid #2F5233', color: '#2F5233', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}
                >Reactivate</button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
)}
    </div>
  );
}