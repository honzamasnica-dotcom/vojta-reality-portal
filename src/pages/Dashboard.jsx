import React from 'react';
import { TrendingUp, FileText, Briefcase, Users, Clock, CheckCircle } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { 
      icon: Briefcase, 
      label: 'Aktivní případy', 
      value: '24', 
      change: '+3 tento týden',
      color: 'gold'
    },
    { 
      icon: CheckCircle, 
      label: 'Uzavřené případy', 
      value: '18', 
      change: 'Tento měsíc',
      color: 'green'
    },
    { 
      icon: FileText, 
      label: 'Dokumenty', 
      value: '156', 
      change: 'Celkem v systému',
      color: 'blue'
    },
    { 
      icon: Users, 
      label: 'Aktivní makléři', 
      value: '8', 
      change: 'Online právě teď',
      color: 'purple'
    },
  ];

  const recentActivity = [
    { 
      type: 'case', 
      title: 'Nový případ - Pronájem', 
      detail: 'Jiráskova 25, Olomouc',
      time: 'Před 15 minutami',
      user: 'Jan Novák'
    },
    { 
      type: 'document', 
      title: 'Smlouva podepsána', 
      detail: 'Rezervační smlouva - Hrnčířská 8',
      time: 'Před 2 hodinami',
      user: 'Petra Svobodová'
    },
    { 
      type: 'case', 
      title: 'Případ uzavřen', 
      detail: 'Prodej - Wolkerova 32',
      time: 'Před 5 hodinami',
      user: 'Martin Dvořák'
    },
    { 
      type: 'document', 
      title: 'Nový formulář vyplněn', 
      detail: 'Dotazník pro nájemníky',
      time: 'Dnes v 9:30',
      user: 'Eva Nováková'
    },
  ];

  const quickActions = [
    { icon: Briefcase, label: 'Nový případ', action: 'cases' },
    { icon: FileText, label: 'Vyplnit formulář', action: 'documents' },
    { icon: Users, label: 'Kontakty', action: 'internal' },
    { icon: TrendingUp, label: 'Statistiky', action: 'stats' },
  ];

  return (
    <div className="page dashboard">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Přehled klíčových informací a aktivit</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card stat-${stat.color}`}>
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-change">{stat.change}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h2 className="section-title">Rychlé akce</h2>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button key={index} className="quick-action-card">
                <div className="card-icon">
                  <Icon size={24} />
                </div>
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-section">
        <h2 className="section-title">Poslední aktivita</h2>
        <div className="activity-list">
          {recentActivity.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon">
                {activity.type === 'case' ? <Briefcase size={20} /> : <FileText size={20} />}
              </div>
              <div className="activity-content">
                <div className="activity-title">{activity.title}</div>
                <div className="activity-detail">{activity.detail}</div>
              </div>
              <div className="activity-meta">
                <div className="activity-time">
                  <Clock size={14} />
                  {activity.time}
                </div>
                <div className="activity-user">{activity.user}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
