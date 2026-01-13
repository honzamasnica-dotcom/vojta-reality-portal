import React from 'react';
import { FolderOpen, Lock, Users, Calendar, DollarSign, Settings } from 'lucide-react';

const Internal = () => {
  const documents = [
    {
      title: 'Provozní řád kanceláře',
      description: 'Interní pravidla provozu, pracovní doba, povinnosti zaměstnanců',
      icon: Settings,
      access: 'Všichni zaměstnanci',
      lastUpdated: '01.01.2026'
    },
    {
      title: 'Ceník služeb a provize',
      description: 'Aktuální ceník služeb pro klienty a struktura provizí pro makléře',
      icon: DollarSign,
      access: 'Všichni makléři',
      lastUpdated: '15.12.2025'
    },
    {
      title: 'Kontakty partnerů',
      description: 'Seznam ověřených partnerů - právníci, odhadci, developeři, banky',
      icon: Users,
      access: 'Všichni zaměstnanci',
      lastUpdated: '10.01.2026'
    },
    {
      title: 'Personální dokumenty',
      description: 'Pracovní smlouvy, docházkové listy, žádosti o dovolenou',
      icon: Lock,
      access: 'Omezený přístup',
      lastUpdated: '20.12.2025'
    },
    {
      title: 'Kalendář akcí a školení',
      description: 'Plán firemních akcí, porad a odborných školení',
      icon: Calendar,
      access: 'Všichni zaměstnanci',
      lastUpdated: '08.01.2026'
    },
    {
      title: 'Marketing a šablony',
      description: 'Brand manuál, grafické šablony, šablony pro sociální sítě',
      icon: FolderOpen,
      access: 'Marketing & Makléři',
      lastUpdated: '05.01.2026'
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Interní dokumenty</h1>
        <p className="page-subtitle">Firemní dokumentace a interní materiály</p>
      </div>

      <div className="grid grid-2">
        {documents.map((doc, index) => {
          const Icon = doc.icon;
          return (
            <div key={index} className="card">
              <div className="card-icon">
                <Icon size={24} />
              </div>
              <h3 className="card-title">{doc.title}</h3>
              <p className="card-description">{doc.description}</p>
              
              <div style={{ 
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginTop: '16px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-gray)',
                fontSize: '13px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  color: 'var(--text-gray)'
                }}>
                  <span>🔐 {doc.access}</span>
                </div>
                <div style={{ 
                  color: 'var(--text-gray)'
                }}>
                  📅 Aktualizováno {doc.lastUpdated}
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                Otevřít dokument
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Internal;
