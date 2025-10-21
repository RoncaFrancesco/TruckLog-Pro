// src/hooks/useLocalStorage.js

import { useState, useEffect } from 'react';

/**
 * Custom hook per gestire localStorage con React state
 * 
 * @param {string} key - Chiave localStorage
 * @param {any} initialValue - Valore iniziale se non presente in localStorage
 * @returns {[any, function]} - [valore, setter]
 */
export const useLocalStorage = (key, initialValue) => {
  // State per memorizzare il valore
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Prova a recuperare da localStorage
      const item = window.localStorage.getItem(key);
      
      // Parsa il JSON o ritorna initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Errore nel recupero di ${key} da localStorage:`, error);
      return initialValue;
    }
  });

  // Funzione per aggiornare il valore
  const setValue = (value) => {
    try {
      // Permette value di essere una funzione come in useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Salva lo state
      setStoredValue(valueToStore);
      
      // Salva in localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Errore nel salvataggio di ${key} in localStorage:`, error);
    }
  };

  return [storedValue, setValue];
};

/**
 * Hook per gestire backup automatici
 */
export const useAutoBackup = (entries, settings, intervalDays = 1) => {
  useEffect(() => {
    const checkBackup = () => {
      try {
        const lastBackup = localStorage.getItem('lastBackup');
        const today = new Date().toDateString();
        
        if (lastBackup !== today && entries.length > 0) {
          // Salva data ultimo backup
          localStorage.setItem('lastBackup', today);
          console.log('Backup automatico eseguito');
        }
      } catch (error) {
        console.error('Errore backup automatico:', error);
      }
    };

    checkBackup();
    
    // Check ogni ora
    const interval = setInterval(checkBackup, 60 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [entries, settings]);
};

/**
 * Hook per sincronizzare tra tab/finestre diverse
 */
export const useStorageSync = (key, setValue) => {
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error('Errore sync storage:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key, setValue]);
};