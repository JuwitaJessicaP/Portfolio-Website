"""Writes site/index.html. All wording comes from the brief. python3 tools/build.py"""
import pathlib, html, json, sys, datetime, hashlib, base64
R=pathlib.Path(__file__).resolve().parent.parent
def frame(inner,cls='',p=''): return f'<div class="frame {cls}"{f" data-p={p}" if p else ""}><i></i><i></i><i></i><i></i><div class="mat"><div class="pic">{inner}</div></div></div>'
def img(n,ws,w,h,alt,sizes): return f'<img loading="lazy" src="img/{n}-{ws[-1]}.webp" srcset="{", ".join(f"img/{n}-{x}.webp {x}w" for x in ws)}" sizes="{sizes}" width="{w}" height="{h}" alt="{alt}">'
def ul(xs): return '<ul>'+''.join(f'<li>{x}</li>' for x in xs)+'</ul>'
def row(i,logo,name,role,when,fact,story,pts):
    return f'''<li class="row"><h4><button aria-expanded="false" aria-controls="r{i}"><img src="logos/{logo}" width="56" height="56" alt="" loading="lazy"><span class="who"><b>{name}</b><span>{role}</span></span><span class="fact">{fact}</span><span class="when">{when}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16"/><path d="M12 4v16"/></svg></button></h4><div class="more" id="r{i}"><div><div class="in2"><p>{story}</p>{ul(pts)}</div></div></div></li>'''
