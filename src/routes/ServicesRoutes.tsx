import React from 'react';
import { Routes, Route } from 'react-router-dom';
import YTServices from '../pages/Services-pages/youtubepage';
import FBServices from '../pages/Services-pages/facebookpage';
import IGServices from '../pages/Services-pages/instagrampage';
import TGServices from '../pages/Services-pages/telegrampage';
import TTServices from '../pages/Services-pages/tiktokpage';
import PSServices from '../pages/Services-pages/playstorepage';
import WEBServices from '../pages/Services-pages/web-developmentpage';
import DCServices from '../pages/Services-pages/discordpage';
import XServices from '../pages/Services-pages/x-twitterpage';

const ServicesRoutes = () => {
  return (
    <Routes>
     
      <Route path="youtube" element={<YTServices/>} />
      <Route path="facebook" element={<FBServices />} />
     <Route path="instagram" element={<IGServices />} />
      <Route path="telegram" element={<TGServices />} />
      <Route path="tiktok" element={<TTServices />} />
      <Route path="play-store" element={<PSServices />} />
      <Route path="web-development" element={<WEBServices />} />  
      <Route path="discord" element={<DCServices />} />
      <Route path="x-twitter" element={<XServices />} />
      
      
    </Routes>
  );
};

export default ServicesRoutes;
