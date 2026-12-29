"""Build static Pages files and portable HTML using just the Python standard library."""
import argparse
import base64
import json
import mimetypes
import re
import runpy
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED,ZIP_STORED

root=Path(__file__).resolve().parent
def read(name):
    return (root/name).read_text('utf8')
def uri(name):
    mime='font/woff2' if name.endswith('.woff2') else (mimetypes.guess_type(name)[0] or 'application/octet-stream')
    return 'data:'+mime+';base64,'+base64.b64encode((root/name).read_bytes()).decode('ascii')

def render_figures(homepage,site):
    """Use the same paper links, SVG drawings, captions and media controls as the home page."""
    import html
    def find(pattern,s=homepage):
        match=re.search(pattern,s,re.S)
        if not match:raise ValueError('Required figure markup is missing: '+pattern)
        return match[1]
    name=find(r'(<a class="name".*?</a>)').replace('href="#top"', 'href="../index.html#top"')
    mark=find(r'(<svg class="hug".*?</svg>)')
    name=name.replace('><span class="en"', '>'+mark+'<span class="en"', 1)
    icon=find(r'(<link rel="icon".*?</head>)')
    # Only the home page uses the supplemental search index.
    icon=icon.replace('  <script defer src="atlas/search.js"></script>\n','')
    theme=find(r'(<button id="theme".*?</button>)')
    language=find(r'(<button id="language".*?</button>)')
    media=find(r'(<dialog id="viewer".*?</dialog>)')
    story=find(r'(<div class="figure-story">.*?)\s*</dialog>')
    captions=json.loads(find(r'const notes=(\{.*?\});',read('app.js')))
    articles=dict(re.findall(r'<article class="work featured" id="([a-z0-9]+)"(.*?)</article>',homepage,re.S))
    if not articles or set(articles)!=set(captions):raise ValueError('Make sure there are captions for every featured paper.')
    names=list(articles)
    pages=[]
    def label(key):
        return find(r'<h3><a [^>]*>(.*?)</a>',articles[key])
    for i,(key,article) in enumerate(articles.items()):
        title=label(key)
        citation=find(r'(<p class="credit".*?</p>)',article)
        desc=find(r'(<p class="summary-text".*?</p>)',article)
        short=find(r'>(.*?)</p>',desc)
        fig=find(r'(<svg class="plot .*?</svg>)',article)
        number=find(r'figure-key" aria-hidden="true">(<span .*?</span>)',article)
        url=find(r'<h3><a href="([^"]+)"',article)
        links=find(r'class="work-links">(.*)',article)
        extras=''
        for k in re.findall('data-media="([a-z0-9-]+)"',links):
            zh,en=('视频','Video') if k.endswith('-film') else ('图解','Cards')
            extras+=f'<button type="button" data-media="{k}" data-zh="{zh}">{en}</button>'
        # The links below the reader go to the author's original posts.
        posts=''.join(x for x in re.findall(r'<a [^>]+>.*?</a>',links) if 'data-zh="论文"' not in x)
        if posts:extras+=posts
        actions=re.sub(r'\s*<a id="figure-page".*?</a>', '',story)
        actions=actions.replace('id="figure-source"',f'id="figure-source" href="{url}"')
        actions=actions.replace('<button type="button" id="copy-figure"',extras+'<button type="button" id="copy-figure"')
        following=names[(i+1)%len(names)]
        prev=names[i-1]
        fallback=''.join('<li><b>'+html.escape(step[0])+'</b> '+html.escape(step[2])+'</li>' for step in captions[key])
        page=f'''<!doctype html>
<html lang="en" data-study="{key}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} · Junyuan Shang</title>
  <link rel="canonical" href="{site}{key}/">
  <meta name="description" content="{short}">
  <meta name="theme-color" content="#ffffff">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{title} · Junyuan Shang">
  <meta property="og:description" content="{short}">
  {icon}
<body id="top">
  <a class="skip" href="#figure-viewer" data-zh="跳到正文">Skip to main content</a>
  <header class="site-head">
    <div class="wrap mast">{name}<div class="prefs">{theme}{language}</div></div>
  </header>
  <main id="figure-viewer" tabindex="-1" aria-labelledby="figure-title">
    <div class="study-top">
      <a href="../index.html#{key}" class="back"><i data-icon="left"></i><span data-zh="返回研究列表">All research</span></a>
      <span class="figure-num">{number}</span>
    </div>
    <h1 id="figure-title">{title}</h1>
    {citation}
    {desc}
    <div id="figure-paper" aria-hidden="true">{fig}</div>
    {actions}
    <noscript>
      <style>.figure-story button,#figure-copy,#figure-steps{{display:none}}</style>
      <ol class="plain-steps">{fallback}</ol>
    </noscript>
    <nav class="adjacent" aria-label="Related figures" data-label-zh="其他图解">
      <a data-related href="../{prev}/index.html"><i data-icon="left"></i>{label(prev)}</a>
      <a data-related href="../{following}/index.html">{label(following)}<i data-icon="right"></i></a>
    </nav>
  </main>
  {media}
</body>
</html>'''
        page=re.sub(r'(src|href)="(assets/|media\.js|app\.js|style\.css)',r'\1="../\2',page)
        name_out=key+'/index.html'
        (root/key).mkdir(exist_ok=True)
        (root/name_out).write_text(page,encoding='utf8')
        pages.append(name_out)
    return pages

