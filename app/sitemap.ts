import type {MetadataRoute} from 'next';

export default function sitemap():MetadataRoute.Sitemap {
  const paths = [
    '/', '/desi-dragon', '/natures-bazaar', '/pearl-and-leaf', '/meridian-hill',
    '/partners', '/careers', '/careers/privacy', '/privacy', '/terms'
  ];
  return paths.map(path => ({url: 'https://www.dhanmondiplaza.com' + path}));
}
