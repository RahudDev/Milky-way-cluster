import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { App as CapacitorApp } from '@capacitor/app';
import './App.css';
import AppRoutes from './routes/AppRoutes';
import { API_URL } from './config';
import Footer from './components/Footer';
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';

const API_MAIN = API_URL.split(',');
export const API = API_MAIN[1];

const App: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    let listener: any;

    CapacitorApp.addListener('appUrlOpen', (event) => {
      const url = event.url;
      if (url) {
        const parsedUrl = new URL(url);
        const pathname = parsedUrl.pathname;
        const token = parsedUrl.searchParams.get('token');
        const np_id = parsedUrl.searchParams.get('NP_id');
        const accessToken = parsedUrl.searchParams.get('access_token');

        // Handle deep link routes
        switch (pathname) {
          case '/confirm-email':
            if (token) navigate(`/confirm-email?token=${token}`);
            break;
          case '/reset-password':
            if (token) navigate(`/reset-password?token=${token}`);
            break;
          case '/completed':
            if (token) navigate(`/completed?token=${token}`);
            break;
          case '/completed-crypto':
            if (np_id) navigate(`/completed-crypto?NP_id=${np_id}`);
            break;
          case '/verifyemail':
            navigate('/verifyemail');
            break;
        case '/google-callback':
  let accessTokenFromHash = null;
  if (url.includes('#')) {
    const hashParams = new URLSearchParams(url.split('#')[1]);
    accessTokenFromHash = hashParams.get('access_token');
  }

  if (accessTokenFromHash) {
    navigate(`/google-callback#access_token=${accessTokenFromHash}`);
  } else {
    navigate('/login'); // fallback if no token
  }
  break;

          default:
            navigate('/'); // fallback to home
        }
      }
    }).then((res) => {
      listener = res;
    });

    return () => {
      if (listener && typeof listener.remove === 'function') {
        listener.remove();
      }
    };
  }, [navigate]);

  // Remove referralCode if user is logged in
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user && localStorage.getItem('referredBy')) {
      localStorage.removeItem('referredBy');
    }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
};

export default App;
