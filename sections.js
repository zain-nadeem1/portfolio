const number = i=>String(i+1).padStart(2,'0')
const tags=items=>items.map(x=>`<span>${esc(x)}</span>`).join('')
const action=(url,label,symbol)=>url?
  `<a class="outline" href="${esc(url)}">${icon(symbol)}${esc(label)}</a>`:''
function section(i,title,body){
  const id=sections[i].toLowerCase()
  $('main').insertAdjacentHTML('beforeend',`<section id="${id}" class="block" tabindex="-1"><div class="wrap">
    <h2><small>${number(i-1)} /</small> ${title}</h2>${body}</div></section>`)
}
const projectHashes=p.projects.map(item=>'#projects/'+(item.slug||item.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')))
const usesSkill=(project,skill)=>[...project.stack,...(project.tools||[])].some(tool=>tool.toLowerCase()===skill.toLowerCase())
section(1,'Selected projects',`<div class="projects">
  <div class="picker">${p.projects.map((x,i)=>`<button aria-controls="feature" aria-label="${esc(x.category)} — ${esc(x.name)}"><small>${number(i)}</small>${esc(x.category)}${icon('right')}</button>`).join('')}</div>
  <article id="feature" aria-labelledby="project-title"></article></div>
  <dialog id="project-viewer" aria-labelledby="preview-heading">
    <div class="preview-bar"><h3 id="preview-heading"></h3><button autofocus aria-label="Close preview">${icon('close')}</button></div>
  </dialog>`)
const card=$('#feature'), picker=$$('.picker button'), viewer=$('#project-viewer')
let currentProject=-1,selectedTech=''
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{
  if(e.target!==viewer)return
  const r=viewer.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()
}
function restorePreview(){
  const preview=viewer.querySelector('.preview')
  if(!preview)return
  const slot=card.querySelector('.preview-slot')
  slot.replaceChildren(preview)
  slot.style.height=''
}
viewer.onclose=()=>{if(!viewer.open)restorePreview()}
function expandPreview(){
  const slot=card.querySelector('.preview-slot')
  slot.style.height=slot.offsetHeight+'px'
  $('#preview-heading').textContent=p.projects[currentProject].name
  viewer.append(slot.querySelector('.preview'))
  viewer.showModal()
}

function markProjects(){
  picker.forEach((button,i)=>button.classList.toggle('related',!!selectedTech&&usesSkill(p.projects[i],selectedTech)))
  $$('#feature .tags button').forEach(button=>button.setAttribute('aria-pressed',button.textContent===selectedTech))
  const jump=card.querySelector('.skill-jump')
  jump.hidden=!selectedTech
  if(!selectedTech)return
  const count=picker.filter(b=>b.classList.contains('related')).length
  jump.textContent=selectedTech+' · '+count+' project'+(count===1?'':'s')+' · View in Skills ↓'
}
function selectProject(i,direction=Math.sign(i-currentProject)){
  if(i===currentProject)return
  if(viewer.open)viewer.close()
  restorePreview()
  const project=p.projects[i]
  currentProject=i
  if(selectedTech&&!usesSkill(project,selectedTech))selectedTech=''
  picker.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('#projects').style.setProperty('--hue',project.hue??165)
  card.style.setProperty('--entry',direction*36+'px')
  card.style.transform=''
  card.innerHTML=`<div class="project-content">
  <div class="project-bar">
    ${project.contribution?`<span>${esc(project.contribution)}</span>`:''}
    <a href="${projectHashes[i]}" class="copy-project" title="Copy project link">${icon('link')} Copy link</a>
  </div>
  <div class="detail"><div>
  <small>${esc(project.category)} <b>·</b> ${esc(project.status)}</small>
  <h3 id="project-title" aria-live="polite">${esc(project.name)}</h3><p>${esc(project.description)}</p>
  <div class="tags">${project.stack.map(tech=>`<button title="Find projects using ${esc(tech)}">${esc(tech)}</button>`).join('')}</div>
  <a hidden class="skill-jump" href="#skills"></a>
  </div><div class="preview-slot"><div class="preview"></div></div></div>
  ${project.notes?`<details><summary>Behind the build</summary>
    <div><h4>Challenge</h4><p>${esc(project.notes[0])}</p><h4>Approach</h4><p>${esc(project.notes[1])}</p></div></details>`:''}
  <div class="actions">${action(project.demo,project.demoLabel||'Live demo','up')}${action(project.source,'Source code','github')}</div></div>`
  mountPreview(project,card.querySelector('.preview'))
  if(card.querySelector('.preview')){
    const expand=document.createElement('button')
    expand.className='outline expand-preview'
    expand.setAttribute('aria-haspopup','dialog')
    expand.innerHTML=icon('expand')+'Expand preview'
    expand.onclick=expandPreview
    card.querySelector('.actions').prepend(expand)
  }else card.querySelector('.preview-slot').remove()
  card.querySelector('.copy-project').onclick=async e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    const url=new URL(projectHashes[i],p.siteUrl||location.href)
    const text=url.protocol==='file:'?url.hash:url.href
    try{
      await navigator.clipboard.writeText(text)
      toast(url.protocol==='file:'?'Local project path copied: '+text:'Project link copied')
    }catch{window.prompt('Copy this project link',text)}
  }
  card.querySelectorAll('.tags button').forEach(button=>button.onclick=()=>{
    selectedTech=selectedTech===button.textContent?'':button.textContent
    highlight(selectedTech||$('.groups button').dataset.skill)
    markProjects()
  })
  card.querySelector('.skill-jump').onclick=()=>{
    highlight(selectedTech)
    $('.groups [aria-pressed=true]')?.focus({preventScroll:true})
  }
  markProjects()
}

function navigateProject(i,scroll=false,direction){
  if(location.hash!==projectHashes[i]){
    if(location.hash==='#projects')history.replaceState({project:currentProject},'',location.href)
    history.pushState(null,'',projectHashes[i])
  }
  selectProject(i,direction)
  if(scroll){
    picker[i].focus({preventScroll:true})
    $('#projects').scrollIntoView()
  }
}
function readProjectLink(){
  if(viewer.open)viewer.close()
  if(location.hash==='#projects'&&p.projects[history.state?.project]){
    selectProject(history.state.project)
    return
  }
  const index=projectHashes.indexOf(location.hash)
  if(index<0)return
  selectProject(index)
  $('#projects').scrollIntoView({behavior:'instant'})
}
window.addEventListener('hashchange',readProjectLink)
window.addEventListener('load',readProjectLink)
picker.forEach((b,i)=>{
  b.onclick=()=>navigateProject(i)
  b.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
    e.preventDefault()
    const delta=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1
    const next=(i+delta+picker.length)%picker.length
    picker[next].focus()
    navigateProject(next,false,delta)
  }
})
selectProject(Math.max(0,projectHashes.indexOf(location.hash)),0)

