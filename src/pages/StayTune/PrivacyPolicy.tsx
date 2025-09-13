// src/pages/PrivacyPolicy.tsx
import React from "react";

const PrivacyPolicy: React.FC = () => {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem", lineHeight: 1.6 }}>
      <h1>📜 Privacy Policy for StayTune App</h1>
      <p><strong>Last updated:</strong> September 2025</p>

      <p>
        StayTune (“we”, “our”, or “us”) operates the StayTune mobile application (the “App”).
        This Privacy Policy explains how we handle user information and why certain permissions are required.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        We do not collect personally identifiable information unless you voluntarily provide it. 
        The App may access certain device features only for functionality:
      </p>
      <ul>
        <li>
          <strong>Internet & Network State (INTERNET, ACCESS_NETWORK_STATE)</strong> — Used to connect the app to online services.
        </li>
        <li>
          <strong>Storage (READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE)</strong> — Used to save and retrieve files within the app. 
          We do not access or upload your personal files.
        </li>
        <li>
          <strong>Microphone (RECORD_AUDIO)</strong> — Used only for features that require audio input. 
          Audio is processed locally and not stored or shared.
        </li>
        <li>
          <strong>Camera (CAMERA)</strong> — Used for screen or media features inside the app. 
          Images or video are not collected or transmitted without your consent.
        </li>
        <li>
          <strong>System Features (FOREGROUND_SERVICE, SYSTEM_ALERT_WINDOW, VIBRATE)</strong> — Used to support notifications, overlays, and in-app interactions.
        </li>
      </ul>

      <h2>2. How We Use Information</h2>
      <p>
        Permissions are only used for the app to function as intended. We do <strong>not</strong> sell, share, or misuse your data.
      </p>

      <h2>3. Data Security</h2>
      <p>
        We take reasonable steps to protect your information. The app does not store sensitive personal data on external servers.
      </p>

      <h2>4. Third-Party Services</h2>
      <p>
        The App may include links to external services (e.g., web content). We are not responsible for third-party privacy practices.
      </p>

      <h2>5. Your Choices</h2>
      <p>
        You can manage app permissions through your device settings. Disabling certain permissions may affect app functionality.
      </p>

      <h2>6. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be reflected in this document with a new “Last updated” date.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        If you have questions, please contact us: <br />
        📧 <a href="mailto:rahudnainggolan@gmail.com">rahudnainggolan@gmail.com</a>
      </p>
    </div>
  );
};

export default PrivacyPolicy;
