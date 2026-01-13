import React from 'react';
import { FileText, Edit3 } from 'lucide-react';

const Documents = () => {
  const documents = [
    {
      title: 'Smlouva o zprostředkování - Prodej',
      description: 'Standardní smlouva pro zprostředkování prodeje nemovitosti',
      type: 'Smlouva',
      fillTime: '15 min'
    },
    {
      title: 'Smlouva o zprostředkování - Pronájem',
      description: 'Standardní smlouva pro zprostředkování pronájmu nemovitosti',
      type: 'Smlouva',
      fillTime: '12 min'
    },
    {
      title: 'Dotazník pro nájemníky',
      description: 'Formulář pro zjištění preferencí a platební schopnosti potenciálních nájemníků',
      type: 'Formulář',
      fillTime: '8 min'
    },
    {
      title: 'Rezervační smlouva',
      description: 'Smlouva o rezervaci nemovitosti s finančním závazkem',
      type: 'Smlouva',
      fillTime: '10 min'
    },
    {
      title: 'Zadání kupní smlouvy pro advokáta',
      description: 'Strukturovaný formulář s údaji potřebnými pro vypracování kupní smlouvy',
      type: 'Formulář',
      fillTime: '20 min'
    },
    {
      title: 'Předávací protokol nemovitosti',
      description: 'Protokol o předání nemovitosti včetně stavu měřičů a klíčů',
      type: 'Protokol',
      fillTime: '15 min'
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Dokumenty a formuláře</h1>
        <p className="page-subtitle">Vyplnitelné šablony a formuláře pro běžnou práci</p>
      </div>

      <div className="grid grid-3">
        {documents.map((doc, index) => (
          <div key={index} className="card">
            <div className="card-icon">
              <FileText size={24} />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <span className="badge badge-gold">{doc.type}</span>
            </div>
            <h3 className="card-title">{doc.title}</h3>
            <p className="card-description">{doc.description}</p>
            
            <div style={{ 
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-gray)',
              fontSize: '13px',
              color: 'var(--text-gray)'
            }}>
              ⏱️ Čas vyplnění: {doc.fillTime}
            </div>

            <button className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
              <Edit3 size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Vyplnit formulář
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Documents;
