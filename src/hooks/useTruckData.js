// src/hooks/useTruckData.js

import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS, VALIDATION_MESSAGES } from '../constants';
import { validateAndSanitizeForm } from '../utils/validation';
import { calculateTotalKmFromEntries, calculateTotalHoursFromEntries } from '../utils/calculations';

/**
 * Custom hook per gestire tutti i dati dei viaggi e statistiche
 */
export const useTruckData = () => {
  const [entries, setEntries] = useLocalStorage(STORAGE_KEYS.ENTRIES, []);
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, {
    truckModel: '',
    licensePlate: '',
    truckImage: null
  });
  
  const [editingIndex, setEditingIndex] = useState(null);

  /**
   * Aggiunge un nuovo viaggio
   */
  const addEntry = useCallback((formData) => {
    const validation = validateAndSanitizeForm(formData);
    
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }
    
    setEntries(prev => [...prev, validation.data]);
    
    return {
      success: true,
      message: VALIDATION_MESSAGES.ENTRY_SAVED
    };
  }, [setEntries]);

  /**
   * Aggiorna un viaggio esistente
   */
  const updateEntry = useCallback((index, formData) => {
    const validation = validateAndSanitizeForm(formData);
    
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }
    
    setEntries(prev => {
      const updated = [...prev];
      updated[index] = validation.data;
      return updated;
    });
    
    setEditingIndex(null);
    
    return {
      success: true,
      message: VALIDATION_MESSAGES.ENTRY_UPDATED
    };
  }, [setEntries]);

  /**
   * Elimina un viaggio
   */
  const deleteEntry = useCallback((index) => {
    setEntries(prev => prev.filter((_, i) => i !== index));
    
    return {
      success: true,
      message: VALIDATION_MESSAGES.ENTRY_DELETED
    };
  }, [setEntries]);

  /**
   * Ottiene un viaggio per modifica
   */
  const getEntryForEdit = useCallback((index) => {
    if (index < 0 || index >= entries.length) return null;
    return entries[index];
  }, [entries]);

  /**
   * Inizia modifica di un viaggio
   */
  const startEditing = useCallback((index) => {
    setEditingIndex(index);
  }, []);

  /**
   * Annulla modifica
   */
  const cancelEditing = useCallback(() => {
    setEditingIndex(null);
  }, []);

  /**
   * Filtra viaggi per criteri
   */
  const filterEntries = useCallback((filters = {}) => {
    let filtered = [...entries];
    
    if (filters.truckModel) {
      filtered = filtered.filter(e => 
        e.truckModel?.toLowerCase().includes(filters.truckModel.toLowerCase())
      );
    }
    
    if (filters.licensePlate) {
      filtered = filtered.filter(e => 
        e.licensePlate?.toLowerCase().includes(filters.licensePlate.toLowerCase())
      );
    }
    
    if (filters.dateFrom) {
      filtered = filtered.filter(e => e.date >= filters.dateFrom);
    }
    
    if (filters.dateTo) {
      filtered = filtered.filter(e => e.date <= filters.dateTo);
    }
    
    if (filters.adr) {
      filtered = filtered.filter(e => e.adr === filters.adr);
    }
    
    if (filters.transfer) {
      filtered = filtered.filter(e => e.transfer === filters.transfer);
    }
    
    return filtered;
  }, [entries]);

  /**
   * Ordina viaggi
   */
  const sortEntries = useCallback((sortBy = 'date', order = 'desc') => {
    const sorted = [...entries].sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      // Conversione per confronto
      if (sortBy === 'totalKm') {
        aVal = parseFloat(aVal) || 0;
        bVal = parseFloat(bVal) || 0;
      }
      
      if (order === 'desc') {
        return bVal > aVal ? 1 : -1;
      } else {
        return aVal > bVal ? 1 : -1;
      }
    });
    
    return sorted;
  }, [entries]);

  /**
   * Calcola statistiche globali
   */
  const getGlobalStats = useCallback(() => {
    return {
      totalKm: calculateTotalKmFromEntries(entries),
      totalHours: calculateTotalHoursFromEntries(entries),
      totalTrips: entries.length,
      adrTrips: entries.filter(e => e.adr === 'SI').length,
      transferTrips: entries.filter(e => e.transfer === 'SI').length,
      averageKmPerTrip: entries.length > 0 
        ? (calculateTotalKmFromEntries(entries) / entries.length).toFixed(0)
        : 0
    };
  }, [entries]);

  /**
   * Ottieni ultimi N viaggi
   */
  const getRecentEntries = useCallback((limit = 5) => {
    return entries.slice(-limit).reverse();
  }, [entries]);

  /**
   * Aggiorna impostazioni
   */
  const updateSettings = useCallback((newSettings) => {
    setSettings(prev => ({
      ...prev,
      ...newSettings
    }));
  }, [setSettings]);

  /**
   * Ripristina tutti i dati (per backup restore)
   */
  const restoreAllData = useCallback((newEntries, newSettings) => {
    setEntries(newEntries);
    setSettings(newSettings);
  }, [setEntries, setSettings]);

  return {
    // Data
    entries,
    settings,
    editingIndex,
    
    // CRUD operations
    addEntry,
    updateEntry,
    deleteEntry,
    
    // Edit mode
    getEntryForEdit,
    startEditing,
    cancelEditing,
    
    // Query operations
    filterEntries,
    sortEntries,
    getRecentEntries,
    
    // Statistics
    getGlobalStats,
    
    // Settings
    updateSettings,
    
    // Backup/Restore
    restoreAllData
  };
};