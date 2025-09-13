import { servicesDC } from "./discord";
import { servicesFB } from "./Facebook";
import { servicesIG } from "./instagram";
import { servicesTT } from "./tiktok";
import { servicesYT } from "./Youtube-services";
import { servicesX } from "./x-twitter";
import { servicesTG } from "./telegram";
import { servicesPS } from "./playstore";
import { servicesWEB } from "./web-development";
// import other service imports here as you add them
// import other service arrays here as you add them

// Merge all into one big array
export const allServices = [
  ...servicesFB,
  ...servicesDC,
    ...servicesIG,
    ...servicesTT,
    ...servicesYT,
    ...servicesX,
    ...servicesTG,
    ...servicesPS,
    ...servicesWEB,
  // add other service arrays here as you add them
];

export const collectionNames = [
     { collectionName: 'products-dc', services: servicesDC },
        { collectionName: 'products-fb', services: servicesFB },
        { collectionName: 'products-ig', services: servicesIG },
        { collectionName: 'products-tt', services: servicesTT },
        { collectionName: 'products-yt', services: servicesYT },
        { collectionName: 'products-x', services: servicesX },
        { collectionName: 'products-tg', services: servicesTG },
        { collectionName: 'products-ps', services: servicesPS },
        { collectionName: 'products-web', services: servicesWEB },
  // add other collections here as you add them
];