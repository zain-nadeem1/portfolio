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
<form id="message">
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
$$('.channel-photo img').forEach(img=>{
  img.onerror=()=>{img.onerror=null;img.src='zn.svg'}
  if(img.complete&&!img.naturalWidth)img.onerror()
})
if(p.timeZone){
  const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:p.timeZone})
  const tick=()=>{
    const time=clock.format(new Date())
    $('#local').textContent=' · '+time+' local'
    $('#here').textContent=time
    $('#here').setAttribute('aria-label',time+' local time')
    $('#here').dateTime=time
  }
  tick()
  setInterval(tick,15000)
}
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(p.email)
    toast('Email address copied')
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('.email-line a'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    toast('Email selected. Use Copy to save it.')
  }
}
const messageForm=$('#message')
const messageFields=$('.message-fields'), receipt=$('.message-sent')
$('.message-sent button').onclick=()=>{
  receipt.hidden=true
  messageFields.hidden=false
  messageForm.elements.namedItem('name').focus()
}
messageForm.onsubmit=async e=>{
  e.preventDefault()
  const form=e.currentTarget, fields=Object.fromEntries(new FormData(form))
  const status=form.querySelector('[role=status]'), submit=form.querySelector('[type=submit]')
  if(submit.disabled||messageFields.hidden)return
  if(!fields.name.trim()||!fields.message.trim()){
    status.textContent='Please enter your name and a message.'
    return
  }
  if(!p.endpoint){
    status.textContent=p.email.endsWith('.example')?'Demo only. The sample address can’t receive messages.':'Send the draft from your email app. If it didn’t open, email '+p.email+' directly.'
    location.href='mailto:'+p.email+'?subject='+encodeURIComponent('Portfolio inquiry from '+fields.name)+'&body='+encodeURIComponent(fields.message+'\n\n'+fields.name+'\n'+fields.email)
    return
  }
  submit.disabled=true
  const controls=form.querySelectorAll('input,textarea')
  controls.forEach(field=>field.readOnly=true)
  submit.querySelector('span').textContent='Sending…'
  status.textContent=''
  try{
    const res=await fetch(p.endpoint,{
      method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},
      body:JSON.stringify(fields),signal:AbortSignal.timeout(15000)
    })
    if(res.status===429){
      status.textContent='Too many requests. Please wait a minute and try again.'
      return
    }
    if(!res.ok||res.redirected)throw Error()
    form.reset()
    messageFields.hidden=true
    receipt.hidden=false
    receipt.querySelector('h3').focus()
  }catch{
    status.textContent='Couldn’t confirm delivery. Your message is still here. Please try again.'
  }finally{
    controls.forEach(field=>field.readOnly=false)
    submit.disabled=false
    submit.querySelector('span').textContent='Send message'
  }
}
document.body.insertAdjacentHTML('beforeend',`
<footer class="wrap"><span>© ${new Date().getFullYear()} ${esc(fullName)}</span>
${p.aboutMe?`<a href="${esc(p.aboutMe)}" rel="me">About.me ↗</a>`:''}<a href="#home">Back to top ↑</a></footer>
<dialog id="terminal" aria-label="Portfolio terminal">
<div class="title">${icon('terminal')} Portfolio terminal<button aria-label="Close terminal">${icon('close')}</button></div>
<div id="log" role="log"></div>
<div class="shortcuts" aria-label="Suggested commands" role="group"></div>
<form id="prompt"><label for="cmd">guest ~ $</label><input autofocus id="cmd" autocomplete="off" spellcheck="false" autocapitalize="none" aria-label="Terminal command"></form>
</dialog>`)
const terminal=$('#terminal'), input=$('#cmd'), log=$('#log')
function print(text,accent=false){
  const line=document.createElement('div')
  line.textContent=text
  if(accent)line.className='accent'
  log.append(line)
  log.scrollTop=log.scrollHeight
}
print('Welcome to '+p.brand+'’s portfolio. Type help or pick a command below. Tab completes a suggestion. ↑ and ↓ recall history. Esc closes this panel.')
$('#shell').onclick=()=>{
  terminal.showModal()
  input.focus()
}
$('.title button').onclick=()=>terminal.close()
terminal.onclick=e=>{if(e.clientX<terminal.getBoundingClientRect().left)terminal.close()}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    if($('dialog[open]:not(#terminal)'))return
    e.preventDefault()
    if(terminal.open)terminal.close()
    else $('#shell').click()
  }
})
const shapes=['ZN','Knot','Infinity','Ripple']
const commands={
  help:()=>`about · projects · project <number>
open <number> — explore an interactive project preview
trace <skill> — find related projects
art <shape> — ${shapes.join(' · ')}
experience · education · certificates · skills · contact
go <section> — jump to a section
cv — download résumé
theme — change colors
clear · exit`,
  trace:skill=>{
    if(!skill)return 'Try trace '+Object.values(p.skills).flat()[0]
    const matches=p.projects.map((item,i)=>usesSkill(item,skill)?number(i)+' '+item.name:'').filter(Boolean)
    return matches.length?matches.join('\n')+'\nType open and a project number to explore.':skillContext(skill)||'No matching projects. Type skills to see the list.'
  },
  open:n=>{
    if(!p.projects[Number(n)-1])return 'Choose a project from 1 to '+p.projects.length
    terminal.close()
    navigateProject(Number(n)-1,true)
  },
  art:name=>{
    const index=shapes.findIndex(s=>s.toLowerCase()===name)
    if(index<0)return 'Choose '+shapes.join(', ')
    const drawing=document.createElement('canvas')
    drawing.width=drawing.height=900
    drawing.setAttribute('aria-label',shapes[index]+' particle drawing')
    log.append(drawing)
    if(window.drawShape)window.drawShape(drawing,index)
    else{
      const script=document.createElement('script')
      script.src='art.js'
      script.onload=()=>window.drawShape(drawing,index)
      script.onerror=()=>drawing.replaceWith('Artwork unavailable.')
      document.head.append(script)
    }
    log.scrollTop=log.scrollHeight
  },
  about:()=>[fullName,p.role,p.available,p.intro,p.location].join('\n'),
  projects:()=>p.projects.map((x,i)=>number(i)+' '+x.name+' / '+x.category+' / '+x.status).join('\n'),
  project:n=>{
    const item=p.projects[Number(n)-1]
    if(!item)return 'Type project followed by a number from 1 to '+p.projects.length
    return [item.name,item.status,item.description,item.stack.join(', '),...(item.notes||[]),item.demo,item.source].filter(Boolean).join('\n')
  },
  experience:()=>p.experience.map(row=>row.join(' · ')).join('\n\n'),
  education:()=>educationText.join('\n\n'),
  certificates:()=>p.certificates.map(row=>row.slice(0,5).filter(Boolean).join(' · ')).join('\n'),
  skills:()=>Object.entries(p.skills).map(([key,list])=>key+' — '+list.join(', ')).join('\n'),
  contact:()=>[p.email,p.phone,p.github,p.linkedin,p.aboutMe,links.WhatsApp].filter(Boolean).join('\n'),
  theme:()=>$('#theme').click(),
  cv:()=>$('.cv').click(),
  clear:()=>log.replaceChildren(),
  exit:()=>terminal.close(),
  go:name=>{
    if(!sections.some(s=>s.toLowerCase()===name))return 'Choose '+sections.join(', ')
    terminal.close()
    location.hash=name
    $('#'+name).focus({preventScroll:true})
  }
}
const historyList=[]
let cursor=0
const completions=[...Object.keys(commands),...sections.map(s=>'go '+s.toLowerCase()),
  ...p.projects.map((_,i)=>'open '+(i+1)),...shapes.map(s=>'art '+s),
  ...Object.values(p.skills).flat().map(skill=>'trace '+skill)]
