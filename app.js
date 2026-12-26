const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const p = profile
const fullName=p.fullName||p.name
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const paths = {
  expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  up:'M5 19 19 5M5 5h14v14', down:'M12 3v18m-7-7 7 7 7-7',
  download:'M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',menu:'M3 6h18M3 12h18M3 18h18',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
  terminal:'M4 5l7 7-7 7m9 0h8', close:'M5 5l14 14M19 5 5 19',
  pause:'M8 5v14M16 5v14', play:'M6 4v16l13-8Z',
  email:'M2 5h20v14H2zM2 6l10 7 10-7',
  linkedin:'M3 9h4v12H3zM5 3a2 2 0 1 0 0 4 2 2 0 1 0 0-4M11 9h3.5v2c2-4 7-3 7 2.5V21H18v-6c0-3.5-3.5-3.5-3.5 0v6H11Z',
  github:'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1.5-1-2c5-.5 7-3 7-6q0-2-2-4 1-2 0-4-2 0-4 1.5a12 12 0 0 0-6 0Q7 2 5 2q-1 2 0 4-2 2-2 4c0 3 2 5.5 7 6q-1 .5-1 2',
  whatsapp:'M3 21l1-5a9.5 9.5 0 1 1 4 4ZM9 7q-3 1-1 5 2 4 7 5l2-2-3-2-1 1-3-3 1-1Z'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const links = { GitHub:p.github, LinkedIn:p.linkedin, Email:'mailto:'+p.email, WhatsApp:'https://wa.me/'+p.phone.replace(/\D/g,'') }
function socials(){
  return Object.entries(links).map(([key,url])=>
    `<a href="${esc(url)}" aria-label="${key}" title="${key}">${icon(key.toLowerCase())}</a>`).join('')
}
document.title = p.name+' — '+p.role
$('.brand span').textContent = p.name
$('.location').textContent = p.location
if(p.photo){
  const portrait=$('.portrait img')
  portrait.classList.toggle('cutout',p.photo==='zain-nadeem.jpg')
  portrait.classList.add('photo')
  portrait.onerror=()=>{
    portrait.onerror=null
    portrait.className=''
    portrait.alt=''
    portrait.src='zn.svg'
  }
  portrait.alt=fullName
  if(portrait.getAttribute('src')!==p.photo)portrait.src=p.photo
  else if(portrait.complete&&!portrait.naturalWidth)portrait.onerror()
}else{
  const portrait=$('.portrait img')
  portrait.className=''
  portrait.alt=''
  portrait.src='zn.svg'
}
$('.availability span').textContent = p.available
$('h1 em').textContent = fullName
const roleHeading=$('.intro h2')
roleHeading.textContent=p.role
const roles=p.role.split(' | ')
if(roles.length===2){
  const separator=document.createElement('span')
  separator.textContent=' | '
  roleHeading.replaceChildren(roles[0],separator,roles[1])
}
$('.intro p').textContent = p.intro
$('.social').innerHTML = socials()
const totals=[
  ['projects','Projects',p.projects.length],
  ['certificates','Certificates',p.certificates.length],
  ['skills','Technologies',new Set(Object.values(p.skills).flat()).size]
]
$('.stats').innerHTML=totals.map(([id,label,count])=>
  `<a href="#${id}" aria-label="${count} ${label}"><strong>${String(count).padStart(2,'0')}</strong><span>${label}</span>${icon('up')}</a>`
).join('')
const statsObserver=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  statsObserver.disconnect()
  const start=performance.now(),nodes=$$('.stats strong')
  function countUp(now){
    const t=reduced.matches?1:Math.min(1,Math.max(0,(now-start)/850))
    nodes.forEach((el,i)=>el.textContent=String(Math.round(totals[i][2]*(1-(1-t)**3))).padStart(2,'0'))
    if(t<1)requestAnimationFrame(countUp)
  }
  countUp(start)
})
statsObserver.observe($('.stats'))
const portraitPanel=$('.portrait')
portraitPanel.onpointermove=e=>{
  if(reduced.matches||e.pointerType!=='mouse')return
  const r=portraitPanel.getBoundingClientRect()
  portraitPanel.style.setProperty('--glow-x',((e.clientX-r.left)/r.width-.5)*9+'%')
  portraitPanel.style.setProperty('--glow-y',((e.clientY-r.top)/r.height-.5)*7+'%')
}
portraitPanel.onpointerleave=()=>{
  portraitPanel.style.removeProperty('--glow-x')
  portraitPanel.style.removeProperty('--glow-y')
}
const sections = ['Home','Projects','Experience','Education','Certificates','Skills','Contact']
$('nav').innerHTML = sections.map(s=>`<a href="#${s.toLowerCase()}">${s}</a>`).join('')
$('nav a').setAttribute('aria-current','location')
$$('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i))
$('#shell').innerHTML=icon('terminal')
function theme(light){
  document.body.classList.toggle('light',light)
  $('#theme').innerHTML=icon(light?'moon':'sun')
  try{ localStorage.setItem('theme',light?'light':'dark') }catch{}
  window.dispatchEvent(new Event('palette'))
}
let light=false
try{ light=localStorage.getItem('theme')==='light' }catch{}
theme(light)
$('#theme').onclick=()=>{
  const update=()=>theme(!document.body.classList.contains('light'))
  if(!document.startViewTransition||reduced.matches||$('dialog[open]'))return update()
  const box=$('#theme').getBoundingClientRect()
  const x=box.left+box.width/2,y=box.top+box.height/2
  const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
  const transition=document.startViewTransition(update)
  transition.ready.then(()=>{
    document.documentElement.animate({
      clipPath:[0,r].map(radius=>'circle('+radius+'px at '+x+'px '+y+'px)')
    },{duration:530,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'})
  }).catch(()=>{}) // A second click can skip an in-flight transition.
}
function menu(open){
  $('nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu').innerHTML=icon(open?'close':'menu')
}
$('#menu').onclick=()=>{
  const opening=!$('nav').classList.contains('open')
  menu(opening)
  if(opening)$('nav a').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
  if($('nav').classList.contains('open')&&!e.composedPath().includes($('#menu')))menu(false)
})
document.addEventListener('focusin',e=>{
  if($('nav').classList.contains('open')&&!e.target.closest('nav,#menu'))menu(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('nav').classList.contains('open')){menu(false);$('#menu').focus()}
})
const educationText=p.education.map(e=>[e.dates,e.program,e.school,e.award,e.subjects.join(', '),e.highlight].filter(Boolean).join(' | '))
const cvText=[fullName,p.role,p.location,p.email,p.phone,p.github,p.linkedin,p.intro,'EXPERIENCE',
  ...p.experience.map(row=>row.join(' | ')),'EDUCATION',...educationText,'PROJECTS',
  ...p.projects.map(x=>x.name+' — '+x.description+' '+x.stack.join(', ')),
  'SKILLS',...Object.values(p.skills).flat(),'CERTIFICATES',...p.certificates.map(row=>row.slice(0,3).join(' | '))].join('\r\n')
$('.cv').href=p.cv||URL.createObjectURL(new Blob([cvText],{type:'text/plain;charset=utf-8'}))
$('.cv').download=p.cv?'':fullName+' CV.txt'