work=[('logo-bay-laurel.webp','University of Washington','Student Assistant, Catering','Sep 2025 to now','Now part-time, on campus','I work with a student and staff team to keep dining service running smoothly, solving time-sensitive issues on the spot and supporting large catering events for faculty and campus functions. It’s taught me to make quick, calm decisions under pressure.',['Dining service with a student and staff team','Time-sensitive operational and customer-service issues, solved on the spot','Large catering events for faculty and campus functions']),
('logo-lemon8.webp','Lemon8','Content Creator (Contract)','Apr to Oct 2023','68K+ views on my top posts','I created beauty and lifestyle content with top posts reaching 68,000+ views, designing in Canva and adjusting my strategy based on engagement data. It taught me how data and storytelling work together to build trust.',['Honest reviews to build audience trust','Post design in Canva, with strategy adjusted from engagement data']),
('logo-gajahmada.webp','Gajahmada Graha Hotel','Accounting Data Coordinator Intern','May to Jul 2023','Under 1% unreconciled balances','I turned four years of hotel expense records into one clean Excel file and reconciled it monthly, keeping gaps under 1%. It showed me that good finance starts with trustworthy data.',['Digitized FY2020 to 2023 expense records across 6 departments','Monthly reconciliation against official finance reports','Variance tracing, keeping unreconciled balances under 1%']),
('logo-ogura.webp','Ogura Cake Business','Founder','Jun to Jul 2022','15+ orders a week','I ran a home-baking business from pricing to 15+ weekly orders, and used my own cost tracking to launch a new flavor. It was my first real lesson in unit economics.',['Pricing, sourcing and fulfillment for 15+ weekly orders','Order and cost tracking to guide pricing','A new flavor line and 5+ recurring customers'])]
lead=[('logo-indonesian-club.webp','Bellevue College Indonesian Club','President','Jun 2024 to Jun 2025','13-person officer team','I led a 13-person officer team to host International Night Market for 200+ guests and raised $900 for cultural programs. It taught me how to plan big and keep a team aligned.',['International Night Market for 200+ attendees','Member meetings and campus tours for incoming students','$900 raised through student-led food sales']),
('logo-bellevue-college.webp','Business Leadership Community','Treasurer','Jun 2024 to Jun 2025','$68K annual budget','I managed a $68K annual budget, funding events based on past results and attendance forecasts. It taught me to use a budget as a strategy tool.',['$68K annual budget allocation','Funding decisions based on past performance and forecasts','Accounting Preview Day with Clark Nuber'])]
about="I'm a Finance and Information Systems student interested in how finance, strategy, and AI can come together to solve real business problems. I enjoy working with data and structured thinking, but I'm also drawn to product design and creative problem-solving. I'm most excited by work that blends analytical insight, technology, and thoughtful design.".replace("'","’")
src=(R/'site/index.html').read_text(); a=src.index('<picture>'); hero1=src[a:src.index('</picture>')+10]; b=src.index('<picture>',a+5); hero2=src[b:src.index('</picture>',b)+10]
PREVIEW='--preview' in sys.argv  # hides the page from search, for a test address
URL='https://juwitajessica.com/'
TITLE='Juwita Jessica Pangestu | Finance &amp; Information Systems @ UW Foster'
DESC='Juwita Jessica Pangestu is a Finance &amp; Information Systems student at UW Foster and co-founder of Cateroute, working across strategy, finance, product and AI.'
ALT='Juwita Jessica Pangestu, Finance &amp; Information Systems at UW Foster and co-founder of Cateroute, with her J logo and photo'
INLINE="document.documentElement.className='js'"
P=URL+'#jessica'
LD=json.dumps({'@context':'https://schema.org','@graph':[
 {'@type':'WebSite','@id':URL+'#website','url':URL,'name':'Juwita Jessica Pangestu','inLanguage':'en','publisher':{'@id':P}},
 {'@type':'ProfilePage','@id':URL+'#page','url':URL,'name':html.unescape(TITLE),'description':html.unescape(DESC),'isPartOf':{'@id':URL+'#website'},'mainEntity':{'@id':P},'inLanguage':'en','primaryImageOfPage':{'@id':URL+'#photo'},'hasPart':[{'@id':URL+'#transfer'},{'@id':URL+'#ishowstream'}],'dateModified':str(datetime.date.today())},
 {'@type':'Person','@id':P,'name':'Juwita Jessica Pangestu','alternateName':['Jessica Pangestu','Juwita Jessica'],'givenName':'Juwita Jessica','familyName':'Pangestu','url':URL,'image':{'@type':'ImageObject','@id':URL+'#photo','url':URL+'img/sf-tall-1840.webp','width':1840,'height':1800,'caption':'Juwita Jessica Pangestu'},'description':html.unescape(DESC),'email':'mailto:jessica.fiona2004@gmail.com','jobTitle':'Co-founder','worksFor':{'@type':'Organization','@id':URL+'#cateroute','name':'Cateroute','url':'https://cateroute.com','founder':[{'@id':P},{'@type':'Person','name':'Joseph Davis Chamdani','url':'https://joechamdani.com/'}]},
  'affiliation':{'@type':'CollegeOrUniversity','name':'University of Washington Foster School of Business'},'address':{'@type':'PostalAddress','addressLocality':'Seattle','addressRegion':'WA','addressCountry':'US'},
  'award':["Annual Dean's List, 2025 to 2026",'1st place, Claude Hackathon @ UW, 2025'],'knowsAbout':['Finance','Information Systems','Strategy','Product management','Product design','Artificial intelligence'],
  'sameAs':['https://www.linkedin.com/in/juwita-jessica-pangestu/','https://www.instagram.com/juwitajessicaa/','https://github.com/JuwitaJessicaP','https://medium.com/@jessica.fiona2004']},
 {'@type':'CreativeWork','@id':URL+'#transfer','name':'AI Transfer Evaluation Tool','url':'https://transfer.joechamdani.cloud/','contributor':{'@id':P},'award':'1st place, Claude Hackathon @ UW, 2025','description':'A tool that turns transcripts into UW transfer-equivalency reports.'},
 {'@type':'CreativeWork','@id':URL+'#ishowstream','name':'IShowStream','url':'https://medium.com/@jessica.fiona2004/ishowstream-ai-that-reads-twitch-chat-so-streamers-dont-miss-a-moment-112342be7e32','contributor':{'@id':P},'description':'Five real-time AI agents for Twitch chat, made for the Google Cloud Run Hackathon.'}]},ensure_ascii=False)
