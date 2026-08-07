import React, { forwardRef } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaCar,
  FaTachometerAlt,
  FaUsers,
  FaCog,
  FaSignOutAlt,
  FaEnvelope,
  FaChartLine,
  FaShieldAlt,
  FaBell,
  FaBars  // Changed from FaTimes to FaBars
} from 'react-icons/fa';
import { useAuth } from '../../../context/AuthContext';

const Sidebar = forwardRef(({ sidebarOpen, setSidebarOpen, isDesktop }, ref) => {
  const { logout } = useAuth();
  const sidebarInteractive = sidebarOpen || isDesktop;

  const menuItems = [
    { path: '/admin/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/admin/cars', icon: <FaCar />, label: 'Cars' },
    { path: '/admin/leads', icon: <FaEnvelope />, label: 'Leads' },
    { path: '/admin/reports', icon: <FaChartLine />, label: 'Reports' },
    { path: '/admin/notifications', icon: <FaBell />, label: 'Notifications' },
    { path: '/admin/settings', icon: <FaCog />, label: 'Settings' },
  ];

  return (
    <aside 
      ref={ref}
      id="admin-sidebar"
      className={`sidebar ${sidebarOpen ? 'open' : ''}`}
      aria-hidden={!sidebarInteractive}
    >
      {/* Sidebar Header with Hamburger Icon replacing Admin badge */}
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <FaCar className="brand-icon" />
          <span className="brand-text">CarHUB</span>
          {/* Hamburger button toggles sidebar */}
          <button 
            type="button"
            className="sidebar-toggle-btn"
            onClick={() => setSidebarOpen((isOpen) => !isOpen)}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-controls="admin-sidebar"
            aria-expanded={sidebarOpen}
            title="Close sidebar"
            tabIndex={sidebarOpen ? 0 : -1}
          >
            <FaBars />
          </button>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            tabIndex={sidebarInteractive ? 0 : -1}
            aria-label={item.label}
            title={!sidebarOpen && isDesktop ? item.label : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          onClick={logout}
          className="logout-btn"
          tabIndex={sidebarInteractive ? 0 : -1}
          aria-label="Logout"
          title={!sidebarOpen && isDesktop ? 'Logout' : undefined}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
        <div className="secure-badge">
          <FaShieldAlt />
          <span>Secure Session</span>
        </div>
      </div>
    </aside>
  );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;
