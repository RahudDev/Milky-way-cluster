import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './header.css';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme !== 'light'; // Default to dark mode
  });

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const messengerLink = isMobile
    ? "https://m.me/milkywayclusters"
    : "https://m.me/27591365487176004";

  const [isAffiliate, setIsAffiliate] = useState(false);

  // ✅ Check localStorage for affiliate status on mount
  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.affiliate === true) {
        setIsAffiliate(true);
      }
    } catch (e) {
      console.error('Error parsing user from localStorage:', e);
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode((prevMode) => {
      const newMode = !prevMode;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleServicesClick = () => {
    setServicesDropdownOpen(!servicesDropdownOpen);
  };

  const closeDropdown = () => {
    setServicesDropdownOpen(false);
  };

  // Platform services data
  const platformServices = [
    { name: 'YouTube', path: '/services/youtube' },
    { name: 'Instagram', path: '/services/instagram' },
    { name: 'TikTok', path: '/services/tiktok' },
    { name: 'Discord', path: '/services/discord' },
    { name: 'X/Twitter', path: '/services/x-twitter' },
    { name: 'Facebook', path: '/services/facebook' },
    { name: 'Telegram', path: '/services/telegram' },
    { name: 'Play Store', path: '/services/play-store' },
    { name: 'Web Development', path: '/services/web-development' },
  ];

  // Dynamic styles that depend on darkMode - defined inside component
  const getDropdownStyle = (): React.CSSProperties => ({
    position: 'absolute',
    top: '100%',
    left: 0,
    backgroundColor: darkMode ? '#2d2d2d' : '#ffffff',
    minWidth: '180px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    borderRadius: '4px',
    border: `1px solid ${darkMode ? '#444' : '#ddd'}`,
    zIndex: 1002,
    overflow: 'hidden',
  });

  const getDropdownLinkStyle = (): React.CSSProperties => ({
    display: 'block',
    padding: '0.75rem 1rem',
    textDecoration: 'none',
    fontSize: '0.9rem',
    borderBottom: `1px solid ${darkMode ? '#444' : '#f0f0f0'}`,
    transition: 'background-color 0.2s',
    color: darkMode ? '#ffffff' : '#333333',
  });

  return (
    <>
      <header
        style={{
          height: '60px',
          borderBottom: '1px solid #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 1.5rem',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* Brand name - visible on desktop only */}
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }} className="brand-desktop">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {darkMode ? '🌙' : '🌞'}
          </button>
        </div>
        
        {/* Desktop Navigation - visible on desktop only */}
        <nav className="nav-links-desktop" style={{marginRight: '150px'}}>
          {isAffiliate && (
            <Link className="nav-milky" to="/affiliate-dashboard" style={linkStyle}>Affiliate Dashboard</Link>
          )}
          <Link className='nav-milky' to="/dashboard" style={linkStyle}>Home</Link>
          <Link className='nav-milky' to="/ai-milky" style={linkStyle}>AI Milky</Link>
          
          {/* Services Dropdown */}
          <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
            <button
              className='nav-milky'
              onClick={handleServicesClick}
              style={{
                ...linkStyle,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 'inherit',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              Services
              <span style={{ fontSize: '12px', transform: servicesDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                ▼
              </span>
            </button>
            
            {servicesDropdownOpen && (
              <div style={getDropdownStyle()}>
                {platformServices.map((service, index) => (
                  <Link
                    key={index}
                    to={service.path}
                    className='nav-milky'
                    style={getDropdownLinkStyle()}
                    onClick={closeDropdown}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = darkMode ? '#404040' : '#f5f5f5';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <Link className='nav-milky' to="/tips-tricks" style={linkStyle}>Tips & Tricks</Link>
          <a
            href={messengerLink}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-milky"
            style={linkStyle}
          >
            Message Us
          </a>
        </nav>

        {/* Hamburger Icon - Only visible on mobile */}
        <div
          onClick={toggleMenu}
          style={{
            display: 'none',
            flexDirection: 'column',
            cursor: 'pointer',
          }}
          className="hamburger-mobile"
        >
          <span style={barStyle}></span>
          <span style={barStyle}></span>
          <span style={barStyle}></span>
        </div>
      </header>

      {/* Overlay that blurs the background when menu is open */}
      {menuOpen && (
        <div 
          style={overlayStyle} 
          onClick={toggleMenu}
        ></div>
      )}

      {/* Left Side Slide-in Menu - Mobile only */}
      <div 
        style={{
          ...sideMenuStyle,
          transform: menuOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
        className="side-menu-mobile"
      >
        <div style={menuHeaderStyle}>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {darkMode ? '🌙' : '🌞'}
            </button>
          </div>
        </div>
        {isAffiliate && (
          <Link className="nav-milky" to="/affiliate-dashboard" onClick={toggleMenu} style={sideMenuLinkStyle}>Affiliate Dashboard</Link>
        )}
        <Link className='nav-milky' to="/dashboard" onClick={toggleMenu} style={sideMenuLinkStyle}>Home</Link>
        <Link className='nav-milky' to="/ai-milky" onClick={toggleMenu} style={sideMenuLinkStyle}>AI Milky</Link>
        
        {/* Mobile Services Section with Expandable List */}
        <div>
          <div
            onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
            style={{
              ...sideMenuLinkStyle,
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: servicesDropdownOpen ? (darkMode ? '#404040' : '#f0f0f0') : 'transparent'
            }}
          >
            Services
            <span style={{ 
              fontSize: '12px', 
              transform: servicesDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', 
              transition: 'transform 0.3s ease' 
            }}>
              ▼
            </span>
          </div>
          {/* Expandable dropdown with smooth animation */}
          <div 
            style={{
              maxHeight: servicesDropdownOpen ? `${platformServices.length * 50}px` : '0px',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-in-out',
              backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa'
            }}
          >
            {platformServices.map((service, index) => (
              <Link
                key={index}
                className='nav-milky'
                to={service.path}
                onClick={toggleMenu}
                style={{
                  display: 'block',
                  padding: '0.75rem 2.5rem',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 400,
                  borderBottom: `1px solid ${darkMode ? '#333' : '#e9ecef'}`,
                  color: darkMode ? '#cccccc' : '#555555',
                  transition: 'all 0.2s ease',
                  borderLeft: `3px solid ${darkMode ? '#555' : '#dee2e6'}`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = darkMode ? '#2d2d2d' : '#e9ecef';
                  e.currentTarget.style.borderLeftColor = darkMode ? '#666' : '#007bff';
                  e.currentTarget.style.paddingLeft = '2.8rem';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderLeftColor = darkMode ? '#555' : '#dee2e6';
                  e.currentTarget.style.paddingLeft = '2.5rem';
                }}
              >
                {service.name}
              </Link>
            ))}
          </div>
        </div>
        
        <Link className='nav-milky' to="/tips-tricks" onClick={toggleMenu} style={sideMenuLinkStyle}>Tips & Tricks</Link>
        <a
          href={messengerLink}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-milky"
          style={sideMenuLinkStyle}
        >
          Message Us
        </a>
      </div>

      {/* Responsive styles */}
      <style>
        {`
          @media (max-width: 768px) {
            .brand-desktop {
              display: none;
            }
            .nav-links-desktop {
              display: none;
            }
            .hamburger-mobile {
              display: flex !important;
            }
            header {
              justify-content: flex-start !important;
            }
          }
        `}
      </style>
    </>
  );
};

// Static styles defined outside component (no darkMode dependency)
const linkStyle: React.CSSProperties = {
  marginLeft: '1rem',
  textDecoration: 'none',
  fontWeight: 500,
};

const barStyle: React.CSSProperties = {
  width: '25px',
  height: '3px',
  backgroundColor: '#333',
  margin: '4px 0',
};

const sideMenuStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '50%', // Half page width on mobile
  height: '100vh',
  boxShadow: '2px 0 6px rgba(0,0,0,0.1)',
  display: 'flex',
  flexDirection: 'column',
  zIndex: 1001,
  transition: 'transform 0.3s ease',
  padding: '0 0 1rem 0',
};

const menuHeaderStyle: React.CSSProperties = {
  height: '60px',
  display: 'flex',
  alignItems: 'center',
  padding: '0 1.5rem',
  borderBottom: '1px solid #ddd',
  marginBottom: '1rem',
};

const sideMenuLinkStyle: React.CSSProperties = {
  padding: '0.75rem 1.5rem',
  textDecoration: 'none',
  fontWeight: 500,
  borderBottom: '1px solid #f0f0f0',
};

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0,0,0,0.3)',
  backdropFilter: 'blur(4px)',
  zIndex: 1000,
};

export default Header;