// Leave vertical scrolling, pinch zoom and interactive controls to the browser.
let swipeStart
card.addEventListener('touchstart',e=>{
  swipeStart=e.touches.length===1&&!e.target.closest('button,a,summary,details,input')?e.touches[0]:null
},{passive:true})
card.addEventListener('touchcancel',()=>{swipeStart=null})
card.addEventListener('touchend',e=>{
  if(!swipeStart)return
  const dx=e.changedTouches[0].clientX-swipeStart.clientX
  const dy=e.changedTouches[0].clientY-swipeStart.clientY
  swipeStart=null
  if(Math.abs(dx)<55||Math.abs(dx)<1.7*Math.abs(dy))return
  const delta=dx<0?1:-1
  navigateProject((currentProject+delta+picker.length)%picker.length,false,delta)
},{passive:true})

card.onpointermove=e=>{
  if(reduced.matches||e.pointerType==='touch'||e.target.closest('.preview,details,button,a'))return
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  card.style.transform='perspective(1100px) rotateY('+(x-.5)*9+'deg) rotateX('+(0.5-y)*9+'deg)'
  card.style.setProperty('--shine',x*100+'%')
}
card.onpointerleave=()=>{card.style.transform='';card.style.removeProperty('--shine')}
section(2,'Experience',`<div class="filters">${['All','Work','Volunteer'].map((x,i)=>`<button aria-pressed="${!i}">${x}</button>`).join('')}</div>
${p.experience.map(([date,role,org,type,body,location])=>`<article class="job" data-type="${esc(type)}">
  <small>${esc(date)}${location?`<span>${esc(location)}</span>`:''}</small><div><h3>${esc(role)}</h3><strong>${esc(org)} · ${esc(type)}</strong><p>${esc(body)}</p></div></article>`).join('')}`)
$$('.filters button').forEach(btn=>btn.onclick=()=>{
  $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
  $$('.job').forEach(j=>j.hidden=btn.textContent!=='All'&&j.dataset.type!==btn.textContent)
})
section(3,'Education',`<div class="studies">${p.education.map(e=>`
  <article>
    <small><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M1 9 12 4 23 9 12 14Z M5 11v6q7 5 14 0v-6 M23 9v7"/></svg>${esc(e.dates)}</small>
    <h3>${esc(e.program)}</h3><p>${esc(e.school)}</p>
    ${e.award?`<strong class="academic-award"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 10 4 2h5l3 5 3-5h5l-5 8"/><circle cx="12" cy="15.5" r="6.5"/><circle cx="12" cy="15.5" r="3"/></svg>${esc(e.award)}</strong>`:''}
    <div class="tags">${tags(e.subjects)}</div>
    ${e.highlight?`<details><summary>Course project</summary><p>${esc(e.highlight)}</p></details>`:''}
  </article>`).join('')}</div>`)
