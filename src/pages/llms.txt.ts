import { blog } from '../lib/blog';
import { allArticles, withBase } from '../lib/editorial';

export async function GET({site}: {site?:URL}) {
  const root = site ?? blog.origin;
  const absolute = (path:string) => new URL(path,root).href;
  const clean = (s:string) => s.replace(/[\r\n]+/g,' ').replace(/[[\]]/g,'');
  const posts = await allArticles();
  return new Response([
    '# '+blog.name,'','> '+blog.description,'','## Indexes','',
    '- [All posts]('+absolute(withBase('articles/'))+')',
    '- [Sitemap]('+absolute(withBase('sitemap.xml'))+')',
    '- [RSS]('+absolute(withBase('rss.xml'))+')','','## Recent posts','',
    ...posts.slice(0,30).map(({data,href})=>'- ['+clean(data.title)+']('+absolute(href)+'): '+clean(data.summary)),
    '',
  ].join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
