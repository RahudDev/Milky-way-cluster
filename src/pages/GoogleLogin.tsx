import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import { google_client_id } from '../config';

interface GoogleCredentialResponse {
  clientId?: string;
  credential: string;
  select_by?: string;
}

const GoogleLogin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [countryCode, setCountryCode] = useState('');
  const [flagUrl, setFlagUrl] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showFallback, setShowFallback] = useState(false);
  const navigate = useNavigate();

  // Fetch user country and flag
  useEffect(() => {
    const getCountry = async () => {
      try {
        const res = await axios.get('https://ipapi.co/json/');
        const code = res.data.country_code;
        setCountryCode(code);
        setFlagUrl(`https://flagcdn.com/w80/${code.toLowerCase()}.png`);
      } catch (err) {
        console.error('Failed to get country info', err);
      }
    };
    getCountry();
  }, []);

  // Load Google Identity Services script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initializeGoogleSignIn;
    document.head.appendChild(script);

    // If after 2s button is still missing, show fallback
    const timeout = setTimeout(() => {
      const btn = document.getElementById('googleSignInDiv');
      if (!btn || btn.childElementCount === 0) {
        setShowFallback(true);
      }
    }, 2000);

    return () => {
      clearTimeout(timeout);
      const existingScript = document.querySelector(
        'script[src="https://accounts.google.com/gsi/client"]'
      );
      if (existingScript) document.head.removeChild(existingScript);
    };
  }, []);

  const initializeGoogleSignIn = () => {
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: google_client_id,
        callback: handleCredentialResponse,
      });

      window.google.accounts.id.renderButton(
        document.getElementById('googleSignInDiv')!,
        { theme: 'filled_blue', size: 'large', width: '100%', text: 'continue_with' }
      );
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleCredentialResponse = async (response: GoogleCredentialResponse) => {
    setIsLoading(true);
    try {
      const referredBy = localStorage.getItem('referredBy');

      const res = await fetch(`${API}/api/auth/google-sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          credential: response.credential,
          country: countryCode,
          flag: flagUrl,
          ...(referredBy && { referredBy }),
        }),
      });

      const data = await res.json();
      console.log('Google login response:', data);
      localStorage.removeItem('referredBy');

      if (data.message?.toLowerCase().includes('verify')) {
        navigate('/verifyemail');
        return;
      }

      if (data.message?.toLowerCase().includes('email/password')) {
        showToast(data.message);
        return;
      }

      if (res.ok && data.token) {
        const safeUser = {
          name: data.user.name,
          email: data.user.email,
          country: data.user.country,
          flag: data.user.flag,
        };
        localStorage.setItem('user', JSON.stringify(safeUser));
        window.location.href = '/';
      } else {
        showToast(data.message || 'Google login failed');
      }

    } catch (err) {
      console.error('Google login error:', err);
      showToast('Google login error. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // 👉 Fallback: simple redirect-based OAuth flow
  const handleFallbackLogin = () => {
    const redirectUri = `${window.location.origin}/google-callback`;
    window.location.href = 
      `https://accounts.google.com/o/oauth2/v2/auth?client_id=${google_client_id}&redirect_uri=${redirectUri}&response_type=token&scope=email profile`;
  };

  return (
    <div className="mt-3 position-relative">
      <div className="d-flex justify-content-center">
        {!showFallback ? (
          <div id="googleSignInDiv"></div>
        ) : (
          <button 
            onClick={handleFallbackLogin} 
            className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
            style={{ maxWidth: '280px', borderRadius: '8px' }}
          >
            <img 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
              alt="Google logo" 
              style={{ width: '20px', marginRight: '8px' }} 
            />
            Continue with Google
          </button>
        )}
      </div>

      {isLoading && <p className="text-center mt-2">Authenticating with Google...</p>}

      {/* Toast */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#f44336',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          zIndex: 1000,
        }}>
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default GoogleLogin;
