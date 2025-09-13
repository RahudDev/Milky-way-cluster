import React, { useEffect } from 'react';

interface Props {
  onLogin: (accessToken: string, user: { id: string; name: string; email: string }) => void;
}

const FacebookLoginButton: React.FC<Props> = ({ onLogin }) => {
  useEffect(() => {
    // Load Facebook SDK
    (window as any).fbAsyncInit = function () {
      (window as any).FB.init({
        appId: '582100481585408', // Replace with your App ID
        cookie: true,
        xfbml: true,
        version: 'v19.0',
      });
    };

    const script = document.createElement('script');
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleLogin = () => {
    (window as any).FB.login(
      (response: any) => {
        if (response.authResponse) {
          const { accessToken, userID } = response.authResponse;
          // Fetch user info
          (window as any).FB.api('/me', { fields: 'id,name,email' }, (userInfo: any) => {
            onLogin(accessToken, userInfo);
          });
        } else {
          alert('Facebook login failed or cancelled');
        }
      },
      { scope: 'email,public_profile' } // Permissions
    );
  };

  return (
    <button
      onClick={handleLogin}
      style={{
        backgroundColor: '#4267B2',
        color: 'white',
        padding: '10px 20px',
        borderRadius: '5px',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      Sign in with Facebook
    </button>
  );
};

export default FacebookLoginButton;
