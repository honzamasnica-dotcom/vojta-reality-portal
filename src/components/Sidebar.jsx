import React from 'react';
import { Home, BookOpen, FileText, FolderOpen, Briefcase } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ currentPage, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'manuals', label: 'Manuály', icon: BookOpen },
    { id: 'documents', label: 'Dokumenty', icon: FileText },
    { id: 'internal', label: 'Interní dokumenty', icon: FolderOpen },
    { id: 'cases', label: 'Případy', icon: Briefcase },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">VR</div>
          <div className="logo-text">
            <div className="logo-title">Vojta Reality</div>
            <div className="logo-subtitle">Firemní Portál</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">JN</div>
          <div className="user-info">
            <div className="user-name">Jan Novák</div>
            <div className="user-role">Makléř</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
