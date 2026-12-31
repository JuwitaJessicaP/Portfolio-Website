// Draws the README pictures in docs/: framed screens and a short tour of the page.
// PW=<playwright-core> node tools/readme.cjs   (needs Chrome, cwebp and Pillow; preview server running)
const path=require('path'),fs=require('fs'),os=require('os'),{execFileSync:run}=require('child_process'),{chromium}=require(process.env.PW||'playwright-core');
const R=path.join(__dirname,'..'),D=path.join(R,'docs'),T=fs.mkdtempSync(path.join(os.tmpdir(),'readme-')),U=process.env.URL||'http://127.0.0.1:4450/';
(async()=>{fs.mkdirSync(D,{recursive:true});const b=await chromium.launch({channel:'chrome'});
const shot=async(n,w,h,sel)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:w<500?2:1.2});await p.goto(U,{waitUntil:'networkidle'});await p.waitForTimeout(sel?300:4300);if(sel){await p.evaluate(s=>{document.documentElement.style.scrollBehavior='auto';scrollTo(0,document.querySelector(s).getBoundingClientRect().top+scrollY)},sel);await p.waitForTimeout(3200)}await p.screenshot({path:`${T}/${n}.png`});await p.close()};
const tour=async()=>{const p=await b.newPage({viewport:{width:1200,height:720}});await p.goto(U,{waitUntil:'networkidle'});await p.evaluate(()=>document.documentElement.style.scrollBehavior='auto');await p.reload();
 const H=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);let i=0;const N=110,t0=Date.now();for(;i<N;i++){const k=Math.max(0,(i-16)/(N-24)),e=Math.min(1,k);await p.evaluate(y=>scrollTo(0,y),e*H);await p.screenshot({path:`${T}/f${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:92});const w=t0+(i+1)*140-Date.now();if(w>0)await p.waitForTimeout(w)}
 run('python3',['-c',`
import sys,glob
from PIL import Image
f=[Image.open(x).convert('RGB').resize((800,480),Image.LANCZOS) for x in sorted(glob.glob(sys.argv[1]+'/f*.jpg'))]
f[0].save(sys.argv[2],save_all=True,append_images=f[1:],duration=[140]*(len(f)-1)+[1800],loop=0,quality=46,method=4)`,T,`${D}/tour.webp`]);await p.close()};
await Promise.all([shot('a',1440,900),shot('b',1440,900,'#experience'),shot('c',390,844,'#about'),tour()]);
const u=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64'),w=f=>'data:image/webp;base64,'+fs.readFileSync(path.join(R,'site/img',f)).toString('base64');
const fr=(n,s)=>`<div class="frame" style="position:absolute;translate:none;--wood:16px;--mat:22px;${s}"><i></i><i></i><i></i><i></i><div class="mat"><div class="pic"><img src="${u(`${T}/${n}.png`)}"></div></div></div>`;
let css=fs.readFileSync(path.join(R,'site/style.css'),'utf8').replace(/url\(img\/(oak-[hv]\.webp)\)/g,(m,f)=>`url(${w(f)})`);
const p=await b.newPage({viewport:{width:1600,height:860},reducedMotion:'reduce'});
await p.setContent(`<style>${css}</style><div style="position:relative;width:1600px;height:860px;overflow:hidden;background:#9e4b30;isolation:isolate"><img src="${w('leaf-light.webp')}" style="position:absolute;left:-150px;top:-200px;width:1900px;mix-blend-mode:multiply;opacity:.5">${fr('a','left:70px;top:70px;width:820px')}${fr('b','left:640px;top:330px;width:660px')}${fr('c','left:1215px;top:110px;width:320px')}</div>`,{waitUntil:'load'});
await p.waitForTimeout(500);await p.screenshot({path:`${T}/s.png`});run('cwebp',['-quiet','-q','84',`${T}/s.png`,'-o',`${D}/screens.webp`]);await b.close();fs.rmSync(T,{recursive:true})})();
