// src/components/SignUp.tsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API } from "../App";
import GoogleLogin from "./GoogleLogin";
import Captcha from "./captha";

// Define API response type
interface ApiResponse {
  message?: string;
  error?: string;
  exists?: boolean;
}

const SignUp: React.FC = () => {
  const [username, setUsername] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [flagUrl, setFlagUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const navigate = useNavigate();

  // ✅ Captcha verification callback
  const handleCaptchaVerify = (token: string | null) => {
    setCaptchaToken(token);
  };

  // ✅ Get user country code from IP
  useEffect(() => {
    const getCountry = async () => {
      try {
        const res = await axios.get("https://ipapi.co/json/");
        const code = res.data.country_code;
        setCountryCode(code);
        setFlagUrl(`https://flagcdn.com/w80/${code.toLowerCase()}.png`);
      } catch (err) {
        console.error("Failed to get country info");
      }
    };
    getCountry();
  }, []);

  const checkUsernameExists = async (): Promise<boolean> => {
    try {
      const response = await axios.post<ApiResponse>(
        `${API}/api/youtube/check-youtube-username`,
        { username }
      );
      return response.data.exists ?? false;
    } catch (err) {
      setError("Failed to verify username. Please try again.");
      return false;
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // ✅ start loading

    if (!captchaToken) {
      setError("Please complete the captcha.");
      return;
    }

    if (!username.startsWith("@")) {
      return setError("Username must start with '@'");
    }

    if (password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }

    const usernameExists = await checkUsernameExists();
    if (!usernameExists) {
      return setError("YouTube channel with this username not found.");
    }

    try {
      setError("");
      setSuccess("");

      // ✅ Get referral code if exists
      const referredBy = localStorage.getItem("referredBy");

      const requestData: Record<string, any> = {
        username,
        name,
        email,
        password,
        country: countryCode,
        flag: flagUrl,
      };

      if (referredBy) {
        requestData.referredBy = referredBy;
      }

      const response = await axios.post<ApiResponse>(
        `${API}/api/auth/signup`,
        requestData
      );

      if (response.data.message) {
        setSuccess(response.data.message);
      }

      const safeUser = { name, email, username, country: countryCode };
      localStorage.setItem("user", JSON.stringify(safeUser));

      // Reset form
      setUsername("");
      setName("");
      setEmail("");
      setPassword("");

      localStorage.removeItem("referredBy");

      navigate("/verifyemail");
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.error || "Signup failed. Please try again.";

      if (errorMsg === "Email signed up but not yet verified") {
        navigate("/verifyemail");
      } else if (
        errorMsg === "Email signed up as affiliate but not yet verified"
      ) {
        navigate("/verifyemail?affiliate=true");
      } else {
        setError(errorMsg);
      }
    } finally {
    setLoading(false); // ✅ stop loading
  }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center">Sign Up</h2>
      <form onSubmit={handleSignUp}>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}

        <div className="form-group mb-3">
          <label>Username Youtube Channel</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="@example"
          />
        </div>

        <div className="form-group mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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

        {/* Captcha centered above signup button */}
        <div className="mb-3 d-flex justify-content-center">
          <Captcha onVerify={handleCaptchaVerify} />
        </div>

       <button 
  type="submit" 
  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
  disabled={loading} // disable during signup
  >
  {loading ? (
    <>
      Signing up <span className="dot-wave"><span></span><span></span><span></span></span>
    </>
    ) : (
      "Sign Up"
     )}
    </button>


        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Login here</Link>
        </p>

        <p className="text-center mt-3">Or</p>

        <GoogleLogin /> {/* ← Google login module */}
      </form>
    </div>
  );
};

export default SignUp;
