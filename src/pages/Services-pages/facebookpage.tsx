import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesFB } from '../Products/Facebook';

const FBServices = () => {
  return (
    <ServiceListPage
      title="Our Facebook Services"
      services={servicesFB}
      collectionName="products-fb"
    />
  );
};

export default FBServices;
