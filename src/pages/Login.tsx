import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import GoogleLogin from './GoogleLogin';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  

 const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');
   setLoading(true); // ✅ start loader

  try {
    // Get user IP geolocation
    const getCountryAndFlag = async () => {
      try {
    const geo = await fetch('https://ipwhois.app/json/').then(res => res.json());
    const country = geo.country_code || ''; // ISO Alpha-2 code
    const flag = country ? `https://flagcdn.com/w40/${country.toLowerCase()}.png` : '';
    return { country, flag };
   } catch (err) {
    console.error('Failed to get country info', err);
    return { country: '', flag: '' };
    }
    };

// Example usage in login
const { country, flag } = await getCountryAndFlag();

    const response = await axios.post(`${API}/api/auth/login`, {
      email,
      password,
      country,
      flag
    });

    const user = response.data.user;

    if (!user.email || !user.uuid || !user.isVerified) {
      setError("Your account is not verified or missing required information.");
      return;
    }

    const safeUser: {
      name: string;
      email: string;
      username: string;
      affiliate?: boolean;
      referralLink?: string;
    } = {
      name: user.name,
      email: user.email,
      username: user.username,
    };

    // ✅ Only store affiliateData and affiliate flag if affiliator is true
    if (user.affiliateData?.affiliator === true  && user.referralLink) {
      safeUser.affiliate = true;
      safeUser.referralLink = user.referralLink;
      
    }

    localStorage.setItem('user', JSON.stringify(safeUser));
    localStorage.removeItem('referredBy');
    window.location.reload();
  } catch (err: any) {
    const errorMsg = err.response?.data?.error || 'Login failed. Please try again.';
    const isAffiliate = err.response?.data?.affiliate;

    // ✅ Redirect based on affiliate status if not verified
    if (
      errorMsg.includes('not yet verified') ||
      errorMsg.includes('not verified')
    ) {
      if (isAffiliate) {
        navigate('/verifyemail?affiliate=true');
      } else {
        navigate('/verifyemail');
      }
      return;
    }

    setError(errorMsg);
  }finally {
      setLoading(false); // ✅ stop loader
    }
};



  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2 className="text-center">Login</h2>
      <form onSubmit={handleLogin}>
        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <div className="form-group mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group mb-4">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

      <button 
  type="submit" 
  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
  disabled={loading} // disable button while logging in
>
  {loading ? (
    <>
      Logging in <span className="dot-wave"><span></span><span></span><span></span></span>
      </>
    ) : (
     "Login"
     )}
    </button>


         <p className="text-center mt-3">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <p className="text-center mt-3">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </p>

         <p className="text-center mt-3">
          Or
        </p>

        <GoogleLogin /> {/* ← Google login module */}
      </form>
    </div>
  );
};

export default Login;
