export type Product = {
 id:string; name:string; brand:string; category:string; price:number; oldPrice?:number; rating:string; tag:string;
 specs:{label:string;value:string}[]; icon:string; tone:string; affiliateUrl?:string; imageUrl?:string; seller?:string;
};
export const STORAGE_KEY="techcompare-india-products-v1";
export const defaultProducts:Product[]=[
{id:"p1",name:"IdeaPad Slim 5",brand:"Lenovo",category:"Laptops",price:64990,oldPrice:72990,rating:"4.5",tag:"Everyday pick",specs:[{label:"Processor",value:"Intel Core Ultra 5"},{label:"Memory",value:"16GB RAM"},{label:"Storage",value:"512GB SSD"},{label:"Display",value:"14” WUXGA IPS"}],icon:"💻",tone:"blue"},
{id:"p2",name:"Victus 15",brand:"HP",category:"Laptops",price:74990,rating:"4.4",tag:"Gaming",specs:[{label:"Processor",value:"AMD Ryzen 7"},{label:"Memory",value:"16GB RAM"},{label:"Storage",value:"1TB SSD"},{label:"Graphics",value:"RTX 4050"}],icon:"🎮",tone:"violet"},
{id:"p3",name:"MacBook Air 13",brand:"Apple",category:"Laptops",price:99900,oldPrice:109900,rating:"4.8",tag:"Creator choice",specs:[{label:"Processor",value:"Apple M4 chip"},{label:"Memory",value:"16GB unified memory"},{label:"Storage",value:"512GB SSD"},{label:"Display",value:"13.6” Liquid Retina"}],icon:"🍎",tone:"slate"},
{id:"p4",name:"Galaxy S25",brand:"Samsung",category:"Mobiles",price:74999,rating:"4.6",tag:"Flagship",specs:[{label:"Processor",value:"Snapdragon 8 Elite"},{label:"Memory",value:"12GB RAM"},{label:"Storage",value:"256GB"},{label:"Display",value:"Dynamic AMOLED 2X"}],icon:"📱",tone:"cyan"},
{id:"p5",name:"Nord 5",brand:"OnePlus",category:"Mobiles",price:31999,oldPrice:33999,rating:"4.4",tag:"Value pick",specs:[{label:"Processor",value:"Snapdragon 8s Gen 3"},{label:"Memory",value:"12GB RAM"},{label:"Storage",value:"256GB"},{label:"Display",value:"1.5K AMOLED · 144Hz"}],icon:"📲",tone:"green"},
{id:"p6",name:"MX Master 3S",brand:"Logitech",category:"Accessories",price:8995,rating:"4.7",tag:"Productivity",specs:[{label:"Sensor",value:"8K DPI"},{label:"Controls",value:"Quiet clicks"},{label:"Connectivity",value:"USB-C · Bluetooth"}],icon:"🖱️",tone:"orange"},
{id:"p7",name:"WH-1000XM5",brand:"Sony",category:"Accessories",price:24990,oldPrice:29990,rating:"4.6",tag:"Noise cancelling",specs:[{label:"Audio",value:"Active noise cancellation"},{label:"Battery",value:"30-hour battery"},{label:"Connectivity",value:"Multipoint Bluetooth"}],icon:"🎧",tone:"pink"},
{id:"p8",name:"T7 Shield 1TB",brand:"Samsung",category:"Storage",price:9999,rating:"4.5",tag:"Portable SSD",specs:[{label:"Capacity",value:"1TB"},{label:"Interface",value:"USB 3.2 Gen 2"},{label:"Design",value:"Rugged portable"}],icon:"💾",tone:"teal"}];
