// src/components/History.jsx

import React, { useState, useEffect } from 'react';
import { Filter, FileText, Edit2, Trash2, Truck, Package, X, Download, Eye } from 'lucide-react';
import { VALIDATION_MESSAGES } from '../constants';
import { exportToCSV } from '../utils/exportUtils';

const History = ({ entries, onEdit, onDelete }) => {
  const [filterModel, setFilterModel] = useState('');
  const [filterPlate, setFilterPlate] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedEntryIndex, setSelectedEntryIndex] = useState(null);

  useEffect(() => {
    if (selectedEntryIndex !== null && !entries[selectedEntryIndex]) {
      setSelectedEntryIndex(null);
    }
  }, [entries, selectedEntryIndex]);

  useEffect(() => {
    if (selectedEntryIndex === null) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedEntryIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEntryIndex]);

  const selectedEntry = selectedEntryIndex !== null ? entries[selectedEntryIndex] : null;

  // Filtra entries
  const filteredEntries = entries
    .map((entry, originalIndex) => ({ entry, originalIndex }))
    .filter(({ entry }) => {
      const modelMatch = !filterModel ||
        (entry.truckModel && entry.truckModel.toLowerCase().includes(filterModel.toLowerCase()));
      const plateMatch = !filterPlate ||
        (entry.licensePlate && entry.licensePlate.toLowerCase().includes(filterPlate.toLowerCase()));
      return modelMatch && plateMatch;
    })
    .reverse(); // Piu recenti prima

  const handleEdit = (actualIndex) => {
    onEdit(actualIndex);
  };

  const handleDelete = (actualIndex) => {
    if (window.confirm(VALIDATION_MESSAGES.DELETE_CONFIRM)) {
      onDelete(actualIndex);
    }
  };

  const handleView = (actualIndex) => {
    setSelectedEntryIndex(actualIndex);
  };

  const closeDetails = () => {
    setSelectedEntryIndex(null);
  };

  const handleExportCSV = () => {
    exportToCSV(entries);
  };

  const clearFilters = () => {
    setFilterModel('');
    setFilterPlate('');
  };

  const hasActiveFilters = filterModel || filterPlate;

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Storico Viaggi</h2>
            <p className="text-sm opacity-90 mt-1">
              {filteredEntries.length} {filteredEntries.length === 1 ? 'viaggio' : 'viaggi'}
              {hasActiveFilters && ' (filtrato)'}
            </p>
          </div>
          <button
            onClick={handleExportCSV}
            className="bg-white text-blue-600 px-3 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-blue-50 transition-colors"
            title="Esporta in CSV"
          >
            <Download size={18} />
            CSV
          </button>
        </div>
      </div>

      {/* Filtri */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-600" />
            <span className="font-semibold text-gray-700">Filtri</span>
            {hasActiveFilters && (
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                Attivi
              </span>
            )}
          </div>
          <span className={`transform transition-transform ${showFilters ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>
        
        {showFilters && (
          <div className="p-4 pt-0 space-y-3 border-t border-gray-200">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Modello Camion
              </label>
              <input
                type="text"
                placeholder="Filtra per modello..."
                value={filterModel}
                onChange={(e) => setFilterModel(e.target.value)}
                className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Targa Camion
              </label>
              <input
                type="text"
                placeholder="Filtra per targa..."
                value={filterPlate}
                onChange={(e) => setFilterPlate(e.target.value)}
                className="w-full p-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="w-full bg-gray-500 text-white py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
              >
                <X size={18} />
                Cancella Filtri
              </button>
            )}
          </div>
        )}
      </div>

      {/* Lista Viaggi */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <FileText size={64} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 font-semibold text-lg">
            {hasActiveFilters ? 'Nessun viaggio trovato con questi filtri' : 'Nessun viaggio registrato'}
          </p>
          <p className="text-gray-400 text-sm mt-2">
            {hasActiveFilters ? 'Prova a modificare i filtri di ricerca' : 'Inizia ad aggiungere i tuoi viaggi'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map(({ entry, originalIndex }) => (
            <div 
              key={originalIndex} 
              className="bg-white rounded-lg shadow-lg p-4 border-l-4 border-orange-500 hover:shadow-xl transition-shadow"
            >
              {/* Header Card */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-bold text-lg text-gray-800">{entry.date}</p>
                  <p className="text-sm text-gray-500">
                    {entry.shift} - {entry.day}
                  </p>
                </div>
                <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                  {entry.totalKm} km
                </span>
              </div>

              {/* Info Viaggio */}
              <div className="space-y-2 text-sm mb-3 bg-gray-50 p-3 rounded-lg">
                <p className="text-gray-700">
                  <span className="font-semibold text-blue-600">Partenza:</span>{' '}
                  {entry.departureLocation} 
                  <span className="text-gray-500 ml-2">({entry.departureTime})</span>
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold text-green-600">Arrivo:</span>{' '}
                  {entry.arrivalLocation}
                  <span className="text-gray-500 ml-2">({entry.arrivalTime})</span>
                </p>
                
                {entry.truckModel && (
                  <p className="text-gray-600 flex items-center gap-1">
                    <Truck size={14} className="text-gray-500" />
                    {entry.truckModel} - {entry.licensePlate}
                  </p>
                )}
                
                {entry.trailerPlate && (
                  <p className="text-gray-600 flex items-center gap-1">
                    <Package size={14} className="text-gray-500" />
                    Rimorchio: {entry.trailerPlate}
                  </p>
                )}
              </div>

              {/* Badges */}
              {(entry.adr === 'SI' || entry.transfer === 'SI') && (
                <div className="flex gap-2 mb-3">
                  {entry.adr === 'SI' && (
                    <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      ADR
                    </span>
                  )}
                  {entry.transfer === 'SI' && (
                    <span className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      Trasferta
                    </span>
                  )}
                </div>
              )}

              {/* Dettagli Extra */}
              {(entry.unhookKm || entry.hookKm || entry.dailyPause) && (
                <div className="text-xs text-gray-500 mb-3 border-t pt-2">
                  {entry.unhookKm && <span className="mr-3">Sgancio: {entry.unhookKm} km</span>}
                  {entry.hookKm && <span className="mr-3">Aggancio: {entry.hookKm} km</span>}
                  {entry.dailyPause && <span>Pausa: {entry.dailyPause} ore</span>}
                </div>
              )}

              {entry.notes && (
                <div className="mb-3 bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <p className="text-xs font-semibold text-orange-700 uppercase tracking-wide">Note</p>
                  <p className="text-sm text-gray-700 whitespace-pre-line mt-1">{entry.notes}</p>
                </div>
              )}

              {/* Actions */}
              <div className="grid gap-2 sm:grid-cols-3 pt-3 border-t border-gray-200">
                <button
                  onClick={() => handleView(originalIndex)}
                  className="w-full bg-white border-2 border-orange-500 text-orange-600 py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-orange-50 active:bg-orange-100 transition-colors"
                >
                  <Eye size={16} />
                  Visualizza
                </button>
                <button
                  onClick={() => handleEdit(originalIndex)}
                  className="w-full bg-blue-500 text-white py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-600 active:bg-blue-700 transition-colors"
                >
                  <Edit2 size={16} />
                  Modifica
                </button>
                <button
                  onClick={() => handleDelete(originalIndex)}
                  className="w-full bg-red-500 text-white py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-600 active:bg-red-700 transition-colors"
                >
                  <Trash2 size={16} />
                  Cancella
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={closeDetails}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Dettagli Viaggio</h3>
                <p className="text-sm text-orange-100">
                  {selectedEntry.date || 'N/D'} - {selectedEntry.shift || 'N/D'} - {selectedEntry.day || ''}
                </p>
              </div>
              <button
                onClick={closeDetails}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Partenza</p>
                  <p className="text-lg font-semibold text-gray-800">{selectedEntry.departureLocation || 'N/D'}</p>
                  <p className="text-sm text-gray-600 mt-1">Ora: {selectedEntry.departureTime || 'N/D'}</p>
                  <p className="text-sm text-gray-500 mt-1">KM: {selectedEntry.departureKm || 'N/D'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Arrivo</p>
                  <p className="text-lg font-semibold text-gray-800">{selectedEntry.arrivalLocation || 'N/D'}</p>
                  <p className="text-sm text-gray-600 mt-1">Ora: {selectedEntry.arrivalTime || 'N/D'}</p>
                  <p className="text-sm text-gray-500 mt-1">KM: {selectedEntry.arrivalKm || 'N/D'}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="bg-white border rounded-xl p-4 shadow-sm">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Data</p>
                  <p className="text-base font-semibold text-gray-800">{selectedEntry.date || 'N/D'}</p>
                  <p className="text-sm text-gray-500">{selectedEntry.day || ''}</p>
                </div>
                <div className="bg-white border rounded-xl p-4 shadow-sm">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Turno</p>
                  <p className="text-base font-semibold text-gray-800">{selectedEntry.shift || 'N/D'}</p>
                  <p className="text-sm text-gray-500">Pausa: {selectedEntry.dailyPause || '0'} h</p>
                </div>
                <div className="bg-white border rounded-xl p-4 shadow-sm">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">KM Totali</p>
                  <p className="text-2xl font-bold text-orange-600">{selectedEntry.totalKm || '0'}</p>
                  <p className="text-sm text-gray-500">
                    Sgancio: {selectedEntry.unhookKm || '0'} | Aggancio: {selectedEntry.hookKm || '0'}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Camion</p>
                  <p className="text-base font-semibold text-gray-800">{selectedEntry.truckModel || 'N/D'}</p>
                  <p className="text-sm text-gray-600 mt-1">Targa: {selectedEntry.licensePlate || 'N/D'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Rimorchio</p>
                  <p className="text-base font-semibold text-gray-800">{selectedEntry.trailerPlate || 'N/D'}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        selectedEntry.adr === 'SI' ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      ADR: {selectedEntry.adr || 'NO'}
                    </span>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        selectedEntry.transfer === 'SI' ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      Trasferta: {selectedEntry.transfer || 'NO'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-xl p-4 shadow-sm">
                <p className="text-xs uppercase text-gray-500 font-semibold tracking-wide">Note</p>
                <p className="text-sm text-gray-700 whitespace-pre-line mt-2">
                  {selectedEntry.notes ? selectedEntry.notes : 'Nessuna nota aggiuntiva'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
