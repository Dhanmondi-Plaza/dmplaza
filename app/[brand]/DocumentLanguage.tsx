'use client';
import {useEffect} from 'react';
export default function DocumentLanguage({locale}:{locale:string}){
  useEffect(()=>{
    const root=document.documentElement, previous=root.lang;
    root.lang=locale;
    return ()=>{root.lang=previous};
  },[locale]);
  return <style>{'.microsite:lang(bn) * {letter-spacing:normal!important; text-transform:none}'}</style>;
}