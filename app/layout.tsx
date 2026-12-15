import type {Metadata} from 'next';
import PlazaHeader from './plaza-header';
import './fonts.css';
import './base.css';
import './masthead.css';

export const metadata:Metadata={metadataBase:new URL('https://www.dhanmondiplaza.com'),icons:{icon:[{url:'/favicon-large.svg',type:'image/svg+xml',sizes:'any'}],apple:'/apple-touch-icon.png'}};

export default function Layout({children}:{children:React.ReactNode}){return <html lang='en'><head><link rel="stylesheet" href="/plaza-navigation.css"/></head>
  <body className="plaza-body"><PlazaHeader/>{children}<script defer src="/plaza-navigation.js"/></body></html>}
