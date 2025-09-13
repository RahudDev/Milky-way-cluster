import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FacebookPage from '../pages/AI-milky/For-facebook';
import YouTubePage from '../pages/AI-milky/For-youtube';
import TelegramPage from '../pages/AI-milky/For-telegram';
import TikTokPage from '../pages/AI-milky/For-tiktok';
import WebDevPage from '../pages/AI-milky/for-web-dev';
import InstagramPage from '../pages/AI-milky/For-instagram';
import PlayStorePage from '../pages/AI-milky/For-playstore';
import XPage from '../pages/AI-milky/XPage';
import DiscordPage from '../pages/AI-milky/DiscordPage';


const AIMagicRoutes = () => {
  return (
    <Routes>
      <Route path="/facebook" element={<FacebookPage />} />
      <Route path="/youtube" element={<YouTubePage/>} />
      <Route path="/telegram" element={<TelegramPage />} />
      <Route path="/tiktok" element={<TikTokPage />} />
      <Route path="/web-development" element={<WebDevPage />} />
      <Route path="/instagram" element={<InstagramPage />} />
      <Route path="/play-store" element={<PlayStorePage />} />
      <Route path="/x-twitter" element={<XPage />} />
      <Route path="/discord" element={<DiscordPage />} />

      {/* Add more blog routes here as needed */}
    </Routes>
  );
};

export default AIMagicRoutes;

