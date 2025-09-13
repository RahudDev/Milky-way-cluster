// YouTubeServices.js
import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesYT } from '../Products/Youtube-services';

const YTServices = () => {
  return <ServiceListPage title="Our YouTube Services" services={servicesYT} collectionName="products-yt" />;
};

export default YTServices;
