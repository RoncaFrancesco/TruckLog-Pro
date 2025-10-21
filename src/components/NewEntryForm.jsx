// src/components/NewEntryForm.jsx

import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { DEFAULT_FORM_VALUES, SHIFTS, ADR_OPTIONS, TRANSFER_OPTIONS } from '../constants';
import { calculateTotalKm } from '../utils/calculations';

const NewEntryForm = ({ 
  initialData = null, 
  settings, 
  onSubmit, 
  onCancel,
  isEditing = false 
}) => {
  const [formData, setFormData] = useState(() => {
    const baseValues = {
      ...DEFAULT_FORM_VALUES,
      licensePlate: settings.licensePlate || DEFAULT_FORM_VALUES.licensePlate,
      truckModel: settings.truckModel || DEFAULT_FORM_VALUES.truckModel,
    };

    if (initialData) {
      return {
        ...baseValues,
        ...initialData,
        notes: initialData.notes ?? ''
      };
    }

    return baseValues;
  });

  const [errors, setErrors] = useState([]);

  // Auto-calcola KM totali
  useEffect(() => {
    if (formData.departureKm && formData.arrivalKm) {
      const total = calculateTotalKm(formData.departureKm, formData.arrivalKm);
      if (total !== formData.totalKm) {
        setFormData(prev => ({ ...prev, totalKm: total }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.departureKm, formData.arrivalKm]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Pulisci errori quando l'utente modifica
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSubmit = () => {
    const result = onSubmit(formData);
    
    if (!result.success) {
      setErrors(result.errors);
      // Scroll to top per mostrare errori
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold">
          {isEditing ? 'Modifica Viaggio' : 'Nuovo Viaggio'}
        </h2>
        <p className="text-sm opacity-90 mt-1">
          {isEditing ? 'Aggiorna i dettagli del viaggio' : 'Registra un nuovo viaggio'}
        </p>
      </div>

      {/* Errori */}
      {errors.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <X className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Correggi i seguenti errori:
              </h3>
              <ul className="mt-2 text-sm text-red-700 list-disc list-inside">
                {errors.map((error, idx) => (
                  <li key={idx}>{error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Data e Turno */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Data <span className="text-red-500">*</span>
          </label>
          <input 
            type="date" 
            name="date" 
            value={formData.date} 
            onChange={handleChange}
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Turno
          </label>
          <select 
            name="shift" 
            value={formData.shift} 
            onChange={handleChange}
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          >
            {SHIFTS.map(shift => (
              <option key={shift} value={shift}>{shift}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Camion */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Modello Camion
          </label>
          <input 
            type="text" 
            name="truckModel" 
            value={formData.truckModel} 
            onChange={handleChange}
            placeholder="es. Scania R450"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Targa Camion
          </label>
          <input 
            type="text" 
            name="licensePlate" 
            value={formData.licensePlate} 
            onChange={handleChange}
            placeholder="es. AB123CD"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>
      </div>

      {/* Rimorchio */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Targa Rimorchio
        </label>
        <input 
          type="text" 
          name="trailerPlate" 
          value={formData.trailerPlate} 
          onChange={handleChange}
          placeholder="es. XY789ZW"
          className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
        />
      </div>

      {/* Partenza */}
      <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 space-y-4">
        <h3 className="font-bold text-blue-900 flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          Partenza
        </h3>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Luogo <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            name="departureLocation" 
            value={formData.departureLocation} 
            onChange={handleChange}
            placeholder="es. Milano"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              KM <span className="text-red-500">*</span>
            </label>
            <input 
              type="number" 
              name="departureKm" 
              value={formData.departureKm} 
              onChange={handleChange}
              placeholder="0"
              className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Ora <span className="text-red-500">*</span>
            </label>
            <input 
              type="time" 
              name="departureTime" 
              value={formData.departureTime} 
              onChange={handleChange}
              className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              required
            />
          </div>
        </div>
      </div>

      {/* Arrivo */}
      <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200 space-y-4">
        <h3 className="font-bold text-green-900 flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          Arrivo
        </h3>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Luogo <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            name="arrivalLocation" 
            value={formData.arrivalLocation} 
            onChange={handleChange}
            placeholder="es. Roma"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              KM <span className="text-red-500">*</span>
            </label>
            <input 
              type="number" 
              name="arrivalKm" 
              value={formData.arrivalKm} 
              onChange={handleChange}
              placeholder="0"
              className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Ora <span className="text-red-500">*</span>
            </label>
            <input 
              type="time" 
              name="arrivalTime" 
              value={formData.arrivalTime} 
              onChange={handleChange}
              className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              required
            />
          </div>
        </div>
      </div>

      {/* KM Totali */}
      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border-2 border-orange-300">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          KM Totali
        </label>
        <input 
          type="text" 
          name="totalKm" 
          value={formData.totalKm} 
          readOnly
          className="w-full p-3 bg-white border-2 border-orange-400 rounded-lg font-bold text-2xl text-center text-orange-600 shadow-inner"
        />
      </div>

      {/* ADR e Trasferta */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            ADR
          </label>
          <select 
            name="adr" 
            value={formData.adr} 
            onChange={handleChange}
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          >
            {ADR_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Trasferta/Rientro
          </label>
          <select 
            name="transfer" 
            value={formData.transfer} 
            onChange={handleChange}
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          >
            {TRANSFER_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Sgancio/Aggancio */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Sgancio KM
          </label>
          <input 
            type="number" 
            name="unhookKm" 
            value={formData.unhookKm} 
            onChange={handleChange}
            placeholder="0"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Aggancio KM
          </label>
          <input 
            type="number" 
            name="hookKm" 
            value={formData.hookKm} 
            onChange={handleChange}
            placeholder="0"
            className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>
      </div>

      {/* Pausa Giornaliera */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Ore Pausa Giornaliera
        </label>
        <input 
          type="number" 
          step="0.5" 
          name="dailyPause" 
          value={formData.dailyPause} 
          onChange={handleChange}
          placeholder="0"
          className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
        />
      </div>

      {/* Note */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Note
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Aggiungi dettagli importanti, promemoria o informazioni extra sul viaggio"
          rows="4"
          className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-y"
        />
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <button 
          onClick={handleSubmit} 
          className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-red-700 transform hover:scale-[1.02] transition-all active:scale-95"
        >
          <Plus className="inline mr-2" size={24} />
          {isEditing ? 'Aggiorna Viaggio' : 'Registra Viaggio'}
        </button>
        
        {isEditing && (
          <button 
            onClick={onCancel}
            className="w-full bg-gray-500 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors active:bg-gray-700"
          >
            <X className="inline mr-2" size={20} />
            Annulla Modifica
          </button>
        )}
      </div>
    </div>
  );
};

export default NewEntryForm;
