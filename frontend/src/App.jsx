// import React, { useState } from 'react';
// import RegistrationForm from './components/RegistrationForm';
// import QRCodeDisplay from './components/QRCodeDisplay';
// import QRScanner from './components/QRScanner';
// import './styles/main.css';

// function App() {
//   const [currentView, setCurrentView] = useState('register');
//   const [registrationData, setRegistrationData] = useState(null);

//   const handleRegistrationSuccess = (data) => {
//     setRegistrationData(data);
//     setCurrentView('qr-display');
//   };

//   const renderNavigation = () => (
//     <nav className="nav-bar">
//       <div className="nav-container">
//         <h1 className="nav-title">🎯 Event Attendance System</h1>
//         <div className="nav-buttons">
//           <button 
//             className={`nav-btn ${currentView === 'register' ? 'active' : ''}`}
//             onClick={() => setCurrentView('register')}
//           >
//             📝 Register
//           </button>
//           <button 
//             className={`nav-btn ${currentView === 'scanner' ? 'active' : ''}`}
//             onClick={() => setCurrentView('scanner')}
//           >
//             📱 Scan QR
//           </button>
//           <button 
//             className="nav-btn export-btn"
//             onClick={() => window.open('http://localhost:5000/api/participants/export', '_blank')}
//           >
//             📊 Export Data
//           </button>
//         </div>
//       </div>
//     </nav>
//   );

//   const renderContent = () => {
//     switch (currentView) {
//       case 'register':
//         return <RegistrationForm onSuccess={handleRegistrationSuccess} />;
//       case 'qr-display':
//         return (
//           <QRCodeDisplay 
//             data={registrationData} 
//             onBack={() => setCurrentView('register')}
//           />
//         );
//       case 'scanner':
//         return <QRScanner />;
//       default:
//         return <RegistrationForm onSuccess={handleRegistrationSuccess} />;
//     }
//   };

//   return (
//     <div className="app">
//       {renderNavigation()}
//       <main className="main-content">
//         {renderContent()}
//       </main>
//     </div>
//   );
// }

// export default App;




import React, { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import QRCodeDisplay from './components/QRCodeDisplay';
import QRScanner from './components/QRScanner';
import './styles/main.css';

function App() {
  const [currentView, setCurrentView] = useState('register');
  const [registrationData, setRegistrationData] = useState(null);

  // 🔑 Use env var for API base
  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

  const handleRegistrationSuccess = (data) => {
    setRegistrationData(data);
    setCurrentView('qr-display');
  };

  const renderNavigation = () => (
    <nav className="nav-bar">
      <div className="nav-container">
        <h1 className="nav-title">🎯 Event Attendance System</h1>
        <div className="nav-buttons">
          <button 
            className={`nav-btn ${currentView === 'register' ? 'active' : ''}`}
            onClick={() => setCurrentView('register')}
          >
            📝 Register
          </button>
          <button 
            className={`nav-btn ${currentView === 'scanner' ? 'active' : ''}`}
            onClick={() => setCurrentView('scanner')}
          >
            📱 Scan QR
          </button>
          <button 
            className="nav-btn export-btn"
            onClick={() => window.open(`${API_BASE}/api/participants/export`, '_blank')}
          >
            📊 Export Data
          </button>
        </div>
      </div>
    </nav>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'register':
        return <RegistrationForm onSuccess={handleRegistrationSuccess} />;
      case 'qr-display':
        return (
          <QRCodeDisplay 
            data={registrationData} 
            onBack={() => setCurrentView('register')}
          />
        );
      case 'scanner':
        return <QRScanner />;
      default:
        return <RegistrationForm onSuccess={handleRegistrationSuccess} />;
    }
  };

  return (
    <div className="app">
      {renderNavigation()}
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
