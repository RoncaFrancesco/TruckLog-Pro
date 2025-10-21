// src/utils/exportUtils.js

/**
 * Crea un backup JSON di tutti i dati
 */
export const createBackup = (entries, settings) => {
  const backup = {
    entries,
    settings,
    backupDate: new Date().toISOString(),
    version: '1.0.0'
  };
  
  const dataStr = JSON.stringify(backup, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `trucklog_backup_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  // Cleanup
  setTimeout(() => URL.revokeObjectURL(url), 100);
};

/**
 * Ripristina un backup da file JSON
 */
export const restoreBackup = (file, onSuccess, onError) => {
  if (!file) {
    onError('Nessun file selezionato');
    return;
  }
  
  const reader = new FileReader();
  
  reader.onload = (event) => {
    try {
      const backup = JSON.parse(event.target.result);
      
      // Valida struttura backup
      if (!backup.entries || !Array.isArray(backup.entries)) {
        throw new Error('Formato backup non valido');
      }
      
      onSuccess(backup.entries, backup.settings || {});
    } catch (err) {
      onError(err.message || 'Errore nel ripristino del backup');
    }
  };
  
  reader.onerror = () => {
    onError('Errore nella lettura del file');
  };
  
  reader.readAsText(file);
};

/**
 * Esporta i dati in formato CSV
 */
export const exportToCSV = (entries) => {
  if (entries.length === 0) {
    alert('Nessun dato da esportare');
    return;
  }
  
  // Headers CSV
  const headers = [
    'Data',
    'Turno',
    'Giorno',
    'Partenza',
    'Arrivo',
    'Ora Partenza',
    'Ora Arrivo',
    'KM Partenza',
    'KM Arrivo',
    'KM Totali',
    'Modello Camion',
    'Targa Camion',
    'Targa Rimorchio',
    'ADR',
    'Trasferta',
    'Sgancio KM',
    'Aggancio KM',
    'Pausa Giornaliera',
    'Note'
  ];
  
  // Converti entries in righe CSV
  const rows = entries.map(entry => [
    entry.date || '',
    entry.shift || '',
    entry.day || '',
    entry.departureLocation || '',
    entry.arrivalLocation || '',
    entry.departureTime || '',
    entry.arrivalTime || '',
    entry.departureKm || '',
    entry.arrivalKm || '',
    entry.totalKm || '',
    entry.truckModel || '',
    entry.licensePlate || '',
    entry.trailerPlate || '',
    entry.adr || '',
    entry.transfer || '',
    entry.unhookKm || '',
    entry.hookKm || '',
    entry.dailyPause || '',
    entry.notes || ''
  ]);
  
  // Crea CSV content
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');
  
  // Download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `trucklog_export_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  
  setTimeout(() => URL.revokeObjectURL(url), 100);
};

/**
 * Converte un'immagine in base64
 */
export const imageToBase64 = (file, callback) => {
  const reader = new FileReader();
  reader.onload = (event) => callback(event.target.result);
  reader.onerror = () => callback(null);
  reader.readAsDataURL(file);
};

/**
 * Valida dimensione file immagine (max 5MB)
 */
export const validateImageSize = (file, maxSizeMB = 5) => {
  const maxSize = maxSizeMB * 1024 * 1024;
  return file.size <= maxSize;
};

/**
 * Valida tipo file immagine
 */
export const validateImageType = (file) => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  return validTypes.includes(file.type);
};
