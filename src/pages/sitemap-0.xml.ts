import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const origin = 'https://ditoaryap.web.id';

export const GET: APIRoute = async () => {
  const projects = await getCollection('projects');
  const paths = [
    '/',
    '/en/',
    ...projects.map((project) =>
      project.data.locale === 'en'
        ? `/en/projects/${project.data.projectSlug}/`
        : `/projects/${project.data.projectSlug}/`,
    ),
  ];
  const entries = paths
    .map((path) => `<url><loc>${origin}${path}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
