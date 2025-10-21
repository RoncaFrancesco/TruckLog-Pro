// src/components/Dashboard.jsx

import React from 'react';
import { MapPin, Clock, Calendar, Truck } from 'lucide-react';

const Dashboard = ({ stats, recentEntries, settings }) => {
  const { totalKm, totalHours, totalTrips } = stats;

  return (
    <div className="space-y-6">
      {/* Truck Info Card */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Il Mio Camion</h2>
          {settings.truckImage && (
            <img 
              src={settings.truckImage} 
              alt="Truck" 
              className="w-20 h-20 rounded-lg object-cover border-2 border-orange-500 shadow-md" 
            />
          )}
        </div>
        <div className="space-y-2">
          <p className="text-lg">
            <span className="text-orange-400 font-semibold">Modello:</span>{' '}
            {settings.truckModel || 'Non impostato'}
          </p>
          <p className="text-lg">
            <span className="text-orange-400 font-semibold">Targa:</span>{' '}
            {settings.licensePlate || 'Non impostata'}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white shadow-lg hover:shadow-xl transition-shadow">
          <MapPin className="mb-2" size={28} />
          <p className="text-2xl font-bold">{totalKm.toFixed(0)}</p>
          <p className="text-sm opacity-90">KM Totali</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white shadow-lg hover:shadow-xl transition-shadow">
          <Clock className="mb-2" size={28} />
          <p className="text-2xl font-bold">{totalHours.toFixed(1)}</p>
          <p className="text-sm opacity-90">Ore Guida</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 text-white shadow-lg hover:shadow-xl transition-shadow">
          <Calendar className="mb-2" size={28} />
          <p className="text-2xl font-bold">{totalTrips}</p>
          <p className="text-sm opacity-90">Viaggi</p>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="bg-white rounded-lg shadow-lg p-4">
        <h3 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
          <Truck size={20} className="text-orange-500" />
          Ultimi Viaggi
        </h3>
        
        {recentEntries.length === 0 ? (
          <div className="text-center py-12">
            <Truck size={48} className="mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 font-medium">Nessun viaggio registrato</p>
            <p className="text-gray-400 text-sm mt-2">
              Inizia ad aggiungere i tuoi viaggi per vedere le statistiche
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentEntries.map((entry, idx) => (
              <div 
                key={idx} 
                className="border-l-4 border-orange-500 pl-4 py-3 bg-gray-50 rounded-r-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex justify-between items-start mb-1">
                  <p className="font-semibold text-gray-800">{entry.date}</p>
                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    {entry.totalKm} km
                  </span>
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <MapPin size={14} className="text-gray-400" />
                  {entry.departureLocation} → {entry.arrivalLocation}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  <Clock size={12} className="inline" /> {entry.departureTime} - {entry.arrivalTime}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;