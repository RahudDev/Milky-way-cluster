// TikTokServices.js
import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesTT } from '../Products/tiktok';

const TTServices = () => {
  return <ServiceListPage title="Our TikTok Services" services={servicesTT} collectionName="products-tt"/>;
};

export default TTServices;
