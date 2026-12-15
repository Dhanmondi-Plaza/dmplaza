import type {NextConfig} from 'next';
const config:NextConfig={
  devIndicators:false,
  poweredByHeader:false,
  async rewrites(){return {beforeFiles:[{source:'/',destination:'/index.html'}]}},
  async headers(){return [
    {source:'/:path*',headers:[
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
      {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
      {key:'X-Frame-Options',value:'DENY'},
      {key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"}
    ]},
    ...['/careers/:path*','/account/:path*'].map(source=>({source,headers:[
      {key:'X-Frame-Options',value:'DENY'},
      {key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"},
      {key:'Cache-Control',value:'private, no-store'}
    ]})),
    ...['/account/:path*','/careers/admin/:path*','/careers/preview/:path*','/api/:path*','/careers/api/:path*',
      ...(process.env.VERCEL_ENV==='preview'||process.env.VERCEL_TARGET_ENV==='staging'?['/:path*']:[])
    ].map(source=>({source,headers:[{key:'X-Robots-Tag',value:'noindex'}]}))
  ]}
};
export default config;
