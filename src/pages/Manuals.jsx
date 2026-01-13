import React from 'react';
import { BookOpen, Download, Eye } from 'lucide-react';

const Manuals = () => {
  const manuals = [
    {
      title: 'Proces nabídky nemovitosti',
      description: 'Kompletní průvodce zpracováním nové nabídky od prvního kontaktu po zveřejnění inzerátu.',
      lastUpdated: '15.12.2025',
      category: 'Prodej',
      pages: 12
    },
    {
      title: 'Realizace prohlídky nemovitosti',
      description: 'Metodika profesionální prohlídky s potenciálními klienty včetně check-listu.',
      lastUpdated: '08.01.2026',
      category: 'Obecné',
      pages: 8
    },
    {
      title: 'Uzavírání smluv o zprostředkování',
      description: 'Postup při vyjednávání a uzavírání smlouvy, vysvětlení všech článků.',
      lastUpdated: '22.11.2025',
      category: 'Právní',
      pages: 15
    },
    {
      title: 'Proces pronájmu nemovitosti',
      description: 'Krok za krokem průvodce zpracováním poptávky po pronájmu, včetně výběru nájemníků.',
      lastUpdated: '10.01.2026',
      category: 'Pronájem',
      pages: 10
    },
    {
      title: 'Marketingová strategie',
      description: 'Návod na efektivní propagaci nemovitostí na sociálních sítích a inzertních portálech.',
      lastUpdated: '05.12.2025',
      category: 'Marketing',
      pages: 18
    },
    {
      title: 'Oceňování nemovitostí',
      description: 'Metodika tržního oceňování nemovitostí s praktickými příklady a kalkulacemi.',
      lastUpdated: '28.12.2025',
      category: 'Finance',
      pages: 20
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Manuály procesů</h1>
        <p className="page-subtitle">Procesní dokumentace pro zaměstnance</p>
      </div>

      <div className="grid grid-2">
        {manuals.map((manual, index) => (
          <div key={index} className="card">
            <div className="card-icon">
              <BookOpen size={24} />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <span className="badge badge-gold">{manual.category}</span>
            </div>
            <h3 className="card-title">{manual.title}</h3>
            <p className="card-description">{manual.description}</p>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-gray)',
              fontSize: '13px',
              color: 'var(--text-gray)'
            }}>
              <span>{manual.pages} stran</span>
              <span>Aktualizováno {manual.lastUpdated}</span>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              marginTop: '16px' 
            }}>
              <button className="btn btn-primary" style={{ flex: 1, padding: '10px' }}>
                <Eye size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                Zobrazit
              </button>
              <button className="btn btn-secondary" style={{ padding: '10px 16px' }}>
                <Download size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Manuals;
