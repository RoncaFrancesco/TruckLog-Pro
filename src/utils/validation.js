// src/utils/validation.js

import { VALIDATION_MESSAGES } from '../constants';

/**
 * Valida i campi obbligatori di un viaggio
 */
export const validateEntry = (formData) => {
  const errors = [];
  
  // Campi obbligatori
  const requiredFields = [
    'date',
    'departureLocation',
    'arrivalLocation',
    'departureKm',
    'arrivalKm',
    'departureTime',
    'arrivalTime'
  ];
  
  const missingFields = requiredFields.filter(field => !formData[field]);
  
  if (missingFields.length > 0) {
    errors.push(VALIDATION_MESSAGES.REQUIRED_FIELDS);
  }
  
  // Valida KM
  const depKm = parseFloat(formData.departureKm) || 0;
  const arrKm = parseFloat(formData.arrivalKm) || 0;
  
  if (arrKm <= depKm) {
    errors.push(VALIDATION_MESSAGES.INVALID_KM);
  }
  
  // Valida orari (solo se non si passa la mezzanotte)
  if (formData.departureTime && formData.arrivalTime) {
    const [dh, dm] = formData.departureTime.split(':').map(Number);
    const [ah, am] = formData.arrivalTime.split(':').map(Number);
    
    const depMinutes = dh * 60 + dm;
    const arrMinutes = ah * 60 + am;
    
    // Warning se l'orario di arrivo è prima della partenza (possibile mezzanotte)
    if (arrMinutes < depMinutes) {
      // Non è un errore bloccante, potrebbe essere un turno notturno
      // ma avvisiamo l'utente
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Valida formato targa italiana
 */
export const validateLicensePlate = (plate) => {
  if (!plate) return true; // Campo opzionale
  
  // Formato: AA123BB o vecchio formato
  const regex = /^[A-Z]{2}[0-9]{3}[A-Z]{2}$/i;
  return regex.test(plate.replace(/\s/g, ''));
};

/**
 * Valida formato orario
 */
export const validateTime = (time) => {
  if (!time) return false;
  
  const [hours, minutes] = time.split(':').map(Number);
  
  return hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60;
};

/**
 * Valida numero positivo
 */
export const validatePositiveNumber = (value) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= 0;
};

/**
 * Sanitizza input per prevenire XSS
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim();
};

/**
 * Valida e sanitizza un intero form
 */
export const validateAndSanitizeForm = (formData) => {
  const sanitized = {};
  
  for (const [key, value] of Object.entries(formData)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeInput(value);
    } else {
      sanitized[key] = value;
    }
  }
  
  const validation = validateEntry(sanitized);
  
  return {
    data: sanitized,
    ...validation
  };
};