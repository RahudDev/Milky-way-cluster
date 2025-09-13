import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesX } from '../Products/x-twitter';

const XServices = () => {
  return <ServiceListPage title="Our X/Twitter Services" services={servicesX}  collectionName="products-x"/>;
};

export default XServices;
