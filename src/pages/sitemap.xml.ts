import { blog, xml } from '../lib/blog';
import { allArticles, withBase } from '../lib/editorial';

export async function GET({site}: {site?:URL}) {
  const root = site ?? blog.origin;
  const posts = await allArticles();
  const links = [withBase(), withBase('articles/'), ...posts.map((post)=>post.href)];
  const entries = links.map((href)=>'<url><loc>'+xml(new URL(href,root).href)+'</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries+'</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
