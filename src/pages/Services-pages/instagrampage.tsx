import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesIG } from '../Products/instagram';

const IGServices = () => {
  return <ServiceListPage title="Our Instagram Services" services={servicesIG} collectionName="products-ig" />;
};

export default IGServices;
