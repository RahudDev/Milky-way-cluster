// WebServices.js
import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesWEB } from '../Products/web-development';

const WEBServices = () => {
  return (
    <ServiceListPage 
      title="Our Web Development Services" 
      services={servicesWEB} 
      collectionName="products-web"
      showBookCall={true} // Add this prop to enable book call button
    />
  );
};

export default WEBServices;