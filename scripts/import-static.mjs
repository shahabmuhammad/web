import fs from 'node:fs/promises';
import path from 'node:path';
const { parseDocument } = await import(process.env.HTMLPARSER2_PATH || 'htmlparser2');

const root = path.resolve(import.meta.dirname, '..');
const source = path.resolve(root, '../site');
import { existsSync } from 'node:fs';
if (!existsSync(source)) { console.log('No ../site folder: using committed content.'); process.exit(0); }
const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const booleanAttrs = new Set(['allowfullscreen','async','autofocus','autoplay','checked','controls','default','defer','disabled','formnovalidate','hidden','inert','ismap','itemscope','loop','multiple','muted','nomodule','novalidate','open','playsinline','readonly','required','reversed','selected']);
const numericAttrs = new Set(['cols','colSpan','high','low','max','maxLength','min','minLength','rowSpan','rows','size','span','start','step']);
const attrNames = { class:'className', for:'htmlFor', tabindex:'tabIndex', readonly:'readOnly', novalidate:'noValidate', colspan:'colSpan', rowspan:'rowSpan', maxlength:'maxLength', minlength:'minLength', autocomplete:'autoComplete', autofocus:'autoFocus', crossorigin:'crossOrigin', srcset:'srcSet', datetime:'dateTime', hreflang:'hrefLang', cellpadding:'cellPadding', cellspacing:'cellSpacing', frameborder:'frameBorder', contenteditable:'contentEditable', onerror:'onError', 'stroke-width':'strokeWidth', 'stroke-dasharray':'strokeDasharray', 'stroke-dashoffset':'strokeDashoffset', 'stroke-linecap':'strokeLinecap', 'stroke-linejoin':'strokeLinejoin', 'fill-rule':'fillRule', 'clip-rule':'clipRule', 'font-family':'fontFamily', 'font-size':'fontSize', 'text-anchor':'textAnchor', 'dominant-baseline':'dominantBaseline', viewbox:'viewBox', preserveaspectratio:'preserveAspectRatio', 'xlink:href':'xlinkHref' };
const escText = (s) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('{','{"{"}').replaceAll('}','{"}"}');
const escAttr = (s) => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('{','&#123;').replaceAll('}','&#125;');
function styleObject(value) {
  return Object.fromEntries(value.split(';').map(x => x.trim()).filter(Boolean).map(item => {
    const i=item.indexOf(':'); const k=item.slice(0,i).trim(); const v=item.slice(i+1).trim();
    const key=k.startsWith('--')?`'${k}'`:k.replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
    return [key,v];
  }));
}
function styleExpression(value) {
  return `{{${Object.entries(styleObject(value)).map(([k,v])=>`${k}: ${JSON.stringify(v)}`).join(', ')}} as import('react').CSSProperties}`;
}
function cleanHref(href, lang, slug) {
  if (!href || /^(?:[a-z]+:|\/\/|#|mailto:|tel:)/i.test(href)) return href;
  const hash=href.includes('#')?href.slice(href.indexOf('#')):'';
  let dest=href.split('#')[0].split('?')[0];
  dest=path.posix.normalize(path.posix.join('/', path.posix.dirname(slug==='index'?'index.html':`${slug}.html`), dest));
  dest=dest.replace(/\.html$/,'');
  if (dest==='/index') dest='/';
  if (dest.endsWith('/index')) dest=dest.slice(0,-5)||'/';
  return `${lang==='ar' && !dest.startsWith('/ar')?`/ar${dest==='/'?'':dest}`:dest}${hash}`;
}
function cleanAsset(src,lang,slug) {
  if(!src||/^(?:[a-z]+:|\/\/|\/|data:|#)/i.test(src)) return src;
  const file=lang==='ar'?`ar/${slug}.html`:`${slug}.html`;
  const dest=path.posix.normalize(path.posix.join('/',path.posix.dirname(file),src.split(/[?#]/)[0]));
  return `${dest.startsWith('/')?dest:`/${dest}`}${src.includes('?')?`?${src.split('?')[1].split('#')[0]}`:''}${src.includes('#')?`#${src.split('#').pop()}`:''}`;
}
function render(node, lang, slug, inSvg=false) {
  if (node.type==='text') return escText(node.data);
  if (node.type==='comment' || node.type==='directive' || node.type==='script' || node.type==='style') return '';
  if (!node.name) return (node.children||[]).map(n=>render(n,lang,slug)).join('');
  let tag=node.name; const svg=inSvg||tag==='svg'; const attrs=[];
  for (const [raw,val] of Object.entries(node.attribs||{})) {
    if(lang==='ar'&&node.attribs?.hreflang==='ar'&&(raw==='hreflang'||raw==='lang')) { attrs.push(`${raw==='hreflang'?'hrefLang':'lang'}="en"`); continue; }
    if(raw==='onsubmit'||raw==='onchange'||raw==='oninput'||raw==='onclick') continue;
    if(raw==='onerror') continue;
    if(raw==='aria-current'&&val==='') continue;
    if(raw==='aria-invalid'&&val==='') { attrs.push(`aria-invalid="false"`); continue; }
    if (raw==='style') { attrs.push(`style=${styleExpression(val)}`); continue; }
    if (raw==='href' && tag==='a') {
      const targetLang=node.attribs?.hreflang||node.attribs?.lang;
      let cleaned=cleanHref(val,lang,slug);
      if(lang==='ar'&&targetLang==='ar') cleaned=slug==='index'?'/':`/${slug}`;
      if(targetLang==='en'&&lang==='ar') cleaned=cleanHref(val,'en',slug);
      if(targetLang==='ar'&&lang==='en') cleaned=cleanHref(val,'ar',slug);
      if (/^\/(?:ar(?:\/|$))?(?:[^?#]+)?$/.test(cleaned) && !/^(?:https?:)?\/\//.test(val)) { tag='Link'; attrs.push(`href="${escAttr(cleaned)}"`); continue; }
      attrs.push(`href="${escAttr(cleaned)}"`); continue;
    }
    if(raw==='src'&&tag==='img') { const asset=cleanAsset(val,lang,slug); attrs.push(`src="${escAttr(asset.replace(/^\/(?:\.\.\/)*images\//,'/images/'))}"`);continue; }
    const name=attrNames[raw]||((svg&&!raw.startsWith('aria-')&&!raw.startsWith('data-'))?raw.replace(/-([a-z])/g,(_,c)=>c.toUpperCase()):raw);
    if (val==='' && booleanAttrs.has(raw)) attrs.push(name);
    else if (numericAttrs.has(name) && /^-?\d+(?:\.\d+)?$/.test(val)) attrs.push(`${name}={${val}}`);
    else attrs.push(`${name}="${escAttr(val)}"`);
  }
  const open=`<${tag}${attrs.length?' '+attrs.join(' '):''}`;
  if (voidTags.has(node.name)) return `${open} />`;
  return `${open}>${(node.children||[]).map(n=>render(n,lang,slug,svg)).join('')}</${tag}>`;
}
function find(node, name) { if (node.name===name) return node; for(const c of node.children||[]){const r=find(c,name);if(r)return r;} }
function findAll(node, name, out=[]) { if (node?.name===name) out.push(node); for(const c of node?.children||[]) findAll(c,name,out); return out; }
function bodyShell(doc, name, last=false) { const matches=findAll(find(doc,'body')||doc,name); return last?matches.at(-1):matches[0]; }
function textContent(node) { return (node?.children||[]).map(x=>x.type==='text'?x.data:textContent(x)).join('').trim(); }
function getMeta(doc) {
  const head=find(doc,'head'), meta={};
  meta.title=textContent(find(head,'title'));
  meta.description=head?.children?.find(n=>n.name==='meta'&&n.attribs?.name==='description')?.attribs?.content||'';
  meta.og=Object.fromEntries((head?.children||[]).filter(n=>n.name==='meta'&&n.attribs?.property?.startsWith('og:')).map(n=>[n.attribs.property.slice(3),n.attribs.content]));
  meta.canonical=(head?.children||[]).find(n=>n.name==='link'&&n.attribs?.rel==='canonical')?.attribs?.href||'';
  meta.hreflang=(head?.children||[]).filter(n=>n.name==='link'&&n.attribs?.rel==='alternate').map(n=>({lang:n.attribs.hreflang,href:n.attribs.href}));
  meta.jsonLd=(head?.children||[]).filter(n=>n.name==='script'&&n.attribs?.type==='application/ld+json').map(n=>textContent(n));
  meta.header=bodyShell(doc,'header')?render(bodyShell(doc,'header'),'en','index'):'';
  meta.nav=find(bodyShell(doc,'header')||{},'nav')?render(find(bodyShell(doc,'header'),'nav'),'en','index'):'';
  meta.footer=bodyShell(doc,'footer',true)?render(bodyShell(doc,'footer',true),'en','index'):'';
  return meta;
}
async function writeFile(file, content) { await fs.mkdir(path.dirname(file),{recursive:true}); await fs.writeFile(file,content,'utf8'); if(content.includes('???')||content.includes('\uFFFD')) throw new Error(`Invalid replacement characters in ${file}`); }
const inputs=[];
for(const lang of ['en','ar']) {
  const dir=lang==='ar'?path.join(source,'ar'):source;
  async function scan(folder,base='') { for(const entry of await fs.readdir(folder,{withFileTypes:true})) { if(entry.isDirectory()){if(lang==='en'&&entry.name==='ar'&&!base)continue;await scan(path.join(folder,entry.name),base?`${base}/${entry.name}`:entry.name);continue;} if(entry.isFile()&&entry.name.endsWith('.html')) inputs.push({lang,file:path.join(folder,entry.name),slug:[base,entry.name.replace(/\.html$/,'')].filter(Boolean).join('/')}); } }
  await scan(dir);
}
const metadata={en:{},ar:{}};
const shells={en:{},ar:{}};
for (const stale of [path.join(root,'app','(en)','ar'),path.join(root,'app','(en)','index'),path.join(root,'app','ar','index')]) {
  await fs.rm(stale,{recursive:true,force:true});
}
for (const lang of ['en','ar']) await fs.rm(path.join(root,'content',lang),{recursive:true,force:true});
for(const item of inputs) {
  const html=await fs.readFile(item.file,'utf8'); const doc=parseDocument(html,{decodeEntities:true});
  const mains=findAll(find(doc,'body')||doc,'main'); const main=mains.length>1&&mains[0].attribs?.id==='main'?mains.at(-1):mains[0]; if(!main) throw new Error(`No main element in ${item.file}`);
  const markup=(main.children||[]).map(n=>render(n,item.lang,item.slug)).join('');
  const importLink=/<Link\b/.test(markup)?`import Link from 'next/link';\n`:'';
  const body=`${importLink}export default function PageContent(){return <>${markup}</>; }\n`;
  const key=item.slug==='index'?'index':item.slug;
  await writeFile(path.join(root,'content',item.lang,`${key}.tsx`),body);
  metadata[item.lang][key]=getMeta(doc);
  const pageMeta=metadata[item.lang][key];
  if(!pageMeta.jsonLd.length) pageMeta.jsonLd=[JSON.stringify({ '@context':'https://schema.org', '@type':'WebPage', name:pageMeta.title, description:pageMeta.description })];
  pageMeta.hreflang=pageMeta.hreflang.map(x=>{const target=x.lang==='ar'?'ar':'en';const clean=cleanHref(x.href,target,item.slug);return {...x,href:new URL(clean,'https://aisrtix.com').href};});
  if(pageMeta.canonical) pageMeta.canonical=new URL(cleanHref(pageMeta.canonical,item.lang,item.slug),'https://aisrtix.com').href;
  // Preserve source-level shell markup as metadata while rendering a route-aware shell from the app.
  const header=bodyShell(doc,'header'), footer=bodyShell(doc,'footer',true);
  metadata[item.lang][key].headerHtml=header?(header.children||[]).map(n=>render(n,item.lang,key)).join(''):'';
  metadata[item.lang][key].footerHtml=footer?(footer.children||[]).map(n=>render(n,item.lang,key)).join(''):'';
  if(key==='index'||key==='ai-solutions') shells[item.lang]={header:header?render(header,item.lang,key):'<header />',footer:footer?render(footer,item.lang,key):''};
}
for(const lang of ['en','ar']) {
  await writeFile(path.join(root,'content',lang,'meta.json'),JSON.stringify(metadata[lang],null,2)+'\n');
  const h=shells[lang].header||'<header />', f=shells[lang].footer||'';
  const linkImport=/<Link\b/.test(h+f)?"import Link from 'next/link';\n":"";
  await writeFile(path.join(root,'content',lang,'Shell.tsx'),`${linkImport}export function SiteHeader(){return <>${h}</>}\nexport function SiteFooter(){return <>${f}</>}\n`);
  const routeSlugs=Object.keys(metadata[lang]).filter(s=>s!=='404');
  for(const slug of routeSlugs) {
    const segment=slug==='index'?'':`/${slug}`;
    const routeParts=slug==='index'?[]:slug.split('/').filter(Boolean);
    const appDir=lang==='en'?path.join(root,'app','(en)',...routeParts):path.join(root,'app','ar',...routeParts);
    const relativeContent=path.relative(appDir,path.join(root,'content',lang,`${slug}.tsx`)).replaceAll('\\','/').replace(/\.tsx$/,'');
    const relativeMeta=path.relative(appDir,path.join(root,'content',lang,'meta.json')).replaceAll('\\','/');
    const importContent=relativeContent.startsWith('.')?relativeContent:`./${relativeContent}`;
    const importMeta=relativeMeta.startsWith('.')?relativeMeta:`./${relativeMeta}`;
    await writeFile(path.join(appDir,'page.tsx'),`import Content from '${importContent}';\nimport metadata from '${importMeta}';\nconst meta=metadata[${JSON.stringify(slug)}];\nexport function generateMetadata():import('next').Metadata{return {title:meta.title,description:meta.description,openGraph:meta.og as import('next').Metadata['openGraph'],alternates:{canonical:meta.canonical||undefined,languages:Object.fromEntries(meta.hreflang.map(x=>[x.lang,x.href]))}};}\nexport default function Page(){return <><Content/>{meta.jsonLd.map((item,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:item}} />)}</>;}\n`);
  }
}
const css=await fs.readFile(path.join(source,'css','style.css'),'utf8');
await writeFile(path.join(root,'app','globals.css'),css);
const design=await fs.readFile(path.join(source,'css','design.css'),'utf8');
await writeFile(path.join(root,'app','design.css'),design);
async function copyAssets(folder,rel='') { for(const entry of await fs.readdir(folder,{withFileTypes:true})) { const from=path.join(folder,entry.name), sub=rel?path.join(rel,entry.name):entry.name; if(entry.isDirectory()){await copyAssets(from,sub);continue;} if(/\.(?:png|jpe?g|gif|svg|webp|ico|woff2?)$/i.test(entry.name)){const dest=path.join(root,'public',sub);await fs.mkdir(path.dirname(dest),{recursive:true});await fs.copyFile(from,dest);} } }
await copyAssets(source);
console.log(`Imported ${inputs.length} source pages into Next.js content.`);
