section(5,'Let’s talk',`<div class="contact">
<div><h3>${esc(p.name)}</h3><p>${esc(p.location)}</p>
<a href="mailto:${esc(p.email)}">${esc(p.email)}</a><br>
<a href="tel:${esc(p.phone.replace(/[^+\d]/g,''))}">${esc(p.phone)}</a>
<div class="channels">${socials(true)}</div></div>
<form id="message">
<label>Your name<input name="name" required maxlength="90" autocomplete="name"></label>
<label>Email address<input type="email" name="email" required autocomplete="email"></label>
<label>Message<textarea name="message" required rows="5" maxlength="1500"></textarea></label>
<button class="primary">${p.endpoint?'Send message':'Create email draft'} ${icon('up')}</button>
<p role="status">${p.endpoint?'':'Opens your email app. Review the draft and press Send there.'}</p></form></div>`)
$('#message').onsubmit=async e=>{
  e.preventDefault()
  const form=e.currentTarget, fields=Object.fromEntries(new FormData(form))
  const status=form.querySelector('p'), submit=form.querySelector('button')
  if(!fields.name.trim()||!fields.message.trim()){
    status.textContent='Please enter your name and a message.'
    return
  }
  if(!p.endpoint){
    status.textContent='Send the draft from your email app. If it didn’t open, email '+p.email+' directly.'
    location.href='mailto:'+p.email+'?subject='+encodeURIComponent('Portfolio inquiry from '+fields.name)+'&body='+encodeURIComponent(fields.message+'\n\n'+fields.name+'\n'+fields.email)
    return
  }
  submit.disabled=true
  status.textContent='Sending…'
  try{
    const res=await fetch(p.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields),signal:AbortSignal.timeout(15000)})
    if(!res.ok)throw Error()
    form.reset()
    status.textContent='Thanks! Your message was submitted.'
  }catch{
    status.textContent='Could not confirm delivery. Please try again or email '+p.email+'.'
  }finally{submit.disabled=false}
}
document.body.insertAdjacentHTML('beforeend',`
<footer class="wrap"><span>© ${new Date().getFullYear()} ${esc(p.name)}</span><a href="#home">Back to top ↑</a></footer>
<dialog aria-label="Portfolio terminal">
<div class="title">${icon('terminal')} Portfolio terminal<button aria-label="Close terminal">${icon('close')}</button></div>
<div id="log" role="log"></div>
<form id="prompt"><label for="cmd">guest ~ $</label><input autofocus id="cmd" autocomplete="off" spellcheck="false" autocapitalize="none" aria-label="Terminal command"></form>
</dialog>`)
const terminal=$('dialog'), input=$('#cmd'), log=$('#log')
function print(text,accent=false){
  const line=document.createElement('div')
  line.textContent=text
  if(accent)line.className='accent'
  log.append(line)
  log.scrollTop=log.scrollHeight
}
print('Welcome to '+p.brand+'’s portfolio. Type help to see commands. Use ↑ and ↓ for history or Esc to close.')
$('#shell').onclick=()=>{
  terminal.showModal()
  input.focus()
}
$('.title button').onclick=()=>terminal.close()
terminal.onclick=e=>{if(e.clientX<terminal.getBoundingClientRect().left)terminal.close()}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(terminal.open)terminal.close()
    else $('#shell').click()
  }
})
const commands={
  help:()=>`about · projects · project <number>
experience · certificates · skills · contact
go <section> — jump to a section
cv — download résumé
theme — change colors
clear · exit`,
  about:()=>[p.name,p.role,p.available,p.intro,p.location].join('\n'),
  projects:()=>p.projects.map((x,i)=>number(i)+' '+x.name+' / '+x.category+' / '+x.status).join('\n'),
  project:n=>{
    const item=p.projects[Number(n)-1]
    if(!item)return 'Type project followed by a number from 1 to '+p.projects.length
    return [item.name,item.description,item.stack.join(', '),item.demo,item.source].filter(Boolean).join('\n')
  },
  experience:()=>p.experience.map(row=>row.join(' · ')).join('\n\n'),
  certificates:()=>p.certificates.map(row=>row.filter(Boolean).join(' · ')).join('\n'),
  skills:()=>Object.entries(p.skills).map(([key,list])=>key+' — '+list.join(', ')).join('\n'),
  contact:()=>[p.email,p.phone,p.github,p.linkedin,links.WhatsApp].join('\n'),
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
input.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  cursor=Math.min(historyList.length,Math.max(0,cursor+(e.key==='ArrowUp'?-1:1)))
  input.value=historyList[cursor]||''
}
$('#prompt').onsubmit=e=>{
  e.preventDefault()
  const raw=input.value.trim()
  input.value=''
  if(!raw)return
  cursor=historyList.push(raw)
  print('$ '+raw,true)
  const [key,arg]=raw.toLowerCase().split(/\s+/)
  const response=Object.hasOwn(commands,key)?commands[key](arg):'Unknown command. Type help.'
  if(response)print(response)
}
