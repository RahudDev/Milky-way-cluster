// TelegramServices.js
import React from 'react';
import ServiceListPage from '../../components/main-services-page';
import { servicesTG } from '../Products/telegram';

const TGServices = () => {
  return <ServiceListPage title="Our Telegram Services" services={servicesTG} collectionName="products-tg"/>;
};

export default TGServices;
