import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { FaBars } from 'react-icons/fa';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
  const [isDesktop, setIsDesktop] = useState(() => (
    typeof window === 'undefined' || window.innerWidth > 768
  ));
  const [sidebarOpen, setSidebarOpen] = useState(() => (
    typeof window === 'undefined' || window.innerWidth > 768
  ));

  const toggleSidebar = () => {
    setSidebarOpen((isOpen) => !isOpen);
  };

  // Close sidebar on ESC key
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [sidebarOpen]);

  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 769px)');
    const handleViewportChange = (event) => setIsDesktop(event.matches);

    setIsDesktop(desktopMedia.matches);
    desktopMedia.addEventListener('change', handleViewportChange);
    return () => desktopMedia.removeEventListener('change', handleViewportChange);
  }, []);

  return (
    <div className="layout-container">
      <Sidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        isDesktop={isDesktop}
      />

      {!sidebarOpen && (
        <button 
          type="button"
          className="floating-hamburger"
          onClick={toggleSidebar}
          aria-label="Open sidebar"
          aria-controls="admin-sidebar"
          aria-expanded="false"
          title="Open sidebar"
        >
          <FaBars />
        </button>
      )}
      
      <div className={`main-content-wrapper ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="main-content">
          <div className="page-content">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
