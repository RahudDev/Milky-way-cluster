import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../App";
import "./google-callback.css"; // Assuming you have some styles for the callback page

const GoogleCallback: React.FC = () => {
  const [loadingMessage, setLoadingMessage] = useState("Signing you in with Google...");
  const navigate = useNavigate();

  // ✅ Helper to fetch country & flag
  const getCountryAndFlag = async () => {
    try {
      const geo = await fetch("https://ipwhois.app/json/").then((res) => res.json());
      const country = geo.country_code || ""; // ISO Alpha-2 code
      const flag = country ? `https://flagcdn.com/w40/${country.toLowerCase()}.png` : "";
      return { country, flag };
    } catch (err) {
      console.error("Failed to get country info", err);
      return { country: "", flag: "" };
    }
  };

  // Process the Google OAuth token from URL
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("access_token")) {
      const params = new URLSearchParams(hash.replace("#", "?"));
      const accessToken = params.get("access_token");
      if (accessToken) {
        handleAccessTokenLogin(accessToken);
      } else {
        setLoadingMessage("No token found. Redirecting...");
        setTimeout(() => navigate("/login"), 2000);
      }
    } else {
      setLoadingMessage("Invalid callback. Redirecting...");
      setTimeout(() => navigate("/login"), 2000);
    }
  }, [navigate]);

  // ✅ Send token + country + flag to backend
  const handleAccessTokenLogin = async (token: string) => {
    try {
      setLoadingMessage("Verifying your Google account...");

      const { country, flag } = await getCountryAndFlag();

      const res = await fetch(`${API}/api/auth/google-token-sign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, country, flag }),
      });

      const data = await res.json();
      if (res.ok && data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));

        if (!data.user.isVerified) {
          setLoadingMessage("Please verify your email. Redirecting...");
          setTimeout(() => navigate("/verifyemail"), 2000);
        } else {
          setLoadingMessage("Login successful! Redirecting...");
          setTimeout(() => (window.location.href = "/"), 1500);
        }
      } else {
        setLoadingMessage(data.message || "Google login failed. Redirecting...");
        setTimeout(() => navigate("/login"), 2500);
      }
    } catch (err) {
      console.error("Google login error:", err);
      setLoadingMessage("Something went wrong. Redirecting...");
      setTimeout(() => navigate("/login"), 2500);
    }
  };

  return (
    <div className='loading-container-google align-items-center justify-content-center min-vh-100'>
      <div className="spinner-google"></div>
      <div className="loading-text-google">{loadingMessage}</div>
    </div>
  );
};

export default GoogleCallback;