title=lambda t,i='':f'<h2 class="title"{f" id={i}" if i else ""}><span>{t}</span></h2>'
page=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<meta name="robots" content="{'noindex' if PREVIEW else 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="{URL}">
<meta name="author" content="Juwita Jessica Pangestu">
<meta name="theme-color" content="#9e4b30">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Juwita Jessica Pangestu">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="{URL}share-v2.jpg">
<meta property="og:image:secure_url" content="{URL}share-v2.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{ALT}">
<meta property="profile:first_name" content="Juwita Jessica">
<meta property="profile:last_name" content="Pangestu">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}">
<meta name="twitter:image" content="{URL}share-v2.jpg">
<meta name="twitter:image:alt" content="{ALT}">
<link rel="icon" href="favicon.ico?v=2" sizes="16x16 32x32 48x48">
<link rel="icon" href="icons/icon-192.png?v=2" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png?v=2">
<link rel="manifest" href="site.webmanifest">
<link rel="alternate" type="text/plain" href="llms.txt" title="Plain text summary">
<script type="application/ld+json">{LD}</script>
<script>{INLINE}</script>
<script defer src="https://analytics.joechamdani.com/script.js" data-website-id="772c43af-0c9b-4e80-b035-1ed3710b19d6" data-domains="juwitajessica.com"></script>
<link rel="preload" href="fonts/waterfall.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/urbanist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top"><nav aria-label="Main"><a href="#home">Home</a><a href="#about">About Me</a><a href="#experience">Experience</a></nav></header>
<main>
<section class="first" id="home" aria-label="Introduction">
  <div class="photo">{hero1}</div>
  <h1 aria-label="Juwita Jessica Pangestu"><span aria-hidden="true"><span class="side juwita"><b>Juwita</b></span> <span class="jessica"><b>Jessica</b></span> <span class="side pangestu"><b>Pangestu</b></span></span></h1>
  <div class="photo front" aria-hidden="true">{hero2}</div>
  <a class="know" href="#about"><span>Get to know me</span><svg viewBox="0 0 70 92" aria-hidden="true"><path pathLength="1" d="M10 6C44 8 58 34 38 46C22 55 14 36 30 32C52 27 52 62 40 84"/><path pathLength="1" d="M25 69C31 75 36 80 39.500 85.500C44 79 51 73 59 69"/></svg></a>
</section>

<section class="about wrap" id="about">
  <img class="leaf" src="img/leaf-light.webp" alt="" aria-hidden="true" loading="lazy">
  {title('About me')}
  <div class="hello">
    {frame(img('brick',(640,1280),1280,1600,'Jessica in a cream vest and camel trousers beside a green hedge','(max-width:760px) 82vw, 40vw'),'big')}
    <div class="say">
      <p class="words">{about}</p>
      <div class="school"><img src="logos/logo-uw.webp" width="64" height="64" alt="University of Washington" loading="lazy"><p><b>UW Foster School of Business</b>Finance &amp; Information Systems. Annual Dean’s List, 2025 to 2026.</p></div>
      <p class="open">Based in Seattle, WA. Open to full-time roles in strategy, finance and product, 2027.</p>
    </div>
  </div>
  <div class="after">
    <div class="list"><p>After class, you’ll find me</p><ul><li>singing</li><li>playing tennis</li><li>making digital art</li><li>exploring</li></ul></div>
    {frame(img('snow',(480,950),950,1187,'Jessica in a white puffer jacket in the snow, pine trees behind her','(max-width:760px) 52vw, 24vw'),'f1','.05')}
    {frame(img('cafe',(480,950),950,1187,'Jessica in a cream sweater at a cafe table','(max-width:760px) 40vw, 19vw'),'f2','-.05')}
  </div>
</section>

<section class="band" aria-label="In one line">
  <picture><source media="(max-aspect-ratio:1/1)" srcset="img/hill-tall-900.webp 900w, img/hill-tall-1400.webp 1400w" sizes="100vw"><img loading="lazy" src="img/hill-2560.webp" srcset="img/hill-1600.webp 1600w, img/hill-2560.webp 2560w, img/hill-3648.webp 3648w" sizes="100vw" width="2560" height="1642" alt="Jessica with her arms crossed on a green hillside under a blue sky"></picture>
  <p>Finance, strategy and AI, shaped with creativity.</p>
