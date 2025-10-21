// src/App.jsx

import React, { useState } from 'react';
import { Truck } from 'lucide-react';
import { VIEWS } from './constants';
import { useTruckData } from './hooks/useTruckData';
import { useAutoBackup } from './hooks/useLocalStorage';

import Dashboard from './components/Dashboard';
import NewEntryForm from './components/NewEntryForm';
import History from './components/History';
import SettingsView from './components/SettingsView';
import BottomNavigation from './components/BottomNavigation';

const App = () => {
  const [currentView, setCurrentView] = useState(VIEWS.DASHBOARD);
  
  const {
    entries,
    settings,
    editingIndex,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntryForEdit,
    startEditing,
    cancelEditing,
    getRecentEntries,
    getGlobalStats,
    updateSettings,
    restoreAllData
  } = useTruckData();

  // Backup automatico
  useAutoBackup(entries, settings);

  const handleNewEntry = () => {
    cancelEditing(); // Reset editing state
    setCurrentView(VIEWS.NEW_ENTRY);
  };

  const handleSubmitEntry = (formData) => {
    let result;
    
    if (editingIndex !== null) {
      // Modalità modifica
      result = updateEntry(editingIndex, formData);
    } else {
      // Modalità nuovo
      result = addEntry(formData);
    }

    if (result.success) {
      alert(result.message);
      setCurrentView(VIEWS.HISTORY);
      cancelEditing();
    }

    return result;
  };

  const handleEdit = (index) => {
    startEditing(index);
    setCurrentView(VIEWS.NEW_ENTRY);
  };

  const handleDelete = (index) => {
    const result = deleteEntry(index);
    if (result.success) {
      alert(result.message);
    }
  };

  const handleCancelEdit = () => {
    cancelEditing();
    setCurrentView(VIEWS.HISTORY);
  };

  const handleUpdateSettings = (newSettings) => {
    updateSettings(newSettings);
  };

  const handleRestoreBackup = (restoredEntries, restoredSettings) => {
    restoreAllData(restoredEntries, restoredSettings);
  };

  // Prepara dati per dashboard
  const stats = getGlobalStats();
  const recentEntries = getRecentEntries(5);
  const editingEntry = editingIndex !== null ? getEntryForEdit(editingIndex) : null;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 via-red-600 to-orange-700 text-white p-4 shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Truck size={32} />
            <div>
              <h1 className="text-2xl font-bold">TruckLog Pro</h1>
              <p className="text-xs opacity-90">Diario di Bordo Professionale</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4">
        {currentView === VIEWS.DASHBOARD && (
          <Dashboard 
            stats={stats}
            recentEntries={recentEntries}
            settings={settings}
          />
        )}
        
        {currentView === VIEWS.NEW_ENTRY && (
          <NewEntryForm
            initialData={editingEntry}
            settings={settings}
            onSubmit={handleSubmitEntry}
            onCancel={handleCancelEdit}
            isEditing={editingIndex !== null}
          />
        )}
        
        {currentView === VIEWS.HISTORY && (
          <History
            entries={entries}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        
        {currentView === VIEWS.SETTINGS && (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            entries={entries}
            onRestoreData={handleRestoreBackup}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation
        currentView={currentView}
        onViewChange={setCurrentView}
        onNewEntry={handleNewEntry}
      />
    </div>
  );
};

export default App;