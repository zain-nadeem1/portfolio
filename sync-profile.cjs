// Refresh the parts of the page read by crawlers that don't execute JavaScript.
const fs = require('node:fs')
const path = require('node:path')
const p = require('./data.js')
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const title = p.name+' — '+p.role
const fullName = p.fullName || p.name
const description = p.searchDescription || [p.name+', '+p.role+'.', p.intro].join(' ')
const url = p.siteUrl ? new URL(p.siteUrl) : null
if(url && (url.protocol!=='https:' || url.username || url.password || url.hash || url.search)){
  throw Error('Use a clean HTTPS homepage URL in siteUrl.')
}
const absolute = file => url && file ? new URL(file,url).href : undefined
const ref = key => ({'@id':url ? absolute('#'+key) : '#'+key})
const accounts = [p.github,p.linkedin,p.aboutMe].filter(link=>link?.startsWith('https://')&&!/your-handle|your-username/.test(link))
const person = {
  '@type':'Person', ...ref('person'),
  name:fullName,
  alternateName:fullName===p.name ? undefined : p.name,
  jobTitle:p.role,
  homeLocation:{'@type':'Place',name:p.location},
  affiliation:p.education[0] ? {'@type':'CollegeOrUniversity',name:p.education[0].school} : undefined,
  description:p.intro,
  url:url?.href,
  image:absolute(p.photo),
  sameAs:accounts,
  knowsAbout:[...new Set(p.projects.flatMap(project=>project.stack))],
  hasCredential:p.certificates.map(([name,issuer,,link,,file])=>({
    '@type':'EducationalOccupationalCredential',name,
    creator:{'@type':'Organization',name:issuer},
    image:absolute(file),url:link||undefined
  }))
}
const site = {
  '@type':'WebSite',...ref('website'),url:url?.href,
  name:p.name,alternateName:fullName,publisher:ref('person'),inLanguage:'en'
}
const page = {
  '@type':'ProfilePage',...ref('profile'),name:title,description,url:url?.href,
  isPartOf:ref('website'),mainEntity:person,author:ref('person'),inLanguage:'en',
  primaryImageOfPage:person.image ? {
    '@type':'ImageObject',url:person.image,contentUrl:person.image,
    name:p.name,caption:'Portrait of '+fullName
  } : undefined,
  mentions:p.projects.map(project=>({
    '@type':'SoftwareSourceCode',...ref('projects/'+project.slug),
    name:project.name,codeRepository:project.source||undefined,
    ...(project.credit==='author'?{author:ref('person')}:
      project.credit==='contributor'?{contributor:ref('person')}:{})
  }))
}
const schema = {'@context':'https://schema.org','@graph':[site,page]}
const image=absolute(p.shareImage||p.photo)
const imageAlt=p.shareImage?fullName+' — '+p.role:fullName
const meta = [
  '<title>'+escape(title)+'</title>',
  '<meta name="description" content="'+escape(description)+'">',
  '<meta name="author" content="'+escape(p.name)+'">',
  '<meta property="og:type" content="profile">',
  '<meta property="og:site_name" content="'+escape(p.name)+'">',
  '<meta name="twitter:card" content="'+(p.shareImage?'summary_large_image':'summary')+'">'
]
if(url)meta.push('<link rel="canonical" href="'+escape(url.href)+'">','<meta property="og:url" content="'+escape(url.href)+'">')
// Use the same identity links as Person.sameAs without adding visible navigation.
for(const account of accounts)meta.push('<link rel="me" href="'+escape(account)+'">')
for(const [key,value] of Object.entries({title,description,image,'image:alt':image&&imageAlt})){
  if(value)meta.push(
    '<meta property="og:'+key+'" content="'+escape(value)+'">',
    '<meta name="twitter:'+key+'" content="'+escape(value)+'">'
  )
}
if(image&&p.shareImage)meta.push(
  '<meta property="og:image:width" content="1200">',
  '<meta property="og:image:height" content="630">'
)

meta.push('<script type="application/ld+json">',JSON.stringify(schema,null,2).replaceAll('<','\\u003c'),'</script>')

const filename=path.join(__dirname,'index.html')
let html=fs.readFileSync(filename,'utf8')
function replaceBetween(start,end,value){
  const left=html.indexOf(start)
  const right=html.indexOf(end,left+start.length)
  if(left<0||right<0)throw Error('Cannot locate '+start)
  html=html.slice(0,left+start.length)+value+html.slice(right)
}
replaceBetween('<!-- profile metadata -->','<!-- end profile metadata -->','\n'+meta.join('\n')+'\n')
replaceBetween('<h1><em>','</em>',escape(fullName))
replaceBetween('alt="ZN"><span>','</span>',escape(p.name))
replaceBetween('<span class="location">','</span>',escape(p.location))
replaceBetween('<a class="availability" href="#contact"><b></b><span>','</span>',escape(p.available))
const photoClass=p.photo==='zain-nadeem.jpg'?'photo cutout':p.photo?'photo':''
replaceBetween('<div class="picture">','</div>',
  '<img class="'+photoClass+'" src="'+escape(p.photo||'zn.svg')+'" fetchpriority="high" alt="'+escape(p.photo?fullName:'')+'" width="480" height="480">')
replaceBetween('<h2>','</h2>',escape(p.role))
replaceBetween('<p>','</p>',escape(p.intro))
fs.writeFileSync(filename,html)