</section>

<section class="exp wrap" id="experience">
  {title('Experience')}
  <article class="job">
    {frame('<video muted loop playsinline preload="none" poster="media/cateroute-poster.webp" width="900" height="972" aria-label="Cateroute on a phone, following a catering order"><source src="media/cateroute.mp4" type="video/mp4"></video>')}
    <div class="tell" data-r><img class="logo" src="logos/logo-cateroute.svg" width="64" height="64" alt="" loading="lazy"><h3>Cateroute</h3><p class="role">Co-founder, Oct 2026 to now. Seattle, WA</p>
      <p>I co-founded Cateroute with Joseph Davis Chamdani. It’s software that keeps catering and banquet teams in sync, from the order to cleanup. We’re in early development, with a demo you can try.</p>{ul(['Operations and design','Software for caterers, hotels and venues','A working demo on sample data'])}<a class="go" href="https://cateroute.com">Visit Cateroute</a></div>
  </article>
  <article class="job flip">
    {frame(img('whitespace',(800,),800,799,'Jessica with two Whitespace Solutions teammates in front of the company sign','(max-width:760px) 82vw, 42vw'))}
    <div class="tell" data-r><img class="logo" src="logos/logo-whitespace.webp" width="64" height="64" alt="" loading="lazy"><h3>Whitespace Solutions</h3><p class="role">Product Manager Intern, Jul to Sep 2026. Jakarta, Indonesia</p>
      <p>I ran the competitive research behind the company’s pivot to an AI sales coaching product, then designed and prototyped all 20 product menus in six weeks. I learned how strategy turns into real product decisions.</p>{ul(['Competitive analysis of AI sales-roleplay platforms (APAC &amp; US)','Workflows and UI for all 20 product menus','Discovery interviews for a new AI HR platform'])}</div>
  </article>
  <h3 class="sub">More work</h3><ul class="rows">{''.join(row(i,*w) for i,w in enumerate(work))}</ul>
  <h3 class="sub">Leadership</h3><ul class="rows">{''.join(row(i+9,*w) for i,w in enumerate(lead))}</ul>
</section>

<section class="proj wrap" id="projects">
  <img class="leaf" src="img/leaf-light.webp" alt="" aria-hidden="true" loading="lazy">
  {title('Projects')}
  <div class="pair">
    <article>{frame(img('transfer',(1200,),1200,854,'Transfer evaluation report with sample data','(max-width:760px) 88vw, 50vw'))}
      <div data-r><h3>AI Transfer Evaluation Tool</h3><p class="role"><img src="logos/logo-claude.svg" width="22" height="22" alt="">1st place, Claude Hackathon @ UW, Nov 2025</p><p>I shaped the product and the winning pitch for a tool that turns transcripts into UW transfer-equivalency reports, built around real student and advisor pain points.</p><a class="go" href="https://transfer.joechamdani.cloud/">Try the demo</a></div></article>
    <article>{frame(img('ishowstream',(1200,),1200,854,'IShowStream home page','(max-width:760px) 88vw, 40vw'))}
      <div data-r><h3>IShowStream</h3><p class="role"><img src="logos/logo-google.webp" width="22" height="22" alt="">Google Cloud Run Hackathon, Oct 2025</p><p>I used market and competitor research to position the product and scope an MVP of five real-time AI agents for Twitch chat.</p><a class="go" href="https://medium.com/@jessica.fiona2004/ishowstream-ai-that-reads-twitch-chat-so-streamers-dont-miss-a-moment-112342be7e32">Read my write-up</a></div></article>
  </div>
  <article class="bnpl" data-r><h3>BNPL Strategy Analysis</h3><div><p class="role"><img src="logos/logo-uw.webp" width="22" height="22" alt="">Case competition, Unify @ UW</p><p>I formulated a shared-risk BNPL market entry strategy by analyzing industry trends and customer segments, presenting a phased rollout and risk mitigation plan that balanced revenue growth with credit risk exposure.</p></div></article>
