import { blog, xml } from '../lib/blog';
import { allArticles, withBase } from '../lib/editorial';

export async function GET({site}: {site?:URL}) {
  const root = site ?? blog.origin;
  const posts = await allArticles();
  const tag = (name:string, content:string) => '<'+name+'>'+xml(content)+'</'+name+'>';
  const base = new URL(withBase(),root).href;
  const items = posts.slice(0,30).map(({data,href})=>{
    const url=new URL(href,root).href;
    return '<item>'+tag('title',data.title)+tag('link',url)+tag('guid',url)+tag('description',data.summary)+
      tag('pubDate',new Date((data.published??data.date)+'T12:00:00Z').toUTCString())+'</item>';
  }).join('');
  const feed=new URL(withBase('rss.xml'),root).href;
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>'+tag('title',blog.name)+tag('description',blog.description)+tag('link',base)+'<atom:link href="'+xml(feed)+'" rel="self" type="application/rss+xml"/>'+items+'</channel></rss>', {headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
