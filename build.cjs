// Only ship the site and the public documents referenced by its data.
const fs = require('node:fs')
const path = require('node:path')
const profile = require('./data.js')
require('./sync-profile.cjs')

const output = path.join(__dirname, 'dist')
const files = new Set([
  'googleb8fced26bf4bb56c.html',
  'markup.js', 'zn.svg', 'pointer.svg', 'pointer.js', 'app.js', 'data.js', 'art.js',
  'sections.js', 'previews.js', 'certificates.js', 'contact.js', 'style.css',
  'sections.css', 'showcase.css', 'certificates.css', 'contact.css',
  profile.photo, profile.shareImage, profile.cv, ...profile.certificates.map(row => row[5]),
  ...profile.projects.map(project => project.image)
])
for (const file of files) {
  if (!file || /^https:\/\//.test(file)) continue
  if (path.isAbsolute(file) || file.split(/[\\/]/).includes('..')) throw Error('Invalid asset path')
  const dest = path.join(output, file)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.copyFileSync(path.join(__dirname, file), dest)
}
// Keep the editable source lightweight. Publish fully populated HTML.
const {render,esc}=require('./markup.js')(profile)
const {nav, social, stats, sections, footer}=render()
let html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8')
for(const [key,value] of Object.entries({navigation:nav,social,stats,sections,footer})){
  const marker='<!-- '+key+' -->'
  if(!html.includes(marker))throw Error('Missing HTML slot: '+key)
  html=html.replace(marker,()=>value)
}
if(profile.cv)html=html.replace('class="outline cv" download',()=>`class="outline cv" download href="${esc(profile.cv)}"`)
fs.writeFileSync(path.join(output,'index.html'),html)
const url = new URL(profile.siteUrl)
fs.writeFileSync(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + new URL('sitemap.xml', url) + '\n')
const portrait = profile.photo ? new URL(profile.photo, url).href : null
fs.writeFileSync(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${esc(url.href)}</loc>${portrait ? `
    <image:image><image:loc>${esc(portrait)}</image:loc></image:image>` : ''}
  </url>
</urlset>
`)