</section>
</main>
<footer class="bye" id="contact">
  <div class="shade" aria-hidden="true"><img class="leaf" src="img/leaf-light.webp" alt="" loading="lazy"></div>
  <div class="wrap">
    <div class="ask">
      <h2>Whether it’s an opportunity, a collaboration, or just to say hi, my inbox is always open.</h2>
      <p class="mail"><a href="mailto:jessica.fiona2004@gmail.com">jessica.fiona2004@gmail.com</a></p>
      <p class="ways"><button type="button" class="copy" hidden>Copy email</button><a href="https://www.linkedin.com/in/juwita-jessica-pangestu/">LinkedIn</a></p>
    </div>
    {frame(img('bench',(560,1120),1120,1400,'Jessica smiling on a stone bench under green trees','(max-width:760px) 70vw, 30vw'))}
    <p class="love title"><span>with love, Jessica</span></p>
    <div class="end"><p>© 2026 Juwita Jessica Pangestu</p><nav aria-label="Footer"><a href="#about">About Me</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#home">Back to top</a></nav></div>
  </div>
</footer>
<script src="main.js"></script>
</body>
</html>
'''
(R/'site/index.html').write_text(page)

# ---- files for search engines, link previews and the server ----
W=lambda n,t:(R/'site'/n).write_text(t)
today=datetime.date.today()
W('robots.txt',f'User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nAllow: /\n\nSitemap: {URL}sitemap.xml\n')
W('sitemap.xml',f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n  <url><loc>{URL}</loc><lastmod>{today}</lastmod>'+''.join(f'\n    <image:image><image:loc>{URL}img/{n}.webp</image:loc></image:image>' for n in ('sf-tall-1840','brick-1280','snow-950','cafe-950','hill-2560','bench-1120'))+f'\n  </url>\n</urlset>\n')
W('site.webmanifest',json.dumps({'name':'Juwita Jessica Pangestu','short_name':'Jessica','icons':[{'src':f'/icons/icon-{n}.png?v=2','sizes':f'{n}x{n}','type':'image/png'} for n in (192,512)],'theme_color':'#9e4b30','background_color':'#ffffff','start_url':'/','display':'browser'},indent=2)+'\n')
PLACE={'Lemon8':'Malang, Indonesia','Gajahmada Graha Hotel':'Malang, Indonesia','Ogura Cake Business':'Malang, Indonesia','University of Washington':'Seattle, WA','Bellevue College Indonesian Club':'Bellevue, WA','Business Leadership Community':'Bellevue, WA'}
def entry(w): return f'### {w[1]}\n{w[2]}, {w[3]}. {PLACE[w[1]]}.\n\n{w[5]}\n\n'+'\n'.join('- '+x for x in w[6])+'\n'
NL='\n'
W('llms.txt',f"""# Juwita Jessica Pangestu

> {html.unescape(DESC)}

This is the plain text version of {URL}, her personal website. Text written as "I" is in Jessica's own words.

## Key facts
- Full name: Juwita Jessica Pangestu. She goes by Jessica. Pronouns: she/her.
- Based in: Seattle, WA
- Studies: Finance & Information Systems, University of Washington Foster School of Business
- Now: Co-founder of Cateroute, since October 2026
- Most recent internship: Product Manager Intern, Whitespace Solutions, July to September 2026
- Looking for: full-time roles in strategy, finance and product, 2027
- Awards: Annual Dean’s List, 2025 to 2026. 1st place, Claude Hackathon @ UW, November 2025
- After class: singing, tennis, digital art and exploring

## About
{about}

## Experience

### Cateroute
Co-founder, Oct 2026 to now. Seattle, WA. https://cateroute.com

I co-founded Cateroute with Joseph Davis Chamdani. It’s software that keeps catering and banquet teams in sync, from the order to cleanup. We’re in early development, with a demo you can try.

- Operations and design
- Software for caterers, hotels and venues
- A working demo on sample data

### Whitespace Solutions
Product Manager Intern, Jul to Sep 2026. Jakarta, Indonesia.

I ran the competitive research behind the company’s pivot to an AI sales coaching product, then designed and prototyped all 20 product menus in six weeks. I learned how strategy turns into real product decisions.

- Competitive analysis of AI sales-roleplay platforms (APAC & US)
- Workflows and UI for all 20 product menus
- Discovery interviews for a new AI HR platform

{NL.join(map(entry,work))}
## Leadership

{NL.join(map(entry,lead))}
## Projects

- [AI Transfer Evaluation Tool](https://transfer.joechamdani.cloud/): 1st place, Claude Hackathon @ UW, Nov 2025. I shaped the product and the winning pitch for a tool that turns transcripts into UW transfer-equivalency reports, built around real student and advisor pain points.
- [IShowStream](https://medium.com/@jessica.fiona2004/ishowstream-ai-that-reads-twitch-chat-so-streamers-dont-miss-a-moment-112342be7e32): Google Cloud Run Hackathon, Oct 2025. I used market and competitor research to position the product and scope an MVP of five real-time AI agents for Twitch chat.
- BNPL Strategy Analysis: case competition, Unify @ UW. I formulated a shared-risk BNPL market entry strategy by analyzing industry trends and customer segments, presenting a phased rollout and risk mitigation plan that balanced revenue growth with credit risk exposure.

## Contact and profiles
- Email: jessica.fiona2004@gmail.com
- [LinkedIn](https://www.linkedin.com/in/juwita-jessica-pangestu/)
- [Medium](https://medium.com/@jessica.fiona2004)
- [GitHub](https://github.com/JuwitaJessicaP)
- [Instagram](https://www.instagram.com/juwitajessicaa/)
""")
W('404.html',"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found | Juwita Jessica Pangestu</title><meta name="robots" content="noindex">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/style.css"></head>
<body class="lost"><main><h1 class="title"><span>Not here</span></h1><p>This page doesn’t exist, or it has moved.</p><p><a href="/">Go to Jessica’s home page</a></p></main></body></html>
""")
W('index.md',(R/'site/llms.txt').read_text())  # same text, sent when an AI tool asks for Markdown
sha=base64.b64encode(hashlib.sha256(INLINE.encode()).digest()).decode()
W('.htaccess',f"""ErrorDocument 404 /404.html
Options -Indexes
DirectoryIndex index.html
RewriteEngine On
RewriteCond %{{HTTPS}} off [OR]
RewriteCond %{{HTTP_HOST}} ^www\\. [NC]
RewriteRule ^(.*)$ {URL}$1 [R=301,L]
# AI tools that ask for Markdown get the plain text version of the page
RewriteCond %{{HTTP_ACCEPT}} text/markdown [NC]
RewriteRule ^(index\\.html)?$ index.md [L]
AddType image/webp .webp
AddType application/manifest+json .webmanifest
AddType text/markdown .md
AddCharset utf-8 .md
AddDefaultCharset utf-8
<IfModule mod_headers.c>
Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'sha256-{sha}' https://analytics.joechamdani.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://analytics.joechamdani.com; frame-ancestors 'self'; base-uri 'self'; form-action 'none'"
<FilesMatch "\\.(webp|jpg|png|ico|svg|mp4|woff2)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
# The cutout layers only make sense on top of the full photo, so search engines skip them
<FilesMatch "-front-[0-9]+\\.webp$">
Header set X-Robots-Tag "noindex"
</FilesMatch>
# Tells AI tools where the plain text versions are
<FilesMatch "^index\\.html$">
Header set Link '</llms.txt>; rel="alternate"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"'
Header merge Vary Accept
</FilesMatch>
<FilesMatch "^index\\.md$">
Header set Link '<{URL}>; rel="canonical"'
Header merge Vary Accept
</FilesMatch>
<FilesMatch "\\.(html|css|js|txt|md|xml|webmanifest)$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml text/plain application/xml
</IfModule>
""")
