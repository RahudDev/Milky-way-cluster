import React, { useState } from 'react';
import axios from 'axios';
import { API } from '../App';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
     setLoading(true); // ✅ start loading

    try {
      const res = await axios.post(`${API}/api/auth/forgot-password`, { email });
      setMessage(res.data.message);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong.');
    } finally {
    setLoading(false); // ✅ stop loading
  }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h3>Forgot Password</h3>
      <form onSubmit={handleSubmit}>
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="form-group mb-3">
          <label>Email Address</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button 
  type="submit" 
  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
  disabled={loading} // disable while processing
>
  {loading ? (
    <>
      Sending <span className="dot-wave"><span></span><span></span><span></span></span>
    </>
  ) : (
    "Send Reset Link"
  )}
   </button>

      </form>
    </div>
  );
};

export default ForgotPassword;