def publish_indexes(person,figures):
    """Use the homepage identity, the atlas records and the actual order of Selected Work."""
    import xml.etree.ElementTree as ET
    from urllib.parse import urlsplit
    from urllib.robotparser import RobotFileParser
    site=person['url']
    if not re.fullmatch(r'https://[a-z0-9.-]+/',site):
        raise ValueError('Use the HTTPS origin of the Pages site as the Person URL.')
    urls=[site,site+'atlas/']+[site+name.removesuffix('index.html') for name in figures]
    tree=ET.Element('urlset',xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
    for url in urls:
        ET.SubElement(ET.SubElement(tree,'url'),'loc').text=url
    ET.indent(tree)
    (root/'sitemap.xml').write_bytes(ET.tostring(tree,encoding='utf-8',xml_declaration=True)+b'\n')

    works=json.loads(read('atlas/papers.json'))['works']
    selected={w['figure']:w for w in works if 'figure' in w}
    profiles={'scholar.google.com':'Google Scholar','github.com':'GitHub','huggingface.co':'Hugging Face',
              'x.com':'X','www.xiaohongshu.com':'RedNote'}
    lines=[f"# {person['name']} ({person['alternateName']})",'',
           f"> {person['jobTitle']} on the ERNIE team at {person['worksFor']['name']}. "
           "I design efficient large language model architectures and work on long contexts, "
           "multimodal models, pretraining and post-training.",'',
           '## Research','',
           f'- [Homepage]({site}) — Biography, selected work, updates and honors in English and Chinese.',
           f'- [Research Atlas]({site}atlas/) — {len(works)} papers, from medical AI and graph learning to LLM architectures.',
           f'- [Publication data]({site}atlas/papers.json) — Original sources, titles, years, venues and bilingual summaries.',
           '', '## Selected work','']
    for name in figures:
        w=selected[name.split('/')[0]]
        title=w['title'] if w['venue']=='Technical report' else w['short']
        lines.append(f"- [{title} ({w['year']})]({site}{w['figure']}/) — {w['summary'][0]} "
                     f"[{w['venue']}]({w['href']})")
    lines.extend(['','## Profiles',''])
    for address in person['sameAs']:
        host=urlsplit(address).hostname
        lines.append(f'- [{profiles.get(host,host)}]({address})')
    (root/'llms.txt').write_text('\n'.join(lines)+'\n',encoding='utf-8')

    rules=RobotFileParser()
    rules.parse(read('robots.txt').splitlines())
    if rules.site_maps()!=[site+'sitemap.xml']:
        raise ValueError('Update the Sitemap URL in robots.txt to match the homepage.')
    for bot in ('ClaudeBot','Claude-SearchBot','Claude-User','Claude-Agent','Googlebot','GPTBot','OAI-SearchBot'):
        for url in urls+[site+'llms.txt', site+'atlas/papers.json',site+'sitemap.xml']:
            allowed=not bot.startswith('Claude')
            if rules.can_fetch(bot,url)!=allowed:
                raise ValueError(f'Unexpected robots.txt rule for {bot} on {url}')
    return ['robots.txt','llms.txt','sitemap.xml']

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination',nargs='?',default=str(root.parent/'output'/'junyuan-shang'))
    out=Path(parser.parse_args().destination).resolve()
    if out==root or root in out.parents:
        parser.error('Use a separate output directory outside the site.')
    out.mkdir(parents=True,exist_ok=True)
    homepage=read('index.html')
    # Only the single public country map belongs in the release.
    board=re.findall(r'id="visitor-source" href="([^"]+)"',homepage)
    if len(board)!=1 or not re.fullmatch(r'https://cloud[.]umami[.]is/share/[a-zA-Z0-9_-]+',board[0]):
        raise ValueError('Expected one public Umami board URL.')
    if 'cloud.umami.is/analytics/' in homepage+read('app.js'):
        raise ValueError('A private dashboard URL cannot be published.')
    # Check for an address embedded in the published markup, scripts or artwork.
    def check_contacts(name):
        if re.search(r'(?i)mailto[:]|[\w.+-]+@[\w.-]+\.[a-z]{2,}',read(name)):
            raise ValueError(f'Unexpected contact address in {name}')
    for name in ('index.html','media.js','app.js','style.css','FONT-LICENSES.txt','README.md','README.zh-CN.md','compare.html'):
        if (root/name).is_file():
            check_contacts(name)
    person=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',homepage,re.S)[1])
    site=person['url']
    if f'<link rel="canonical" href="{site}">' not in homepage:
        raise ValueError('Make the homepage canonical URL match the Person URL.')
    pages=render_figures(homepage,site)
    pages+=publish_indexes(person,pages)
    atlas=runpy.run_path(str(root/'atlas/build.py'))['build'](homepage,site)
    pages+=['atlas/'+n for n in ['build.py','papers.json','drawings.svg','layers.svg','page.tpl','search.js','index.html','atlas.js','atlas.css']]
    for name in pages:check_contacts(name)
    js=read('media.js')
    data=json.loads(js.split('=',1)[1].rstrip().removesuffix(';'))
    files={k for k in re.findall(r'(?:src|href)="(assets/[^"]+)"',homepage)}
    files.update(re.findall(r'url\("(assets/[^"]+)"\)',read('style.css')))
    media=set()
    for paper in data.values():
        for lang in ('en','zh'):
            deck=paper['cards'][lang]
            assert len(deck['items'])==(6 if lang=='en' else 8)
            for item in deck['items']:
                assert item['text'].strip()
                media.add(item['file'])
            if 'film' in paper:
                clip=paper['film'][lang]
                assert clip['text']
                media.update([clip['file'],clip['cover']])
    for name in files|media:
        if name.endswith('.svg'):
            check_contacts(name)
        assert (root/name).is_file() and (root/name).stat().st_size>0,name
    embedded={name:uri(name) for name in sorted(media)}
    script='<script>\nconst EMBEDDED='+json.dumps(embedded,ensure_ascii=False,separators=(',',':'))+';\n'+js+'\n'
    licenses='<script id="font-licenses" type="text/plain">\n'+read('FONT-LICENSES.txt')+'</script>'
    def standalone(src,dest):
        page=read(src)
        css=read('style.css')
        code=script
        if src=='index.html':
            main=atlas.replace('<main class="wrap"', '<main hidden class="wrap"',1).replace('../index.html#research','#research')
            page=page.replace('href="atlas/"','href="#atlas"').replace('<footer class="wrap bottom">',main+'\n  <footer class="wrap bottom">')
            page=re.sub(r'  <link rel="alternate" [^>]+href="llms.txt">\n','',page)
            page=page.replace('<script defer src="atlas/search.js"></script>','')
            css+='\n'+read('atlas/atlas.css')
            code+=read('atlas/search.js')+'\n'
        code+=read('app.js')+'\n'
        if src=='index.html':code+=read('atlas/atlas.js')+'\n'
        code+='</script>'
        page=page.replace('<link rel="stylesheet" href="style.css">','<style>\n'+css+'\n</style>')
        page=re.sub(r'<script defer src="(?:app|media)\.js"></script>','',page)
        for name in files:
            page=page.replace('"'+name+'"','"'+uri(name)+'"')
        page=page.replace('</body>',licenses+'\n'+code+'\n</body>')
        assert not re.search(r'(?:src|href)="assets/|url\("assets/|<script [^>]*src=',page)
        assert page.count('data:font/woff2;base64,')==len([name for name in files if name.endswith('.woff2')])
        (out/dest).write_text(page,encoding='utf8')
    standalone('index.html','Junyuan-Shang.html')
    # The local comparison page is kept outside the deployment archive.
    if (root/'compare.html').exists():
        standalone('compare.html','Headline-Options.html')
    names=['.nojekyll','index.html','style.css','app.js','media.js','FONT-LICENSES.txt',
           'README.md','README.zh-CN.md','package.py',*pages,*sorted(files|media)]
    # Resolve dependencies from each page. Absolute site paths break under
    # a GitHub Pages repository prefix, as do home-relative paths inside a subpage.
    for name in names:
        if not name.endswith('.html'):continue
        for dep in re.findall(r'<(?:link|script|img)\b[^>]*?\b(?:href|src)="([^"]+)"',read(name)):
            if dep.startswith(('https://','data:')):continue
            path=(root/name).parent / dep.split('?')[0].split('#')[0]
            if dep.startswith('/') or not path.resolve().is_relative_to(root) or path.resolve().relative_to(root).as_posix() not in names:
                raise ValueError(f'Missing local asset in {name} -> {dep}')
    archive=out/'junyuan-shang-github-pages.zip'
    with ZipFile(archive,'w',compression=ZIP_DEFLATED,compresslevel=7) as z:
        for name in names:
            z.write(root/name,name,compress_type=ZIP_STORED if name.endswith(('.mp4','.jpg','.png')) else ZIP_DEFLATED)
    with ZipFile(archive) as z:
        assert z.testzip() is None
        assert set(z.namelist())==set(names)
        assert all(z.read(n)==(root/n).read_bytes() for n in names)
    print(f'{len(names)} verified files in {archive}')

if __name__=='__main__':
    main()
