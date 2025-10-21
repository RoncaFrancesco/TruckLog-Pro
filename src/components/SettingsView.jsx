// src/components/SettingsView.jsx

import React from 'react';
import { Truck, Upload, Download, Settings as SettingsIcon, CheckCircle } from 'lucide-react';
import { VALIDATION_MESSAGES } from '../constants';
import { createBackup, restoreBackup, imageToBase64, validateImageSize, validateImageType } from '../utils/exportUtils';
import PWAInstallPrompt from './PWAInstallPrompt';

const SettingsView = ({ settings, onUpdateSettings, entries, onRestoreData }) => {
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validazione tipo file
    if (!validateImageType(file)) {
      alert('Formato file non supportato. Usa: JPG, PNG, GIF o WEBP');
      return;
    }

    // Validazione dimensione (max 5MB)
    if (!validateImageSize(file, 5)) {
      alert('Il file è troppo grande. Dimensione massima: 5MB');
      return;
    }

    imageToBase64(file, (base64) => {
      if (base64) {
        onUpdateSettings({ truckImage: base64 });
        alert(VALIDATION_MESSAGES.IMAGE_SAVED);
      } else {
        alert('Errore nel caricamento dell\'immagine');
      }
    });
  };

  const handleBackup = () => {
    createBackup(entries, settings);
  };

  const handleRestore = (e) => {
    const file = e.target.files[0];
    
    restoreBackup(
      file,
      (restoredEntries, restoredSettings) => {
        onRestoreData(restoredEntries, restoredSettings);
        alert(VALIDATION_MESSAGES.BACKUP_SUCCESS);
      },
      (error) => {
        alert(VALIDATION_MESSAGES.BACKUP_ERROR + ': ' + error);
      }
    );
  };

  const handleSettingChange = (field, value) => {
    onUpdateSettings({ [field]: value });
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center gap-3">
          <SettingsIcon size={28} />
          <div>
            <h2 className="text-xl font-bold">Impostazioni</h2>
            <p className="text-sm opacity-90 mt-1">Configura i dati del tuo camion</p>
          </div>
        </div>
      </div>

      {/* Truck Settings */}
      <div className="bg-white rounded-lg shadow-lg p-4 space-y-4">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg">
          <Truck size={20} className="text-orange-500" />
          Dati Camion
        </h3>

        {/* Foto Camion */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Foto del Camion
          </label>
          {settings.truckImage ? (
            <div className="relative">
              <img 
                src={settings.truckImage} 
                alt="Truck" 
                className="w-full h-48 object-cover rounded-lg mb-2 border-2 border-orange-500 shadow-md" 
              />
              <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <CheckCircle size={14} />
                Salvata
              </div>
            </div>
          ) : (
            <div className="w-full h-48 bg-gray-100 rounded-lg mb-2 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300">
              <div className="text-center">
                <Truck size={48} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm font-medium">Nessuna foto caricata</p>
                <p className="text-xs mt-1">Max 5MB - JPG, PNG, GIF, WEBP</p>
              </div>
            </div>
          )}
          <label className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-orange-600 hover:to-red-600 cursor-pointer transition-all shadow-md hover:shadow-lg">
            <Upload size={20} />
            {settings.truckImage ? 'Cambia Foto' : 'Carica Foto'}
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Modello */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Modello Camion
          </label>
          <input
            type="text"
            value={settings.truckModel || ''}
            onChange={(e) => handleSettingChange('truckModel', e.target.value)}
            placeholder="es. Scania R450"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>

        {/* Targa */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Targa
          </label>
          <input
            type="text"
            value={settings.licensePlate || ''}
            onChange={(e) => handleSettingChange('licensePlate', e.target.value)}
            placeholder="es. AB123CD"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white rounded-lg shadow-lg p-4 space-y-3">
        <h3 className="font-bold text-gray-800 text-lg">Backup & Ripristino</h3>
        <p className="text-sm text-gray-600">
          Salva i tuoi dati o ripristinali da un backup precedente
        </p>
        
        <button
          onClick={handleBackup}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg"
        >
          <Download size={20} />
          Esporta Backup (JSON)
        </button>
        
        <label className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-blue-600 hover:to-blue-700 cursor-pointer transition-all shadow-md hover:shadow-lg">
          <Upload size={20} />
          Importa Backup (JSON)
          <input 
            type="file" 
            accept=".json" 
            onChange={handleRestore} 
            className="hidden" 
          />
        </label>
        
        <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
          <p className="text-xs text-blue-800 font-medium">
            💡 <strong>Suggerimento:</strong> Esporta regolarmente un backup per non perdere i tuoi dati
          </p>
        </div>
      </div>

      <PWAInstallPrompt />

      {/* Info App */}
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-4 text-center border border-gray-300">
        <Truck size={32} className="mx-auto mb-2 text-orange-500" />
        <p className="font-bold text-gray-800">TruckLog Pro</p>
        <p className="text-xs text-gray-600 mt-1">Diario di Bordo Professionale</p>
        <p className="text-xs text-gray-500 mt-2">Versione 1.0.0</p>
      </div>
    </div>
  );
};

export default SettingsView;
