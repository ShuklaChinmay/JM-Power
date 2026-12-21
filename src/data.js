export const company={name:'JM POWER',tagline:'Charge Ahead • Drive Green',announcement:'Powering the Future of Electric Mobility',email:'[Business email]',phone:'[Phone number]',address:'[Office address]',hours:'[Business hours]'};
export const categories=['AC EV Chargers','LEVDC Chargers','Two-Wheeler EV Components','Four-Wheeler EV Components','Charging Connectors and Cables','EV Accessories','Power Electronics','Battery Charging Solutions'];
// SAMPLE entries. Replace with your catalogue; add real specs to `specs`.
const names=['AC EV Charger','LEVDC Charger','Two-Wheeler Component','Four-Wheeler Component','Charging Cable','EV Accessory','Power Module','Battery Charger'];
export const products=names.map((n,i)=>({id:'p'+(i+1),name:`Sample ${n}`,model:'Contact for details',category:categories[i],price:null,description:`Placeholder listing for the ${categories[i]} range. Contact ${company.name} for specifications.`,specs:{}}));