function suggest(){
  const prefix=input.value.toLowerCase().trimStart()
  const items=prefix?completions.filter(c=>c.toLowerCase().startsWith(prefix)).slice(0,4):
    ['help','projects','trace '+Object.values(p.skills).flat()[0],'art Knot']
  $('.shortcuts').innerHTML=items.map(c=>`<button>${esc(c)}</button>`).join('')
}
$('.shortcuts').onclick=e=>{
  if(!e.target.matches('button'))return
  input.value=e.target.textContent
  input.focus()
  $('#prompt').requestSubmit()
}
input.oninput=suggest
suggest()
input.onkeydown=e=>{
  if(e.key==='Tab'&&!e.shiftKey&&input.value.trim()){
    const next=$('.shortcuts button')?.textContent
    if(next&&next.toLowerCase()!==input.value.toLowerCase()){
      e.preventDefault()
      input.value=next
      suggest()
    }
    return
  }
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  cursor=Math.min(historyList.length,Math.max(0,cursor+(e.key==='ArrowUp'?-1:1)))
  input.value=historyList[cursor]||''
  suggest()
}
$('#prompt').onsubmit=e=>{
  e.preventDefault()
  const raw=input.value.trim()
  input.value=''
  suggest()
  if(!raw)return
  cursor=historyList.push(raw)
  print('$ '+raw,true)
  const [key,...args]=raw.toLowerCase().split(/\s+/)
  const response=Object.hasOwn(commands,key)?commands[key](args.join(' ')):'Unknown command. Type help.'
  if(response)print(response)
}
