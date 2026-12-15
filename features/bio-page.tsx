'use client';

import {useEffect, useState} from 'react';
import {brands, languages, text, type BrandId, type Language} from './bio-data';
import {destination,labels} from './bio-links';
import './bio-page.css';

export default function BioPage({brandId, initialLanguage, featured, campaign, query}: {featured:string;campaign:string;query:string;brandId: BrandId; initialLanguage: Language}) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const brand = brands[brandId];
  const hasImage = 'image' in brand && brand.image;
  const links = [...brand.links].sort((a,b)=>Number(b===featured)-Number(a===featured));
  const params=new URLSearchParams(query);
  const t = (key: keyof typeof text) => text[key][language];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('dm-language');
      if (languages.includes(saved as Language) && !new URL(location.href).searchParams.has('lang')) setLanguage(saved as Language);
    } catch { /* Language remains available for this visit. */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem('dm-language', language); } catch { /* Language remains available for this visit. */ }
    document.documentElement.lang = language;
  }, [language]);

  return <main className={`bio-page bio-${brandId}`} lang={language}>
    <a className="bio-skip" href="#bio-content">{t('skip')}</a>
    <div className="bio-shell">
      <header className={`bio-hero ${hasImage ? 'has-image' : ''}`} style={hasImage ? {backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.79)),url(/bio/${brandId}/hero.webp)`} : undefined}>
        <img className="bio-logo" src={`/bio/${brandId}/logo.png`} width="330" height="170" fetchPriority="high" alt=""/>
        <h1 className="bio-sr-only">{brandId==='dm-plaza' ? 'Dhanmondi Plaza' : brand.name}</h1><p className="bio-tag">{brand.tag[language]}</p><p className="bio-opening">{t('opening')}</p>
      </header>
      <section id="bio-content" className="bio-content" aria-label={brand.name}>

        {brandId==='top-level-urgent-care'&&<p className="bio-care">{t('care')}</p>}
        <nav className="bio-links" aria-label={brand.name}>
          {links.map((key, index) => <a key={key} className={index===0 ? 'bio-primary' : ''} href={destination(brandId,key,params,campaign)}><span>{language==='en'&&key==='updates'&&labels[brandId]?labels[brandId]:key==='explore'&&brandId!=='dm-plaza'?(language==='en'?'Explore '+brand.name:t('microsite')):t(key)}</span><span aria-hidden="true">↗</span></a>)}
        </nav>
        <footer className="bio-footer">
          {hasImage&&<p>{t('concept')}</p>}
          <a href="/">DM Plaza</a><span aria-hidden="true">·</span><a href="/privacy">{t('privacy')}</a>
          <label className="bio-language">{t('language')} <select value={language} onChange={e=>setLanguage(e.target.value as Language)}>{languages.map((l,i)=><option key={l} value={l}>{['English','বাংলা','Español','简体中文'][i]}</option>)}</select></label>
        </footer>
      </section>
    </div>
  </main>;
}
