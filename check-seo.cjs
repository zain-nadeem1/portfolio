// Run after building. Check the actual files served by Vercel.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const p = require('./data.js')
const read = file => fs.readFileSync(path.join(__dirname,'dist',file))
const html = read('index.html').toString()
const head = html.split('</head>')[0]
// Check the response body independently of JSON-LD and browser scripts.
const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
const {esc} = require('./markup.js')(p)
function checkContent(value) {
  assert.ok(main.includes(esc(value)), 'Missing static content: '+value)
}
for (const project of p.projects) {
  checkContent(project.name)
  checkContent(project.description)
  if (project.source) assert.ok(main.includes('href="'+esc(project.source)+'"'))
}
for (const item of p.education) checkContent(item.school)
for (const [,role,organization] of p.experience) [role,organization].forEach(checkContent)
for (const [title] of p.certificates) checkContent(title)
Object.values(p.skills).flat().forEach(checkContent)
checkContent(p.email)
if (p.cv) assert.ok(main.includes('href="'+esc(p.cv)+'"'))
const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match=>match[1])
assert.equal(new Set(ids).size,ids.length,'Duplicate HTML IDs')
const url = new URL(p.siteUrl)
const absolute = value => new URL(value,url).href
assert.equal((head.match(/rel="canonical"/g)||[]).length,1)
assert.ok(head.includes('rel="canonical" href="'+url.href+'"'))
assert.ok(!head.includes('noindex'))
const [site,page] = JSON.parse(head.split('<script type="application/ld+json">')[1].split('</script>')[0])['@graph']
assert.equal(site['@type'],'WebSite')
assert.equal(page['@type'],'ProfilePage')
assert.equal(page.isPartOf['@id'],site['@id'])
assert.equal(page.mainEntity['@id'],site.publisher['@id'])
assert.equal(page.author['@id'],page.mainEntity['@id'])
assert.equal(page.mainEntity.url,url.href)
assert.equal(site.name,p.name)
assert.equal(page.mainEntity.name,p.fullName||p.name)
if(p.fullName && p.fullName!==p.name) assert.equal(page.mainEntity.alternateName,p.name)
assert.ok(head.includes('<title>'+esc(p.name)+' — '))
assert.ok(head.includes('<meta name="author" content="'+esc(p.name)+'">'))
if(p.photo){
  const portrait = absolute(p.photo)
  assert.equal(page.mainEntity.image,portrait)
  assert.equal(page.primaryImageOfPage.contentUrl,portrait)
  assert.equal(page.primaryImageOfPage.name,p.name)
  const hero = main.match(/<div class="picture">(<img [^>]+>)/)[1]
  assert.ok(hero.includes('src="'+esc(p.photo)+'"'))
  assert.ok(hero.includes('alt="'+esc(p.fullName||p.name)+'"'))
  assert.ok(read('sitemap.xml').toString().includes('<image:loc>'+esc(portrait)+'</image:loc>'))
}
assert.deepEqual(page.mainEntity.sameAs,[p.github,p.linkedin,p.aboutMe].filter(Boolean))
const profiles = Array.from(head.matchAll(/<link rel="me" href="([^"]+)">/g), match=>match[1])
assert.deepEqual(profiles,page.mainEntity.sameAs.map(esc))
assert.equal(new Set(profiles).size,profiles.length,'Duplicate identity links')
for(const account of [p.github,p.linkedin].filter(Boolean)){
  assert.ok(main.includes('href="'+esc(account)+'"'),'Missing visible profile link: '+account)
}
assert.equal(page.mainEntity.hasCredential.length,p.certificates.length)
assert.equal(page.mentions.length,p.projects.length)
assert.equal(new Set(page.mentions.map(x=>x['@id'])).size,p.projects.length)
for(const [i,item] of page.mentions.entries()){
  assert.equal(item.codeRepository,p.projects[i].source)
  assert.equal(item.author?.['@id']||item.contributor?.['@id'],p.projects[i].credit?page.mainEntity['@id']:undefined)
}
const banner = read(p.shareImage)
assert.deepEqual([banner.readUInt32BE(16),banner.readUInt32BE(20)],[1200,630])
for(const tag of ['og:image','twitter:image'])assert.ok(head.includes('"'+tag+'" content="'+absolute(p.shareImage)+'"'))
assert.match(head,/<meta name="google-site-verification" content="[^"]+"/)
const proof = fs.readdirSync(path.join(__dirname,'dist')).find(file=>/^google[a-z0-9]+[.]html$/.test(file))
assert.equal(read(proof).toString().trim(),'google-site-verification: '+proof)
assert.ok(read('robots.txt').toString().includes(absolute('sitemap.xml')))
assert.ok(read('sitemap.xml').toString().includes('<loc>'+url.href+'</loc>'))
console.log('Passed static content, metadata, identity, social card, Google verification and discovery checks.')
