// src/utils/calculations.js

/**
 * Calcola i KM totali tra partenza e arrivo
 */
export const calculateTotalKm = (departureKm, arrivalKm) => {
  const dep = parseFloat(departureKm) || 0;
  const arr = parseFloat(arrivalKm) || 0;
  
  if (arr <= dep) return '';
  
  return (arr - dep).toFixed(0);
};

/**
 * Calcola le ore di guida tra due orari
 */
export const calculateDrivingHours = (departureTime, arrivalTime) => {
  if (!departureTime || !arrivalTime) return 0;
  
  const [dh, dm] = departureTime.split(':').map(Number);
  const [ah, am] = arrivalTime.split(':').map(Number);
  
  let totalMinutes = (ah * 60 + am) - (dh * 60 + dm);
  
  // Gestisce il caso in cui si passa la mezzanotte
  if (totalMinutes < 0) {
    totalMinutes += 24 * 60;
  }
  
  return totalMinutes / 60;
};

/**
 * Calcola KM totali di tutti i viaggi
 */
export const calculateTotalKmFromEntries = (entries) => {
  return entries.reduce((sum, entry) => {
    return sum + (parseFloat(entry.totalKm) || 0);
  }, 0);
};

/**
 * Calcola ore totali di guida da tutti i viaggi
 */
export const calculateTotalHoursFromEntries = (entries) => {
  return entries.reduce((sum, entry) => {
    const hours = calculateDrivingHours(entry.departureTime, entry.arrivalTime);
    return sum + (hours > 0 ? hours : 0);
  }, 0);
};

/**
 * Calcola statistiche mensili
 */
export const calculateMonthlyStats = (entries, year, month) => {
  const monthEntries = entries.filter(entry => {
    const entryDate = new Date(entry.date);
    return entryDate.getFullYear() === year && entryDate.getMonth() === month;
  });
  
  return {
    totalKm: calculateTotalKmFromEntries(monthEntries),
    totalHours: calculateTotalHoursFromEntries(monthEntries),
    totalTrips: monthEntries.length,
    adrTrips: monthEntries.filter(e => e.adr === 'SI').length,
    transferTrips: monthEntries.filter(e => e.transfer === 'SI').length
  };
};

/**
 * Formatta le ore in formato leggibile
 */
export const formatHours = (hours) => {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};