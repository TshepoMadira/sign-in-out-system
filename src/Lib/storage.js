const WORKERS_KEY = 'ga_workers';
const RECORDS_KEY = 'ga_records';
const POLICY_KEY = 'ga_policy';

export const getWorkers = () => JSON.parse(localStorage.getItem(WORKERS_KEY) || '[]');
export const saveWorkers = (w) => localStorage.setItem(WORKERS_KEY, JSON.stringify(w));

export const getRecords = () => JSON.parse(localStorage.getItem(RECORDS_KEY) || '[]');
export const saveRecords = (r) => localStorage.setItem(RECORDS_KEY, JSON.stringify(r));

export const getPolicy = () => JSON.parse(localStorage.getItem(POLICY_KEY) || '{"startTime":"07:00","hoursPerDay":8,"workDays":22}');
export const savePolicy = (p) => localStorage.setItem(POLICY_KEY, JSON.stringify(p));