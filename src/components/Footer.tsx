import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './footer.css'

const Footer: React.FC = () => {
  const navigate = useNavigate();

  // Helper to navigate and scroll top
  const handleClick = (path: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid #ddd',
        padding: '0.75rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontSize: '0.9rem',
        marginTop: 'auto',
        gap: '0.5rem',
      }}
    >
      <p style={{ margin: 0, color: '#6c757d' }}>
        © {new Date().getFullYear()} MilkyWayCluster. All rights reserved.
      </p>

      <nav aria-label="Footer navigation" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Google Play badge ABOVE list */}
        {/*<a
          href="https://play.google.com/store/apps/details?id=com.milkywaycluster.app"
          target="_blank"
          rel="noopener noreferrer"
          className="google-play-link"
        >
          <img
            src="/google-play-badge.png"
            alt="Get it on Google Play"
            className="google-play-badge"
          />
        </a> */}

        {/* Social Media Section */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
          <a
            href="https://facebook.com/milkywayclusters"
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              color: '#1877f2', 
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
            aria-label="Follow us on Facebook"
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="currentColor"
              style={{ flexShrink: 0 }}
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Follow Us
          </a>
        </div>

        {/* Footer links */}
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            gap: '1.5rem',
          }}
        >
          <li>
            <a
              href="/affiliate-program"
              onClick={handleClick('/affiliate-program')}
              style={{ color: '#007bff', textDecoration: 'none', cursor: 'pointer' }}
              aria-label="Partner with Us"
            >
              Partner with Us
            </a>
          </li>
          <li>
            <a
              href="/privacy"
              onClick={handleClick('/privacy')}
              style={{ color: '#007bff', textDecoration: 'none', cursor: 'pointer' }}
              aria-label="Privacy Policy"
            >
              Privacy Policy
            </a>
          </li>
          <li>
            <a
              href="/terms"
              onClick={handleClick('/terms')}
              style={{ color: '#007bff', textDecoration: 'none', cursor: 'pointer' }}
              aria-label="Terms of Service"
            >
              Terms of Service
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;