import {redirect} from 'next/navigation';
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const q=new URLSearchParams();
 for(const [k,v] of Object.entries(await searchParams)) if(['lang','utm_source','utm_medium','utm_campaign','utm_content','utm_term'].includes(k)&&typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v))q.set(k,v);
 redirect('/dm-plaza/go'+(q.size?'?'+q:''));
}