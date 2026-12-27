// Shared by the static build and the unbuilt local preview. No browser APIs here.
function portfolioMarkup(p){
  const fullName=p.fullName||p.name
  const paths = {
    expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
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

  const totals=[
    ['projects','Projects',p.projects.length],
    ['certificates','Certificates',p.certificates.length],
    ['skills','Technologies',new Set(Object.values(p.skills).flat()).size]
  ]

  const sections = ['Home','Projects','Experience','Education','Certificates','Skills','Contact']

  const number = i=>String(i+1).padStart(2,'0')
  const tags=items=>items.map(x=>`<span>${esc(x)}</span>`).join('')
  const action=(url,label,symbol)=>url?
    `<a class="outline" href="${esc(url)}">${icon(symbol)}${esc(label)}</a>`:''

  const projectHashes=p.projects.map(item=>'#projects/'+(item.slug||item.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')))

  function projectPanel(project,i){
    return `<div class="project-content" data-panel="${i}" ${i?"hidden":""}>
  <div class="detail"><div>
  <small>${esc(project.category)} <b>·</b> ${esc(project.status)}</small>
  <h3 id="project-title-${i}" aria-live="polite">${esc(project.name)}</h3><p>${esc(project.description)}</p>
  <div class="tags">${project.stack.map(tech=>`<button title="Find projects using ${esc(tech)}">${esc(tech)}</button>`).join('')}</div>
  <a hidden class="skill-jump" href="#skills"></a>
  </div><div class="preview-slot"></div></div>
  ${project.notes?`<details><summary>Behind the build</summary>
      <div><h4>Challenge</h4><p>${esc(project.notes[0])}</p><h4>Approach</h4><p>${esc(project.notes[1])}</p></div></details>`:''}
  <div class="actions">${action(project.demo,project.demoLabel||'Live demo','up')}${action(project.source,'Source code','github')}</div></div>`

  }
  function render(){
    const stats=totals.map(([id,label,count])=>
      `<a href="#${id}" aria-label="${count} ${label}"><strong>${String(count).padStart(2,'0')}</strong><span>${label}</span>${icon('up')}</a>`
    ).join('')

    const nav = sections.map(s=>`<a href="#${s.toLowerCase()}">${s}</a>`).join('')

    const blocks=[]
    function section(i,title,body){
      const id=sections[i].toLowerCase()
      blocks.push(`<section id="${id}" class="block" tabindex="-1"><div class="wrap">
    <h2><small>${number(i-1)} /</small> ${title}</h2>${body}</div></section>`)
    }

    section(1,'Selected projects',`<div class="projects">
  <div class="picker">${p.projects.map((x,i)=>`<button aria-controls="feature" aria-label="${esc(x.category)} — ${esc(x.name)}"><small>${number(i)}</small>${esc(x.category)}${icon('right')}</button>`).join('')}</div>
  <article id="feature" aria-labelledby="project-title-0">${p.projects.map(projectPanel).join("")}</article></div>
  <dialog id="project-viewer" aria-labelledby="preview-heading">
    <div class="preview-bar"><h3 id="preview-heading"></h3><button autofocus aria-label="Close preview">${icon('close')}</button></div>
  </dialog>`)

    section(2,'Experience',`<div class="filters">${['All','Work','Volunteer'].map((x,i)=>`<button aria-pressed="${!i}">${x}</button>`).join('')}</div>
${p.experience.map(([date,role,org,type,body,location])=>`<article class="job" data-type="${esc(type)}">
      <small>${esc(date)}${location?`<span>${esc(location)}</span>`:''}</small><div><h3>${esc(role)}</h3><strong>${esc(org)} · ${esc(type)}</strong><p>${esc(body)}</p></div></article>`).join('')}`)

    section(3,'Education',`<div class="studies">${p.education.map(e=>`
      <article>
        <small><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M1 9 12 4 23 9 12 14Z M5 11v6q7 5 14 0v-6 M23 9v7"/></svg>${esc(e.dates)}</small>
        <h3>${esc(e.program)}</h3><p>${esc(e.school)}</p>
        ${e.award?`<strong class="academic-award"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 10 4 2h5l3 5 3-5h5l-5 8"/><circle cx="12" cy="15.5" r="6.5"/><circle cx="12" cy="15.5" r="3"/></svg>${esc(e.award)}</strong>`:''}
        <div class="tags">${tags(e.subjects)}</div>
        ${e.highlight?`<details><summary>Course project</summary><p>${esc(e.highlight)}</p></details>`:''}
      </article>`).join('')}</div>`)
    function certificateSeal(index){
      const turns=5+index%5
      const loops=Array.from({length:16},(_,j)=>
        `<ellipse rx="${37+j*.8}" ry="${15+j*.52}" transform="rotate(${j*180/turns})"/>`).join('')
      return `<svg class="cert-seal" aria-hidden="true" viewBox="-54 -54 108 108">
    <g>${loops}</g><path fill="currentColor" stroke="none" d="M0-11Q1-1 10 0Q1 1 0 11Q-1 1-10 0Q-1-1 0-11"/>
  </svg>`
    }
    section(4,'Certificates',`<div class="gallery" role="region" aria-roledescription="carousel" aria-label="Certificates">
<div class="gallery-tools">
  <button data-move="-1" aria-label="Move certificates left">${icon('left')}</button>
  <button class="autoplay"></button>
  <button data-move="1" aria-label="Move certificates right">${icon('right')}</button>
</div>
<div class="tiles">${p.certificates.map(([title,org,date,url,skill,image],i)=>`
    <article aria-label="${i+1} of ${p.certificates.length}">
    <h3>${esc(title)}${certificateSeal(i)}</h3><p>${esc(org)} <span>·</span> ${esc(date)}</p>
    <button class="document" aria-haspopup="dialog" aria-label="Enlarge ${esc(title)}"><img ${image?`src="${esc(image)}"`:""} alt="" draggable="false"><span>${icon('up')}</span></button>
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

    function channelIcon(key){
      if(key!=='WhatsApp')return icon(key.toLowerCase())
      return `<svg aria-hidden="true" viewBox="0 0 24 24" style="stroke-width:1.5">
    <path d="M2 22l1.45-5.14A10 10 0 1 1 7 20.63Z
      M8.1 6.5c-.5 0-1.7 1.2-1.7 2.8 0 2.5 4.1 8.1 9 8.1 1.7 0 2.8-1.4 2.8-2.7l-3.3-1.6-1.45 1.65a9.25 9.25 0 0 1-4.07-3.66l1.3-1.6-1.3-3Z"/>
  </svg>`
    }
    function contactCards(){
      return ['Email','WhatsApp','LinkedIn','GitHub'].map(key=>`
    <a href="${esc(links[key])}" aria-label="${key}">
      <span class="channel-face">
        <span class="channel-photo"><img src="${esc(p.photo||'zn.svg')}" alt=""></span>
        ${channelIcon(key)}<span>${key}</span>${icon('up')}
      </span>
    </a>`).join('')
    }
    section(6,'Let’s talk',`<div class="contact">
<div><h3>${esc(fullName)}</h3><p>${esc(p.location)} <time id="local"></time></p>
<div class="email-line"><a href="mailto:${esc(p.email)}">${esc(p.email)}</a><button id="copy">Copy email</button></div>
<a href="tel:${esc(p.phone.replace(/[^+\d]/g,''))}">${esc(p.phone)}</a>
<div class="channels">${contactCards()}</div></div>
<form id="message" method="post" ${p.endpoint?`action="${esc(p.endpoint)}"`:""}>
<div class="message-fields">
<label>Your name<input name="name" required maxlength="90" autocomplete="name"></label>
<label>Email address<input type="email" name="email" required autocomplete="email"></label>
<label>Message<textarea name="message" required rows="5" maxlength="1500"></textarea></label>
<button class="primary" type="submit"><span>${p.endpoint?'Send message':'Create email draft'}</span> ${icon('up')}</button>
<p role="status">${p.endpoint?'':p.email.endsWith('.example')?'Demo only. This draft uses a sample address and won’t reach Zain.':'Press Send in your email app to finish.'}</p>
</div>
<div class="message-sent" hidden>
  <svg viewBox="0 0 112 112" aria-hidden="true">
    <circle cx="56" cy="56" r="35" pathLength="1"/>
    <path pathLength="1" d="M40 56l11 11 22-23"/>
    <g><path d="M56 4v7m0 90v7M4 56h7m90 0h7M19 19l5 5m64 64 5 5M19 93l5-5m64-64 5-5"/></g>
  </svg>
  <h3 tabindex="-1">Message sent!</h3>
  <p>Thanks for reaching out. I’ll reply by email.</p>
  <button class="outline" type="button">Send another message</button>
</div></form></div>`)

    const footer=`<footer class="wrap"><span>© ${new Date().getFullYear()} ${esc(fullName)}</span>
<a href="#home">Back to top ↑</a></footer>`
    return {nav,social:socials(),stats,sections:blocks.join('\n'),footer}
  }
  return {icon,esc,links,totals,sections,projectHashes,number,render}
}
if(typeof module!=='undefined')module.exports=portfolioMarkup
