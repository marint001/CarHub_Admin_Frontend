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

const Sidebar = forwardRef(({ sidebarOpen, setSidebarOpen }, ref) => {
  const { logout } = useAuth();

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
      className={`sidebar ${sidebarOpen ? 'open' : ''}`}
    >
      {/* Sidebar Header with Hamburger Icon replacing Admin badge */}
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <FaCar className="brand-icon" />
          <span className="brand-text">CarHUB</span>
          {/* Hamburger button toggles sidebar */}
          <button 
            className="sidebar-toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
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
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={logout} className="logout-btn">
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