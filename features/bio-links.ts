import {linkUrls, type BrandId, type LinkKey} from './bio-data';
export const sites:Partial<Record<BrandId,string>>={'desi-dragon':'desidragonnyc','pearl-and-leaf':'pearlandleafnyc','natures-bazaar':'naturesbazaarnyc','meridian-hill':'meridianhillnyc'};
export const labels:Partial<Record<BrandId,string>>={'dm-plaza':'Be first to know','desi-dragon':'Get opening night updates','pearl-and-leaf':'Get drink launch alerts','natures-bazaar':'Get grand opening updates'};
export function destination(id:BrandId,key:LinkKey,params:URLSearchParams,campaign:string){
 const site=sites[id];
 if(id==='top-level-urgent-care')return key==='explore'?'https://www.toplevelurgentcare.com/':linkUrls[key];
 if(key==='instagram'&&site)return 'https://www.instagram.com/'+site+'/';
 let target=linkUrls[key];
 if(site && key==='explore')target='https://www.'+site+'.com/';
 if(site && key==='updates' && id!=='meridian-hill')target='https://www.'+site+'.com/'+(id==='pearl-and-leaf'?'#updates':'#connect');
 const url=new URL(target,'https://www.dhanmondiplaza.com');
 const get=(k:string,f:string)=>{const v=params.get(k);return v&&/^[a-zA-Z0-9_-]{1,64}$/.test(v)?v:f};
 url.searchParams.set('utm_source',get('utm_source','bio'));
 url.searchParams.set('utm_medium',get('utm_medium','social'));
 url.searchParams.set('utm_campaign',get('utm_campaign',campaign));
 url.searchParams.set('utm_content',get('utm_content',id));
 url.searchParams.set('utm_term',key);
 if(key==='vendor'||key==='updates')url.searchParams.set('intent',key);
 return target.startsWith('/')?url.pathname+url.search+url.hash:url.href;
}