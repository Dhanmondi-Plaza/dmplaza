import 'server-only';
import {brands,type BrandId} from './bio-data';
export const slug=(v:unknown):v is string=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v);
export function valid(brand:string,action:string,campaign:string){
 return slug(brand)&&Object.hasOwn(brands,brand)&&brand!=='top-level-urgent-care'&&slug(campaign)&&
 (brands[brand as BrandId].links as readonly string[]).includes(action);
}
export async function db(path:string,body?:object){
 const key=process.env.SUPABASE_SECRET_KEY;
 if(!key||!process.env.SUPABASE_URL)throw Error('Unavailable');
 const response=await fetch(process.env.SUPABASE_URL+'/rest/v1/'+path,{
   method:body?'POST':'GET',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(body?1800:1250),
   headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:'Bearer '+key}:{}),'Accept-Profile':'os_api','Content-Profile':'os_api','Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},
   body:body?JSON.stringify(body):undefined});
 if(!response.ok)throw Error('Database unavailable');
 return body?null:response.json();
}
export async function feature(brand:string){
 if(brand!=='top-level-urgent-care')try{
  const [row]=await db('bio_feature?brand=eq.'+encodeURIComponent(brand)+'&select=action,campaign');
  if(row&&valid(brand,row.action,row.campaign))return row;
 }catch{console.warn('Using default bio action')}
 return {action:'',campaign:'opening'};
}
export async function receipt(brand:string,platform:string,campaign:string,action:string){
 if(valid(brand,action,campaign)&&slug(platform))await db('bio_delivery',{brand,platform,campaign,action});
}