section(4,'Certificates',`<div class="gallery" role="region" aria-roledescription="carousel" aria-label="Certificates">
<div class="gallery-tools">
  <button data-move="-1" aria-label="Move certificates left">${icon('left')}</button>
  <button class="autoplay"></button>
  <button data-move="1" aria-label="Move certificates right">${icon('right')}</button>
</div>
<div class="tiles">${p.certificates.map(([title,org,date,url,skill],i)=>`
<article aria-label="${i+1} of ${p.certificates.length}">
<h3>${esc(title)}</h3><p>${esc(org)} <span>·</span> ${esc(date)}</p>
<button class="document" aria-haspopup="dialog" aria-label="Enlarge ${esc(title)}"><img alt="" draggable="false"><span>${icon('up')}</span></button>
<div class="cert-actions">
${skill?`<a href="#skills" data-skill="${esc(skill)}">Explore ${esc(skill)} ${icon('down')}</a>`:''}
${url?action(url,'Credential','up'):`<button class="outline enlarge" aria-haspopup="dialog">View ${icon('up')}</button>`}
</div></article>`).join('')}</div></div>`)

section(5,'Skills',`<p class="guide">Pick a skill to see where I used it.</p>
<div class="weave">
  <div class="groups">${Object.entries(p.skills).map(([group,items])=>`
    <div><h3>${esc(group)}</h3><div class="tags">${items.map(skill=>`<button data-skill="${esc(skill)}">${esc(skill)}</button>`).join('')}</div></div>`).join('')}
  </div>
  <svg class="threads" aria-hidden="true"></svg>
  <div class="examples"><small role="status"></small>${p.projects.map((item,i)=>`<a href="${projectHashes[i]}" data-project="${i}"><small>${number(i)}</small>${esc(item.name)}${icon('up')}</a>`).join('')}</div>
</div>`)
function connect(){
  const field=$('.weave')
  const svg=$('.threads')
  if(!svg.clientWidth)return
  const origin=field.getBoundingClientRect()
  const button=$('.groups [aria-pressed=true]')
  if(!button){svg.replaceChildren();return}
  const start=button.getBoundingClientRect()
  const left=start.left-origin.left+start.width/2,top=start.bottom-origin.top
  const x=button.closest('.tags').getBoundingClientRect().right-origin.left+10,y=top+8
  svg.innerHTML=$$('.examples a.match').map(a=>{
    const end=a.getBoundingClientRect()
    const u=end.left-origin.left-8,v=end.top-origin.top+end.height/2
    return `<path pathLength="1" d="M${left} ${top} q0 8 8 8 H${x} C${x+(u-x)*.52} ${y} ${u-(u-x)*.52} ${v} ${u} ${v}"/><circle cx="${u}" cy="${v}" r="3"/>`
  }).join('')
}
function highlight(skill){
  $$('.groups button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.skill===skill))
  const results=$$('.examples a')
  results.forEach((a,i)=>a.classList.toggle('match',usesSkill(p.projects[i],skill)))
  const names=p.projects.filter(item=>usesSkill(item,skill)).map(item=>item.name)
  $('.examples small').textContent=skill+' · '+(names.length?names.length+' project'+(names.length===1?'':'s'):'No featured projects')
  $('.examples small').setAttribute('aria-label',skill+' · '+(names.join(', ')||'No featured projects'))
  connect()
}
$$('[data-skill]').forEach(b=>b.onclick=()=>{
  selectedTech=usesSkill(p.projects[currentProject],b.dataset.skill)?b.dataset.skill:''
  markProjects()
  highlight(b.dataset.skill)
  if(b.tagName==='A')$('.groups [aria-pressed=true]')?.focus({preventScroll:true})
})
$$('[data-project]').forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
  e.preventDefault()
  selectedTech=a.classList.contains('match')?$('.groups [aria-pressed=true]')?.dataset.skill||'':''
  markProjects()
  navigateProject(Number(a.dataset.project),true)
})
highlight($('.groups button').dataset.skill)
new ResizeObserver(connect).observe($('.weave'))
document.body.insertAdjacentHTML('beforeend','<div class="toast" role="status"></div>')
let toastTimer
function toast(message){
  const el=$('.toast')
  el.textContent=message
  el.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>el.classList.remove('show'),4200)
}
// Re-arm only above a section, so scrolling back up keeps the text still.
const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
  const element=entry.target
  if(entry.isIntersecting){
    element.classList.add('seen')
  }else if(entry.boundingClientRect.top>=innerHeight*.94){
    element.classList.remove('seen')
  }
}),{rootMargin:'0px 0px -5% 0px'})
function observeBlocks(){
  $$('.block, .job').forEach(el=>reveal.observe(el))
  function active(){
    const range=document.documentElement.scrollHeight-innerHeight
    $('header').style.setProperty('--progress',Math.min(1,Math.max(0,scrollY/(range||1))))
    const atEnd=window.innerHeight+scrollY>=document.documentElement.scrollHeight-3
    const current=atEnd?$('main section:last-child'):$$('main section').filter(s=>s.getBoundingClientRect().top<innerHeight*.38).pop()
    $$('nav a').forEach(a=>{
      if(a.hash==='#'+current?.id)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    })
  }
  active()
  window.addEventListener('scroll',active,{passive:true})
  window.addEventListener('resize',active)
}
window.addEventListener('load',observeBlocks)
