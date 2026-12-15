'use client';

import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';

const paths = ['/#businesses','/partners','/careers','/account','/#location'];
const labels = {
  en: ['Businesses','Partners','Careers','Account','Visit','Partner With Us','Menu'],
  bn: ['ব্যবসা','অংশীদার','চাকরি','অ্যাকাউন্ট','ঠিকানা','অংশীদার হোন','মেনু'],
  es: ['Negocios','Socios','Empleo','Cuenta','Visita','Colabora','Menú'],
  'zh-CN': ['商家','合作伙伴','招聘','账户','到访','与我们合作','菜单'],
  hi: ['व्यवसाय','साझेदार','नौकरियाँ','खाता','पता','साझेदार बनें','मेन्यू']
};
type Locale = keyof typeof labels;

export default function PlazaHeader(){
  const [open,setOpen]=useState(false);
  const [lang,setLang]=useState<Locale>('en');
  const path=usePathname();
  const button=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    setOpen(false);
    try {
      const saved=new URLSearchParams(location.search).get('lang') || localStorage.getItem('dm-language');
      if(saved && Object.hasOwn(labels,saved)) setLang(saved as Locale);
    } catch {}
  },[path]);
  if (path?.endsWith('/go') || path?.endsWith('/go/')) return null;
  const copy=labels[lang];
  return <nav className="site-nav plaza-nav" aria-label="Main navigation" lang={lang}
    onKeyDown={event=>{if(event.key==='Escape'){setOpen(false);button.current?.focus()}}}
    onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}}>
    <a href="/" className="arrival-brand" aria-label="DM Plaza">
      <i className="arrival-mark" aria-hidden="true"><img src="/bio/dm-plaza/logo.png" width="614" height="409" alt=""/></i>
      <b>DM Plaza</b>
    </a>
    <button ref={button} className="plaza-toggle" type="button" aria-expanded={open} aria-controls="plaza-links" onClick={()=>setOpen(!open)}>
      <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 3.5h16M1 9h16M1 14.5h16"/></svg>{copy[6]}
    </button>
    <div id="plaza-links" data-open={open}>
      <div className="nav-links">{paths.map((href,i)=><a key={href} href={href} aria-current={path===href?'page':undefined}>{copy[i]}</a>)}</div>
      <div className="nav-right">
        <a className="nav-ig" href="https://www.instagram.com/dhanmondiplaza" aria-label="DM Plaza on Instagram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
        <a className="nav-cta" href="/partners">{copy[5]}</a>
        <select className="desktop-language" aria-label="Navigation language" value={lang} onChange={event=>{
          const value=event.target.value as Locale;
          setLang(value);
          try{localStorage.setItem('dm-language',value)}catch{}
          if(document.querySelector('.microsite,.bio-page')){
            const url=new URL(location.href);url.searchParams.set('lang',value);location.assign(url);
          }
        }}>
          <option value="en">English</option><option value="bn">বাংলা</option><option value="es">Español</option><option value="zh-CN">简体中文</option><option value="hi">हिंदी</option>
        </select>
      </div>
    </div>
  </nav>;
}
