# 🚚 TruckLog Pro

**Diario di Bordo Professionale per Autotrasportatori**

Una web app moderna e completa per registrare e gestire i viaggi dei camionisti, con statistiche dettagliate, backup e molto altro.

---

## ✨ Caratteristiche Principali

- 📝 **Registrazione Viaggi**: Aggiungi facilmente nuovi viaggi con tutti i dettagli
- 📊 **Dashboard Statistiche**: Visualizza KM totali, ore di guida e numero viaggi
- 📁 **Storico Completo**: Vedi tutti i viaggi passati con filtri avanzati
- ✏️ **Modifica & Cancella**: Gestisci i tuoi viaggi in modo semplice
- 🔧 **Impostazioni Camion**: Salva foto, modello e targa del tuo mezzo
- 💾 **Backup & Ripristino**: Esporta/Importa dati in formato JSON
- 📤 **Export CSV**: Esporta i dati per analisi esterne
- 📱 **Design Responsive**: Ottimizzato per mobile e desktop
- 🎨 **UI Moderna**: Interfaccia pulita con Tailwind CSS

---

## 🛠️ Tecnologie Utilizzate

- **React 18** - Framework JavaScript
- **Tailwind CSS** - Styling
- **Lucide React** - Icone
- **LocalStorage** - Persistenza dati
- **Create React App** - Setup iniziale

---

## 📦 Installazione

### Prerequisiti
- Node.js (v14 o superiore)
- npm o yarn

### Steps

1. **Clona il repository**
```bash
git clone https://github.com/tuousername/trucklog-pro.git
cd trucklog-pro
```

2. **Installa le dipendenze**
```bash
npm install
# oppure
yarn install
```

3. **Avvia l'app in development**
```bash
npm start
# oppure
yarn start
```

4. **Apri il browser**
```
http://localhost:3000
```

---

## 🏗️ Struttura del Progetto

```
trucklog-pro/
│
├── public/
│   └── index.html          # HTML template
│
├── src/
│   ├── components/         # Componenti React
│   │   ├── Dashboard.jsx
│   │   ├── NewEntryForm.jsx
│   │   ├── History.jsx
│   │   ├── SettingsView.jsx
│   │   └── BottomNavigation.jsx
│   │
│   ├── hooks/              # Custom hooks
│   │   ├── useLocalStorage.js
│   │   └── useTruckData.js
│   │
│   ├── utils/              # Utility functions
│   │   ├── calculations.js
│   │   ├── validation.js
│   │   └── exportUtils.js
│   │
│   ├── constants/          # Costanti app
│   │   └── index.js
│   │
│   ├── App.jsx             # Componente principale
│   ├── index.jsx           # Entry point
│   └── index.css           # Stili globali
│
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🎯 Come Usare l'App

### 1. **Dashboard**
- Visualizza statistiche generali (KM, ore, viaggi)
- Vedi gli ultimi 5 viaggi registrati
- Controlla i dati del tuo camion

### 2. **Nuovo Viaggio**
- Compila il form con tutti i dettagli del viaggio
- Campi obbligatori: Data, Luogo partenza/arrivo, KM, Orari
- I KM totali si calcolano automaticamente
- Seleziona opzioni ADR e Trasferta se necessario

### 3. **Storico**
- Vedi tutti i viaggi registrati
- Usa i filtri per trovare viaggi specifici
- Modifica o cancella viaggi esistenti
- Esporta in CSV per analisi esterne

### 4. **Impostazioni**
- Carica una foto del tuo camion
- Salva modello e targa (verranno precompilati nei nuovi viaggi)
- Esporta backup JSON di tutti i dati
- Importa backup precedenti

---

## 📊 Funzionalità Dettagliate

### Calcoli Automatici
- **KM Totali**: Differenza tra KM arrivo e partenza
- **Ore di Guida**: Calcolo automatico tra orari (gestisce mezzanotte)
- **Statistiche Globali**: Somma di tutti i viaggi registrati

### Validazioni
- Controllo campi obbligatori
- Validazione KM (arrivo > partenza)
- Validazione formati (targa, orari)
- Feedback visivi per errori

### Backup & Sicurezza
- Backup automatico giornaliero
- Export manuale in JSON
- Import backup precedenti
- Tutti i dati salvati in localStorage

---

## 🚀 Build per Produzione

```bash
npm run build
# oppure
yarn build
```

Il comando creerà una cartella `build/` con i file ottimizzati per la produzione.

---

## 🌐 Deploy

### Vercel (Consigliato)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Push su GitHub
2. Collega repository su Netlify
3. Build command: `npm run build`
4. Publish directory: `build`

### Altri Hosting
L'app è completamente statica e può essere hostata su:
- GitHub Pages
- Firebase Hosting
- AWS S3
- Cloudflare Pages

---

## 🔧 Configurazione Avanzata

### Personalizzare i Colori
Modifica `tailwind.config.js` per cambiare lo schema colori:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#f97316', // Arancione
      secondary: '#3b82f6', // Blu
    }
  }
}
```

### Aggiungere Nuove Funzionalità
1. Crea componente in `src/components/`
2. Aggiungi logica in `src/hooks/useTruckData.js`
3. Aggiorna `src/App.jsx` per integrare

---

## 🐛 Troubleshooting

### L'app non parte
```bash
# Pulisci node_modules e reinstalla
rm -rf node_modules package-lock.json
npm install
npm start
```

### I dati non si salvano
- Controlla che localStorage sia abilitato nel browser
- Verifica che non sia in modalità incognito
- Controlla la console per errori

### Problemi di styling
```bash
# Rigenera CSS di Tailwind
npm run build:css
```

---

## 📝 To-Do / Roadmap

- [ ] Statistiche mensili/annuali
- [ ] Export PDF dei viaggi
- [ ] Grafici avanzati (React-Chartjs)
- [ ] Sincronizzazione cloud (Firebase)
- [ ] Multi-camion support
- [ ] App mobile nativa (React Native)
- [ ] Notifiche manutenzione
- [ ] Integrazione GPS

---

## 🤝 Contribuire

Contributi, issues e feature requests sono benvenuti!

1. Fork il progetto
2. Crea un branch (`git checkout -b feature/AmazingFeature`)
3. Commit le modifiche (`git commit -m 'Add AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

---

## 📄 Licenza

Questo progetto è distribuito sotto licenza MIT. Vedi `LICENSE` per maggiori informazioni.

---

## 👤 Autore

**TruckLog Pro Team**

- GitHub: [@tuousername](https://github.com/tuousername)

---

## ⭐ Supporto

Se ti piace questo progetto, lascia una stella su GitHub! ⭐

---

## 📸 Screenshots

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Nuovo Viaggio
![Nuovo Viaggio](docs/screenshots/new-entry.png)

### Storico
![Storico](docs/screenshots/history.png)

---

**Made with ❤️ for truck drivers**