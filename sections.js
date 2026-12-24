const number = i=>String(i+1).padStart(2,'0')
const tags=items=>items.map(x=>`<span>${esc(x)}</span>`).join('')
const action=(url,label,symbol)=>url?
  `<a class="outline" href="${esc(url)}">${icon(symbol)}${label}</a>`:
  `<button class="outline" data-sample="${label}">${icon(symbol)}${label}</button>`
function section(i,title,body){
  const id=sections[i].toLowerCase()
  $('main').insertAdjacentHTML('beforeend',`<section id="${id}" class="block" tabindex="-1"><div class="wrap">
    <h2><small>${number(i-1)} /</small> ${title}</h2>${body}</div></section>`)
}
section(1,'Selected projects',`<div class="projects">
  <div class="picker">${p.projects.map((x,i)=>`<button aria-controls="feature"><small>${number(i)}</small>${esc(x.category)}${icon('right')}</button>`).join('')}</div>
  <article id="feature" aria-live="polite"></article></div>`)
const card=$('#feature')
function selectProject(i){
  const project=p.projects[i]
  $$('.picker button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  card.style.setProperty('--hue',[165,245,195,290][i%4])
  card.innerHTML=`<div class="detail"><div>
  <small>${esc(project.category)} <b>·</b> ${esc(project.status)}</small>
  <h3>${esc(project.name)}</h3><p>${esc(project.description)}</p>
  <div class="tags">${tags(project.stack)}</div>
  </div><div class="preview"></div></div>
  ${project.notes?`<details><summary>Behind the build</summary>
    <div><h4>Challenge</h4><p>${esc(project.notes[0])}</p><h4>My approach</h4><p>${esc(project.notes[1])}</p></div></details>`:''}
  <div class="actions">${action(project.demo,'Live demo','up')}${action(project.source,'Source code','github')}</div>`
  mountPreview(project,card.querySelector('.preview'))
}
$$('.picker button').forEach((b,i)=>{
  b.onclick=()=>selectProject(i)
  b.onkeydown=e=>{
    if(!['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key))return
    e.preventDefault()
    const next=(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+p.projects.length)%p.projects.length
    $$('.picker button')[next].focus()
    selectProject(next)
  }
})
selectProject(0)
card.onpointermove=e=>{
  if(reduced.matches||e.pointerType==='touch'||e.target.closest('.preview,details,button,a'))return
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  card.style.transform='perspective(1100px) rotateY('+(x-.5)*9+'deg) rotateX('+(0.5-y)*9+'deg)'
  card.style.setProperty('--shine',x*100+'%')
}
card.onpointerleave=()=>{card.style.transform='';card.style.removeProperty('--shine')}
section(2,'Experience',`<div class="filters">${['All','Work','Volunteer'].map((x,i)=>`<button aria-pressed="${!i}">${x}</button>`).join('')}</div>
${p.experience.map(([date,role,org,type,body])=>`<article class="job" data-type="${esc(type)}">
  <small>${esc(date)}</small><div><h3>${esc(role)}</h3><strong>${esc(org)} · ${esc(type)}</strong><p>${esc(body)}</p></div></article>`).join('')}`)
$$('.filters button').forEach(btn=>btn.onclick=()=>{
  $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
  $$('.job').forEach(j=>j.hidden=btn.textContent!=='All'&&j.dataset.type!==btn.textContent)
})
section(3,'Certificates',`<div class="tiles">${p.certificates.map(([title,org,date,url])=>`
<article><small>${esc(date)}</small>
<h3>${esc(title)}</h3><p>${esc(org)}</p>
${action(url,'Credential','up')}</article>`).join('')}</div>`)
section(4,'Skills',`<div class="tiles">${Object.entries(p.skills).map(([group,items],i)=>`
<article><small>${icon(['terminal','github','menu'][i%3])}</small><h3>${esc(group)}</h3><div class="tags">${tags(items)}</div></article>`).join('')}</div>`)
document.body.insertAdjacentHTML('beforeend','<div class="toast" role="status"></div>')
let toastTimer
function toast(message){
  const el=$('.toast')
  el.textContent=message
  el.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>el.classList.remove('show'),4200)
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-sample]')
  if(button)toast(button.dataset.sample+' link unavailable for this sample. Add a URL in data.js.')
})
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
  $$('.block, .job, .tiles article').forEach(el=>reveal.observe(el))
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
