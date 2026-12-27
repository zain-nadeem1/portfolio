// Move the actual cards around a loop, preserving links and keyboard order.
function certificateCarousel(){
  const gallery=$('.gallery'), track=$('.tiles'), cards=$$('.tiles article')
  const toggle=$('.autoplay'), count=cards.length
  let position=0, stride=0, columns=0, frame=0, last=0, resumeAt=0
  let playing=!reduced.matches, visible=false, hovering=false, drag=null, slide=null
  const wrap=x=>((x%count)+count)%count
  const slot=i=>wrap(i+position+1)-1
  function draw(){
    cards.forEach((card,i)=>{
      card.style.translate=(slot(i)*stride)+'px 0'
    })
  }
  function canPlay(){
    return playing&&!hovering&&!track.contains(document.activeElement)&&!drag&&!$('dialog[open]')
  }
  function tick(now){
    frame=0
    const elapsed=Math.min(50,now-last)
    last=now
    if(slide){
      const t=Math.min(1,(now-slide.start)/380)
      position=slide.to+(slide.from-slide.to)*(1-t)**3
      if(t>=1)slide=null
    }else if(canPlay()&&now>=resumeAt){
      position=wrap(position+elapsed*.034/stride)
    }
    draw()
    schedule(now)
  }
  function schedule(time){
    if(frame||!visible||document.hidden||count<=columns||(!slide&&!canPlay()))return
    last=typeof time==='number'?time:performance.now()
    frame=requestAnimationFrame(tick)
  }
  function resize(){
    columns=Number(getComputedStyle(track).getPropertyValue('--columns'))
    stride=cards[0].getBoundingClientRect().width+20
    $('.gallery-tools').hidden=count<=columns
    slide=null
    position=count<=columns?0:Math.round(position)
    draw()
    schedule()
  }
  function move(to){
    resumeAt=performance.now()+2400
    if(reduced.matches){
      position=to
      draw()
    }else{
      slide={from:position,to,start:performance.now()}
      schedule()
    }
  }
  function step(direction){
    const base=slide?.to??position
    move((direction>0?Math.floor(base):Math.ceil(base))+direction)
  }
  function updateToggle(){
    const label=playing?'Pause automatic scrolling':'Start automatic scrolling'
    toggle.innerHTML=icon(playing?'pause':'play')
    toggle.setAttribute('aria-label',label)
    toggle.title=label
    schedule()
  }
  toggle.onclick=()=>{
    playing=!playing
    resumeAt=0
    if(!playing){slide=null;position=Math.round(position);draw()}
    updateToggle()
  }
  $$('[data-move]').forEach(b=>b.onclick=()=>step(Number(b.dataset.move)))
  gallery.onkeydown=e=>{
    if(count<=columns||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const direction=e.key==='ArrowRight'?1:-1
    if(track.contains(e.target))gallery.querySelector('[data-move="'+direction+'"]').focus({preventScroll:true})
    step(direction)
  }
  track.addEventListener('focusin',e=>{
    if(drag)return
    const i=cards.indexOf(e.target.closest('article'))
    if(i<0||count<=columns)return
    const x=slot(i)
    if(x<0||x>columns-1){
      slide=null
      position=Math.round(position-x+(x<0?0:columns-1))
      draw()
    }
  })
  track.addEventListener('focusout',()=>queueMicrotask(schedule))
  track.onpointerenter=e=>{hovering=e.pointerType==='mouse'}
  track.onpointerleave=()=>{hovering=false;schedule()}
  // Let ordinary vertical scrolling and pinch zoom pass through.
  let wheelTimer
  track.addEventListener('wheel',e=>{
    if(e.ctrlKey||count<=columns||drag)return
    const dx=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX
    if(!dx||(!e.shiftKey&&Math.abs(dx)<=Math.abs(e.deltaY)))return
    e.preventDefault()
    slide=null
    position-=dx*(e.deltaMode===1?16:e.deltaMode===2?stride:1)/stride
    resumeAt=performance.now()+2400
    draw()
    clearTimeout(wheelTimer)
    wheelTimer=setTimeout(()=>move(Math.round(position)),160)
  },{passive:false})
  track.ondragstart=e=>e.preventDefault()
  track.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||count<=columns)return
    clearTimeout(wheelTimer)
    slide=null
    drag={id:e.pointerId,x:e.clientX,start:position,moved:false}
  }
  track.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x
    if(!drag.moved){
      if(Math.abs(dx)<7)return
      drag.moved=true
      track.setPointerCapture(e.pointerId)
      track.classList.add('dragging')
    }
    position=drag.start+dx/stride
    draw()
  }
  function release(e){
    if(!drag||e.pointerId!==drag.id)return
    const {moved,start}=drag
    drag=null
    track.classList.remove('dragging')
    if(moved){
      const delta=position-start
      const target=Math.round(position)
      move(target===Math.round(start)&&Math.abs(delta)>.16?target+Math.sign(delta):target)
    }else schedule()
  }
  window.addEventListener('pointerup',release)
  window.addEventListener('pointercancel',release)
  reduced.addEventListener('change',()=>{
    playing=!reduced.matches
    resize()
    updateToggle()
  })
  new ResizeObserver(resize).observe(track)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(track)
  document.addEventListener('visibilitychange',schedule)
  document.addEventListener('close',schedule,true)
  resize()
  updateToggle()
}
// Original sample artwork. Keep the label on every placeholder, including in zoom.
function sampleCertificate([title,org,year],index){
  const [ink,accent,paper]=[
    ['#172844','#d39234','#fff9ed'],['#173e89','#418cfa','#f2f7ff'],
    ['#114a49','#1ca38b','#f0fcf6'],['#322451','#8665ce','#faf6ff'],
    ['#4e2836','#df7953','#fff6ee'],['#102e4d','#148cb5','#f0faff']
  ][index%6]
  const rings=Array.from({length:32},(_,i)=>
    `<ellipse rx="115" ry="${40+i}" transform="rotate(${i*(7+index)})"/>`).join('')
  const text=(s,y,size,weight=400)=>`<text x="340" y="${y}" font-size="${size}" font-weight="${weight}"
    ${s.length*size>880?'textLength="510" lengthAdjust="spacingAndGlyphs"':''}>${esc(s)}</text>`
  const artwork=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 930 600" width="1395" height="900">
    <rect width="930" height="600" fill="${paper}"/>
    <path fill="${ink}" d="M715 0H930V600H715Q${index%2?830:600} 300 715 0"/>
    <g fill="none" stroke="${accent}" stroke-width="2">
      <rect x="22" y="22" width="886" height="556"/>
      <g transform="translate(850 30) scale(1.9)" opacity=".62">${rings}</g>
      <g transform="translate(820 600) scale(2.2)" opacity=".65">${rings}</g>
      <g transform="translate(732 300)">${rings}</g>
    </g>
    <circle cx="732" cy="300" r="60" fill="${ink}" stroke="${accent}" stroke-width="6"/>
    <path d="M702 285h27l-27 30h27m8 0v-30l23 30v-30" fill="none" stroke="white" stroke-width="6"/>
    <g text-anchor="middle" font-family="Arial,sans-serif" fill="${ink}">
      <rect x="251" y="59" width="178" height="43" rx="5" fill="${ink}"/>
      <text x="340" y="89" font-size="24" font-weight="700" letter-spacing="5" fill="white">SAMPLE</text>
      <text x="340" y="180" font-family="Georgia,serif" font-size="65">Certificate</text>
      <text x="340" y="221" font-size="19" letter-spacing="5">OF COMPLETION</text>
      <path d="M170 257H510M170 476H510" stroke="${accent}" stroke-width="3"/>
      ${text(fullName,340,Math.min(54,900/fullName.length),700)}
      ${text(title,405,Math.min(32,1110/title.length),600)}
      ${text(org+'  ·  '+year,532,24)}
    </g>
  </svg>`
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(artwork)
}

function certificateViewer(){
  document.body.insertAdjacentHTML('beforeend',`
    <dialog id="certificate-viewer" aria-labelledby="document-name">
      <div class="viewer-head"><div aria-live="polite"><h3 id="document-name"></h3><p></p></div>
        <button autofocus aria-label="Close certificate">${icon('close')}</button></div>
      <div class="sheet" tabindex="0" aria-label="Certificate image"><img alt=""></div>
      <div class="viewer-tools">
        <button class="previous" aria-label="Previous certificate">${icon('left')}</button>
        <span></span>
        <button class="next" aria-label="Next certificate">${icon('right')}</button>
        <button class="zoom">Zoom in</button>
        <a target="_blank" rel="noopener">Credential ${icon('up')}</a>
      </div>
    </dialog>`)
  const viewer=$('#certificate-viewer'), sheet=$('.sheet'), image=$('.sheet img')
  const items=p.certificates.map((row,i)=>({row,src:row[5]||sampleCertificate(row,i),sample:!row[5]}))
  let current=0
  function zoom(on){
    sheet.classList.toggle('large',on)
    $('.zoom').textContent=on?'Fit':'Zoom in'
    sheet.scrollLeft=(sheet.scrollWidth-sheet.clientWidth)/2
    sheet.scrollTop=(sheet.scrollHeight-sheet.clientHeight)/2
  }
  function show(index){
    current=(index+items.length)%items.length
    const {row:[title,org,date,url],src,sample}=items[current]
    $('#document-name').textContent=title
    $('.viewer-head p').textContent=[org,date,sample?'Sample preview':''].filter(Boolean).join(' · ')
    $('.viewer-tools span').textContent=(current+1)+' / '+items.length
    const link=$('.viewer-tools a')
    link.hidden=!url
    if(url)link.href=url
    image.alt=(sample?'Sample certificate for ':'Certificate for ')+title
    image.src=src
    if(!viewer.open)viewer.showModal()
    zoom(false)
    if(!reduced.matches)image.animate([{opacity:.3},{opacity:1}],{duration:210})
  }
  $$('.tiles article').forEach((card,i)=>{
    const item=items[i], thumb=card.querySelector('img')
    thumb.onerror=()=>{
      thumb.onerror=null
      item.src=sampleCertificate(item.row,i)
      item.sample=true
      thumb.src=item.src
      if(viewer.open&&current===i)show(i)
    }
    if(thumb.getAttribute('src')!==item.src)thumb.src=item.src
    else if(thumb.complete&&!thumb.naturalWidth)thumb.onerror()
    card.querySelector('.document').onclick=()=>show(i)
    const enlarge=card.querySelector('.enlarge')
    if(enlarge)enlarge.onclick=()=>show(i)
  })
  $('.viewer-head button').onclick=()=>viewer.close()
  $('.previous').onclick=()=>show(current-1)
  $('.next').onclick=()=>show(current+1)
  image.onclick=$('.zoom').onclick=()=>zoom(!sheet.classList.contains('large'))
  viewer.onkeydown=e=>{
    if(e.target===sheet&&sheet.classList.contains('large'))return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      show(current+(e.key==='ArrowLeft'?-1:1))
    }
  }
  viewer.onclick=e=>{
    if(e.target!==viewer)return
    const r=viewer.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()
  }
}
if($('.tiles article')){
  certificateViewer()
  certificateCarousel()
}
