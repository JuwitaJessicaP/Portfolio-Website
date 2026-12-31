// node tools/share.cjs : draws site/share-v2.jpg, the 1200x630 link preview (tools/serve.py must be running, needs playwright)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
await p.goto('http://127.0.0.1:4450/404.html');
await p.setContent(`<style>
@font-face{font-family:W;src:url(/fonts/waterfall.woff2)}@font-face{font-family:U;src:url(/fonts/urbanist.woff2);font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;display:flex;background:#9e4b30;color:#fff6e9;font-family:U;overflow:hidden}
.t{width:680px;padding:56px 0 56px 60px;display:flex;flex-direction:column}
.j{width:84px;height:84px;border:2px solid #fff6e9}
.s{font:170px/1 W;margin:44px 0 0 -4px;white-space:nowrap}
.n{font-size:41px;font-weight:600;margin-top:12px;white-space:nowrap}
.r{font-size:31px;line-height:1.35;font-weight:500;margin-top:14px}
.p{flex:1;background:url(/img/sf-tall-1840.webp) 54% 100%/165% auto no-repeat}
</style><div class="t"><img class="j" src="/icons/icon-512.png"><p class="s">Jessica</p><p class="n">Juwita Jessica Pangestu</p><p class="r">Finance &amp; Information Systems, UW Foster<br>Co-founder of Cateroute</p></div><div class="p"></div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.screenshot({path:path.join(__dirname,'..','site','share-v2.jpg'),type:'jpeg',quality:90});await b.close()})();
