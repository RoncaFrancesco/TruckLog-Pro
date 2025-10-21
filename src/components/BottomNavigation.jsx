// src/components/BottomNavigation.jsx

import React from 'react';
import { Home, Plus, FileText, Settings } from 'lucide-react';
import { VIEWS } from '../constants';

const BottomNavigation = ({ currentView, onViewChange, onNewEntry }) => {
  const navItems = [
    {
      id: VIEWS.DASHBOARD,
      label: 'Home',
      icon: Home
    },
    {
      id: VIEWS.NEW_ENTRY,
      label: 'Nuovo',
      icon: Plus,
      onClick: onNewEntry // Callback speciale per resettare editing
    },
    {
      id: VIEWS.HISTORY,
      label: 'Storico',
      icon: FileText
    },
    {
      id: VIEWS.SETTINGS,
      label: 'Opzioni',
      icon: Settings
    }
  ];

  const handleClick = (item) => {
    if (item.onClick) {
      item.onClick();
    }
    onViewChange(item.id);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-lg z-50">
      <div className="grid grid-cols-4 gap-1 p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              className={`
                flex flex-col items-center p-3 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-orange-500 text-white shadow-md transform scale-105' 
                  : 'text-gray-600 hover:bg-gray-100 active:bg-gray-200'
                }
              `}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-xs mt-1 font-semibold ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;