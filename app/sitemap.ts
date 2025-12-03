import { Metadata, Route } from 'next';

const BASE_URL = 'https://onlinetmart.lk'; // Replace with actual domain

export default function sitemap(): any {
  const routes = [
    '',
    '/about',
    '/services',
    '/pricing',
    '/gallery',
    '/contact',
    '/custom-order',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));

  return routes;
}
