import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Chatbot from './components/Chatbot';
import Dashboard from './pages/Dashboard';
import Manuals from './pages/Manuals';
import Documents from './pages/Documents';
import Internal from './pages/Internal';
import Cases from './pages/Cases';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'manuals':
        return <Manuals />;
      case 'documents':
        return <Documents />;
      case 'internal':
        return <Internal />;
      case 'cases':
        return <Cases />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="app-content">
        {renderPage()}
      </div>
      <Chatbot />
    </div>
  );
}

export default App;
