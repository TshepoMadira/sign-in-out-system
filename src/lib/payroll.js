export function calcPay(worker, records, policy) {
  const workerRecords = records.filter(r => r.pin === worker.pin && r.clockOut);
  const dailyRate = worker.salary / policy.workDays;
  const hourlyRate = dailyRate / policy.hoursPerDay;
  const [ph, pm] = policy.startTime.split(':').map(Number);
  const policyMinutes = ph * 60 + pm;

  let totalPay = 0;
  let lateDays = 0;

  const details = workerRecords.map(r => {
    const [ch, cm] = r.clockIn.split(':').map(Number);
    const lateMinutes = Math.max(0, (ch * 60 + cm) - policyMinutes);
    const deduction = (lateMinutes / 60) * hourlyRate;
    const dayPay = Math.max(0, dailyRate - deduction);
    if (lateMinutes > 0) lateDays++;
    totalPay += dayPay;
    return { date: r.date, clockIn: r.clockIn, lateMinutes, dayPay: dayPay.toFixed(2) };
  });

  return { daysWorked: workerRecords.length, lateDays, totalPay: totalPay.toFixed(2), details };
}