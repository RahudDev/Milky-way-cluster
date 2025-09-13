import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesDC } from '../Products/discord';

const DCServices = () => {
  return <ServiceListPage title="Our Discord Services" services={servicesDC}  collectionName="products-dc"/>;
};

export default DCServices;
