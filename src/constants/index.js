// src/constants/index.js

export const SHIFTS = ['GIORNO', 'NOTTE'];

export const ADR_OPTIONS = ['NO', 'SI'];

export const TRANSFER_OPTIONS = ['NO', 'SI'];

export const DEFAULT_FORM_VALUES = {
  date: new Date().toISOString().split('T')[0],
  shift: 'GIORNO',
  day: new Date().toLocaleDateString('it-IT', { weekday: 'long' }),
  departureLocation: '',
  arrivalLocation: '',
  licensePlate: '',
  truckModel: '',
  trailerPlate: '',
  departureKm: '',
  arrivalKm: '',
  totalKm: '',
  departureTime: '',
  arrivalTime: '',
  adr: 'NO',
  transfer: 'NO',
  unhookKm: '',
  hookKm: '',
  dailyPause: '',
  notes: ''
};

export const VALIDATION_MESSAGES = {
  REQUIRED_FIELDS: 'Compila tutti i campi obbligatori!',
  INVALID_KM: 'I KM di arrivo devono essere maggiori di quelli di partenza',
  INVALID_TIME: 'L\'orario di arrivo deve essere successivo a quello di partenza',
  DELETE_CONFIRM: 'Sei sicuro di voler cancellare questo viaggio?',
  ENTRY_SAVED: 'Viaggio registrato con successo!',
  ENTRY_UPDATED: 'Viaggio aggiornato con successo!',
  ENTRY_DELETED: 'Viaggio cancellato!',
  BACKUP_SUCCESS: 'Backup ripristinato con successo!',
  BACKUP_ERROR: 'Errore nel ripristino del backup',
  IMAGE_SAVED: 'Foto salvata con successo! ✓'
};

export const VIEWS = {
  DASHBOARD: 'dashboard',
  NEW_ENTRY: 'newEntry',
  HISTORY: 'history',
  SETTINGS: 'settings'
};

export const STORAGE_KEYS = {
  ENTRIES: 'truckLogEntries',
  SETTINGS: 'truckLogSettings',
  LAST_BACKUP: 'lastBackup'
};
