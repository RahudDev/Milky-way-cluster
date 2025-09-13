// src/components/Captcha.tsx
import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { recaptcha_site_key } from "../config";

interface CaptchaProps {
  onVerify: (token: string | null) => void;
}

const Captcha: React.FC<CaptchaProps> = ({ onVerify }) => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleChange = (token: string | null) => {
    onVerify(token);
  };

  return (
    <div className="captcha-container">
      <ReCAPTCHA
        ref={recaptchaRef}
        sitekey={recaptcha_site_key || ""}
        onChange={handleChange}
      />
    </div>
  );
};

export default Captcha;
