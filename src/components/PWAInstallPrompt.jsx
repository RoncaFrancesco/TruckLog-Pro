// src/components/PWAInstallPrompt.jsx

import React, { useEffect, useState } from 'react';
import { Download, Smartphone, Info } from 'lucide-react';
import usePWAInstallPrompt from '../hooks/usePWAInstallPrompt';

const PWAInstallPrompt = () => {
  const { isInstallable, promptInstall } = usePWAInstallPrompt();
  const [feedback, setFeedback] = useState(null);
  const [isIosDevice, setIsIosDevice] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const userAgent = typeof window !== 'undefined' ? window.navigator.userAgent.toLowerCase() : '';
    const isIos = /iphone|ipad|ipod/.test(userAgent);
    const standalone = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
      : false;

    setIsIosDevice(isIos);
    setIsStandalone(Boolean(standalone));
  }, []);

  const handleInstallClick = async () => {
    const accepted = await promptInstall();
    setFeedback(accepted ? 'accepted' : 'dismissed');
  };

  if (isStandalone) {
    return null;
  }

  if (!isInstallable && !isIosDevice) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 space-y-3 border border-gray-200">
      <div className="flex items-center gap-2 text-gray-800">
        <Download size={20} className="text-orange-500" />
        <h3 className="font-bold text-lg">Installa TruckLog Pro</h3>
      </div>

      {isInstallable && (
        <button
          type="button"
          onClick={handleInstallClick}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-orange-600 hover:to-red-600 transition-all shadow-md hover:shadow-lg"
        >
          <Download size={20} />
          Installa l'app
        </button>
      )}

      {feedback === 'accepted' && (
        <p className="text-sm text-green-600 flex items-center gap-2">
          <CheckIcon />
          Installazione avviata! Controlla la schermata Home.
        </p>
      )}

      {feedback === 'dismissed' && (
        <p className="text-sm text-yellow-600 flex items-center gap-2">
          <Info size={16} />
          Installazione annullata. Puoi riprovare in qualsiasi momento.
        </p>
      )}

      {isIosDevice && !isInstallable && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 flex gap-3">
          <Smartphone size={20} className="text-orange-500 shrink-0" />
          <div className="text-sm text-orange-700">
            <p className="font-semibold">Su iPhone/iPad:</p>
            <p>
              Tocca l'icona <strong>Condividi</strong> di Safari e seleziona{' '}
              <strong>Aggiungi a Home</strong> per usare TruckLog Pro come app.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-green-600"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default PWAInstallPrompt;
