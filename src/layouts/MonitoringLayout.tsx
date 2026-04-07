import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, FileText, ShoppingCart, ArrowLeftRight } from 'lucide-react';
import './layout.css';

export function MonitoringLayout() {
  const navItems = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { to: '/companies', icon: <Building2 size={20} />, label: 'Companies' },
    { to: '/users', icon: <Users size={20} />, label: 'Users' },
    { to: '/bonds', icon: <FileText size={20} />, label: 'Bonds' },
    { to: '/orders', icon: <ShoppingCart size={20} />, label: 'Orders' },
    { to: '/transactions', icon: <ArrowLeftRight size={20} />, label: 'Transactions' },
  ];

  return (
    <div className="layout-container">
      <aside className="sidebar glass-panel">
        <div className="sidebar-header">
          <h2>Monitor POC</h2>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
