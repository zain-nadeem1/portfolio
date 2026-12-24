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
if($('.tiles article'))certificateCarousel()
