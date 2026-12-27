// Render this local layout in a 1200 x 630 browser viewport when the brand changes.
const fs=require('node:fs')
const p=require('../data.js')
const html=fs.readFileSync('index.html','utf8')
const outline=html.match(/<clipPath id="zain-outline"[\s\S]*?<\/clipPath>/)[0]
const signature=html.match(/<svg class="flourish"[\s\S]*?<\/svg>/)[0]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
fs.mkdirSync('test-output',{recursive:true})
fs.writeFileSync('test-output/share.html',`<!doctype html><html lang="en"><meta charset="utf-8">
<style>
body{margin:0;color:#f3f7ff;font:22px "Segoe UI",sans-serif;background:#070c15}
main{width:1200px;height:630px;overflow:hidden;position:relative;isolation:isolate;
background:radial-gradient(ellipse 370px 400px at 71% 58%,#20c6a480,transparent),
radial-gradient(ellipse 345px 400px at 90% 45%,#4f70ff85,transparent),
linear-gradient(95deg,#070d16 20%,transparent 76%),
repeating-linear-gradient(90deg,#bdebff0a 0 1px,transparent 1px 60px),
repeating-linear-gradient(0deg,#bdebff0a 0 1px,transparent 1px 60px)}
.brand{position:absolute;left:72px;top:64px;width:107px}
.name{position:absolute;left:72px;top:190px}
h1{font:bold 96px/1.09 "Segoe UI",sans-serif;letter-spacing:-6px;margin:0}
span,h2{color:#64f2d5}
h2{font:600 33px "Segoe UI",sans-serif;letter-spacing:-1px;margin:18px 0}
p{color:#c6d0e1;display:flex;gap:10px;align-items:center}
p svg{fill:none;stroke:currentColor;stroke-width:1.7}
footer{position:absolute;bottom:67px;left:72px;color:#99b1c4;font:23px Consolas,monospace}
.portrait{width:530px;position:absolute;bottom:0;right:12px;clip-path:url(#zain-outline);mask-image:linear-gradient(black 77%,transparent)}
.flourish{position:absolute;bottom:48px;right:50px;width:176px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}
.rings{position:absolute;right:-64px;top:-40px;opacity:.35;mask-image:linear-gradient(90deg,transparent 8%,black 24%),linear-gradient(black 60%,transparent 85%);mask-composite:intersect}
</style>
<main>
<svg width="0" height="0"><defs>${outline}</defs></svg>
<svg class="rings" width="670" height="670" viewBox="-335 -335 670 670" fill="none" stroke="#7cdffb">
${Array.from({length:13},(_,i)=>'<ellipse rx="'+(254+i*6)+'" ry="'+(227+i*3)+'" transform="rotate('+(i*6-42)+')"/>').join('')}</svg>
<img class="brand" src="../zn.svg">
<div class="name"><h1>${esc(p.name)}<span>.</span></h1><h2>${esc(p.role)}</h2>
<p><svg width="24" height="24" viewBox="0 0 24 24"><path d="M20 10Q20 15 12 22Q4 15 4 10A8 8 0 0 1 20 10Z"/><circle cx="12" cy="10" r="3"/></svg>${esc(p.location)}</p></div>
<img class="portrait" src="../${esc(p.photo)}">
${signature}
<footer>${esc(new URL(p.siteUrl).host)}</footer>
</main></html>`)
