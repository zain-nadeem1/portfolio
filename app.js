const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const p = profile
const fullName=p.fullName||p.name
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const {icon,esc,links,totals,sections,projectHashes,number,render}=portfolioMarkup(p)
// The production page already has this markup. Opening the source directly
// still reflects edits to data.js without requiring Node or a server.
if(!$('#projects')){
  const content=render()
  $('nav').innerHTML=content.nav
  $('.social').innerHTML=content.social
  $('.stats').innerHTML=content.stats
  $('main').insertAdjacentHTML('beforeend',content.sections)
  $('main').insertAdjacentHTML('afterend',content.footer)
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
