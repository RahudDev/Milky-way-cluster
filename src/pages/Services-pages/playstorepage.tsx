import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesPS } from '../Products/playstore';

const PSServices = () => {
  return <ServiceListPage title="Our Play Store Services" services={servicesPS}  collectionName="products-ps"/>;
};

export default PSServices;
