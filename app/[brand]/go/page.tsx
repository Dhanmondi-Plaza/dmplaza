import {feature} from '../../../features/bio-store';
import {notFound} from 'next/navigation';
import BioPage from '../../../features/bio-page';
import {brandIds, brands, languages, type BrandId, type Language} from '../../../features/bio-data';

export const dynamicParams = false;
export function generateStaticParams() {return brandIds.map(brand => ({brand}));}
export async function generateMetadata({params}: {params: Promise<{brand: string}>}) {
  const {brand} = await params;
  if (!brandIds.includes(brand as BrandId)) return {};
  const name = brands[brand as BrandId].name;
  return {title: brand === 'dm-plaza' ? 'Dhanmondi Plaza | Links' : `${name} | DM Plaza`, description: `${name} is coming to DM Plaza in Jamaica, Queens. Follow opening updates and explore what's taking shape.`};
}
export default async function Page({params, searchParams}: {params: Promise<{brand: string}>; searchParams: Promise<Record<string,string|undefined>>}) {
  const [{brand}, paramsIn] = await Promise.all([params, searchParams]);
  if (!brandIds.includes(brand as BrandId)) notFound();
  const lang=paramsIn.lang;
  const query=new URLSearchParams();
  for(const k of ['utm_source','utm_medium','utm_campaign','utm_content']){const v=paramsIn[k];if(typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v))query.set(k,v)}
  const setting=await feature(brand);
  return <BioPage query={query.toString()} featured={setting.action} campaign={setting.campaign} brandId={brand as BrandId} initialLanguage={languages.includes(lang as Language) ? lang as Language : 'en'}/>;
}
