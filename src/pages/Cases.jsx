import React, { useState } from 'react';
import { Home, User, Calendar, DollarSign, FileText, Receipt, X, Filter } from 'lucide-react';
import './Cases.css';

const Cases = () => {
  const [selectedCase, setSelectedCase] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const mockCases = [
    {
      id: 1,
      type: 'sale',
      address: 'Jiráskova 25',
      city: 'Olomouc',
      client: 'Pavel Procházka',
      price: '4 500 000 Kč',
      status: 'V jednání',
      date: '10.01.2026',
      agent: 'Jan Novák',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400',
      description: 'Moderní rodinný dům 5+1 s garáží a zahradou',
      area: '180 m²',
      rooms: '5+1',
      costs: '125 000 Kč',
      documents: ['Smlouva o zprostředkování', 'Výpis z katastru', 'Energetický štítek']
    },
    {
      id: 2,
      type: 'rent',
      address: 'Hrnčířská 8',
      city: 'Olomouc',
      client: 'Marie Svobodová',
      price: '18 000 Kč/měs',
      status: 'Nová poptávka',
      date: '12.01.2026',
      agent: 'Petra Dvořáková',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      description: 'Prostorný byt 3+1 v centru města',
      area: '85 m²',
      rooms: '3+1',
      costs: '8 500 Kč',
      documents: ['Smlouva o pronájmu', 'Předávací protokol']
    },
    {
      id: 3,
      type: 'sale',
      address: 'Wolkerova 32',
      city: 'Olomouc',
      client: 'Tomáš Novotný',
      price: '6 200 000 Kč',
      status: 'Prohlídky',
      date: '05.01.2026',
      agent: 'Martin Černý',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
      description: 'Luxusní vila s bazénem a panoramatickým výhledem',
      area: '250 m²',
      rooms: '6+kk',
      costs: '180 000 Kč',
      documents: ['Smlouva o zprostředkování', 'Výpis z katastru', 'Technický posudek']
    },
    {
      id: 4,
      type: 'rent',
      address: 'Denisova 15',
      city: 'Olomouc',
      client: 'Eva Kučerová',
      price: '12 000 Kč/měs',
      status: 'V jednání',
      date: '08.01.2026',
      agent: 'Jan Novák',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
      description: 'Moderní byt 2+kk po kompletní rekonstrukci',
      area: '55 m²',
      rooms: '2+kk',
      costs: '5 200 Kč',
      documents: ['Smlouva o pronájmu', 'Dotazník nájemníka']
    },
    {
      id: 5,
      type: 'sale',
      address: 'Tylova 42',
      city: 'Olomouc',
      client: 'Lucie Malá',
      price: '3 800 000 Kč',
      status: 'Uzavřeno',
      date: '20.12.2025',
      agent: 'Petra Dvořáková',
      image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=400',
      description: 'Cihlový rodinný dům se zahradou',
      area: '145 m²',
      rooms: '4+1',
      costs: '95 000 Kč',
      documents: ['Smlouva o zprostředkování', 'Výpis z katastru', 'Kupní smlouva']
    },
    {
      id: 6,
      type: 'rent',
      address: 'Kosmonautů 8',
      city: 'Olomouc',
      client: 'Petr Veselý',
      price: '22 000 Kč/měs',
      status: 'Prohlídky',
      date: '11.01.2026',
      agent: 'Martin Černý',
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0b1e1e?w=400',
      description: 'Loftový byt 4+kk s terasou',
      area: '110 m²',
      rooms: '4+kk',
      costs: '12 500 Kč',
      documents: ['Smlouva o pronájmu', 'Předávací protokol', 'Revize']
    },
  ];

  const filteredCases = mockCases
    .filter(c => filterType === 'all' || c.type === filterType)
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'price') {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceB - priceA;
      }
      return 0;
    });

  const CaseModal = ({ caseData, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal case-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>{caseData.address}, {caseData.city}</h2>
            <span className={`badge ${caseData.type === 'sale' ? 'badge-sale' : 'badge-rent'}`}>
              {caseData.type === 'sale' ? 'Prodej' : 'Pronájem'}
            </span>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <div className="case-modal-image">
            <img src={caseData.image} alt={caseData.address} />
          </div>

          <div className="case-modal-section">
            <h3>Základní informace</h3>
            <div className="case-modal-grid">
              <div className="case-modal-item">
                <Home size={20} />
                <div>
                  <div className="label">Dispozice</div>
                  <div className="value">{caseData.rooms}</div>
                </div>
              </div>
              <div className="case-modal-item">
                <DollarSign size={20} />
                <div>
                  <div className="label">Cena</div>
                  <div className="value">{caseData.price}</div>
                </div>
              </div>
              <div className="case-modal-item">
                <User size={20} />
                <div>
                  <div className="label">Klient</div>
                  <div className="value">{caseData.client}</div>
                </div>
              </div>
              <div className="case-modal-item">
                <Calendar size={20} />
                <div>
                  <div className="label">Datum zahájení</div>
                  <div className="value">{caseData.date}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="case-modal-section">
            <h3>Popis</h3>
            <p>{caseData.description}</p>
            <div style={{ display: 'flex', gap: '24px', marginTop: '12px' }}>
              <div><strong>Plocha:</strong> {caseData.area}</div>
              <div><strong>Stav:</strong> {caseData.status}</div>
              <div><strong>Makléř:</strong> {caseData.agent}</div>
            </div>
          </div>

          <div className="case-modal-section">
            <h3><Receipt size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />Náklady</h3>
            <div className="cost-box">
              <div>Celkové náklady na případ</div>
              <div className="cost-value">{caseData.costs}</div>
            </div>
            <div className="cost-items">
              <div className="cost-item">
                <span>Fotografie a 3D sken</span>
                <span>8 500 Kč</span>
              </div>
              <div className="cost-item">
                <span>Marketing (FB, Google Ads)</span>
                <span>15 000 Kč</span>
              </div>
              <div className="cost-item">
                <span>Právní služby</span>
                <span>12 500 Kč</span>
              </div>
            </div>
            <button className="btn btn-secondary" style={{ width: '100%', marginTop: '12px' }}>
              <Receipt size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Přidat fakturu (Mock)
            </button>
          </div>

          <div className="case-modal-section">
            <h3><FileText size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />Dokumenty</h3>
            <div className="documents-list">
              {caseData.documents.map((doc, idx) => (
                <div key={idx} className="document-item">
                  <FileText size={18} />
                  <span>{doc}</span>
                  <span className="document-source">Google Drive</span>
                </div>
              ))}
            </div>
            <button className="btn btn-secondary" style={{ width: '100%', marginTop: '12px' }}>
              Nahrát dokument (Mock)
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Případy</h1>
        <p className="page-subtitle">Správa pronájmů a prodejů nemovitostí</p>
      </div>

      {/* Filters */}
      <div className="cases-filters">
        <div className="filter-group">
          <Filter size={18} />
          <label>Typ:</label>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">Všechny</option>
            <option value="sale">Prodej</option>
            <option value="rent">Pronájem</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Řadit podle:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Data</option>
            <option value="price">Ceny</option>
          </select>
        </div>
      </div>

      {/* Cases Grid */}
      <div className="cases-grid">
        {filteredCases.map((caseItem) => (
          <div 
            key={caseItem.id} 
            className="case-card"
            onClick={() => setSelectedCase(caseItem)}
          >
            <div className="case-image">
              <img src={caseItem.image} alt={caseItem.address} />
              <span className={`case-type-badge ${caseItem.type}`}>
                {caseItem.type === 'sale' ? 'Prodej' : 'Pronájem'}
              </span>
            </div>
            <div className="case-content">
              <h3 className="case-title">{caseItem.address}</h3>
              <p className="case-subtitle">{caseItem.city}</p>
              
              <div className="case-details">
                <div className="case-detail-item">
                  <Home size={16} />
                  <span>{caseItem.rooms}</span>
                </div>
                <div className="case-detail-item">
                  <span>{caseItem.area}</span>
                </div>
              </div>

              <div className="case-price">{caseItem.price}</div>

              <div className="case-footer">
                <div className="case-status">{caseItem.status}</div>
                <div className="case-agent">{caseItem.agent}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedCase && (
        <CaseModal caseData={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </div>
  );
};

export default Cases;
