import {db,valid,receipt,slug} from '../../../features/bio-store';
import {readBoundedBody} from '../../../features/careers-validation';
import {timingSafeEqual} from 'node:crypto';
function authorized(req:Request,key?:string){
 if(!key)return false;
 const value=Buffer.from(req.headers.get('authorization')||''),expected=Buffer.from('Bearer '+key);
 return value.length===expected.length&&timingSafeEqual(value,expected);
}
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(req:Request){
 if(!authorized(req,process.env.BIO_ADMIN_KEY))return reply({},403);
 try{
 const since=new Date(Date.now()-30*86400000).toISOString();
 const [settings,deliveries]=await Promise.all([db('bio_feature?select=*'),db('bio_delivery?select=brand,platform,campaign,action,created_at&created_at=gte.'+since+'&order=created_at.desc&limit=500')]);
 return reply({settings,deliveries});
 }catch{return reply({},503)}
}
export async function POST(req:Request){
 const admin=authorized(req,process.env.BIO_ADMIN_KEY);
 let body;
 try{body=JSON.parse(new TextDecoder().decode(await readBoundedBody(req,1024)))}catch{return reply({},400)}
 const {brand,action,campaign,platform}=body||{};
 if(!valid(brand,action,campaign))return reply({},400);
 try{
 if(admin)await db('bio_feature',{brand,action,campaign,updated_at:new Date().toISOString()});
 else{
 const keys=JSON.parse(process.env.BIO_RECEIPT_KEYS||'{}');
 if(!authorized(req,keys[brand])||!slug(platform))return reply({},403);
 await receipt(brand,platform,campaign,action);
 }
 return reply({ok:true});
 }catch{return reply({},503)}
}