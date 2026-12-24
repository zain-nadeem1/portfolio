// Sample a tube along a parametric curve and cache the particles as a bitmap.
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let shape=0, paused=reduced.matches, visible=true
const shapes=['ZN','Knot','Infinity','Ripple']
let previous=[], frame
const tau=Math.PI*2, {sin,cos}=Math
function point(t){
  if(shape===2)return [238*cos(t),175*sin(2*t),140*sin(t)]
  if(shape===3)return [210*cos(t),210*sin(t),140*sin(4*t)]
  return [107*(sin(t)+2*sin(2*t)),107*(cos(t)-2*cos(2*t)),-132*sin(3*t)]
}
// Six overlapping bands follow the strokes of the monogram. Vary their
// depth and edge curvature to give the folds a woven appearance.
function signature(i,j,rand){
  const stroke=Math.floor(i/115),u=(i%115)/114,v=j/81-.5
  const ripple=sin(u*tau+v*2+stroke)*15
  const bands=[
    [-342+294*u,-172+v*82],
    [-65-248*u+v*103,-161+333*u],
    [-339+255*u,172+v*82],
    [28+v*86,186-370*u],
    [28+250*u+v*105,-184+368*u],
    [278+v*86,184-380*u]
  ]
  const [x,y]=bands[stroke]
  const z=115*cos(v*4+u*4+stroke)+60*sin(u*5)
  return [x-y*.16+ripple,y+16*sin(x*.013+v*2),z,.6+.4*cos(v*25+u*6),rand()]
}
function paint(morph=false){
  cancelAnimationFrame(frame)
  const light=document.body.classList.contains('light')
  ctx.resetTransform()
  ctx.clearRect(0,0,900,900)
  ctx.translate(450,435)
  const rotation=shape===0?-.09:shape===1?-.53:-.32
  ctx.rotate(rotation)
  let seed=42
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const dots=[]
  for(let i=0;i<690;i++){
    const t=tau*i/690,[x,y,z]=point(t),[a,b,c]=point(t+.001)
    const angle=Math.atan2(b-y,a-x), tilt=Math.atan2(c-z,Math.hypot(b-y,a-x))
    for(let j=0;j<82;j++){
      if(shape===0){dots.push(signature(i,j,rand));continue}
      const u=tau*j/82+t*3, r=(shape?96:78)+11*sin(5*u+3*t)+7*sin(8*t)
      const v=r*cos(u), w=r*sin(u)
      const X=x-v*sin(angle)-w*sin(tilt)*cos(angle),Y=y+v*cos(angle)-w*sin(tilt)*sin(angle)
      dots.push([X,Y,z+w*cos(tilt),.5+.5*cos(u*5+3*t),rand()])
    }
  }
  // Keep the sample order independent of the depth sort for transitions.
  const samples=[]
  for(let i=0;i<dots.length;i+=5){
    const [x,y]=dots[i]
    samples.push([x*cos(rotation)-y*sin(rotation),x*sin(rotation)+y*cos(rotation)])
  }
  dots.sort((a,b)=>a[2]-b[2])
  function color(x,y,d,alpha){
    const hue=Math.round(193+(.866*x+.51*y)*.18+22*sin(y*.009))
    ctx.fillStyle='hsla('+Math.max(160,hue)+',96%,'+Math.round((light?24:49)+d*23)+'%,'+alpha+')'
  }
  for(let i=0;i<1450;i++){
    const x=rand()*880-440,y=rand()*880-440,r=rand()**4*2+.5
    color(x,y,1,rand()*Math.max(0,1-Math.hypot(x,y)/445))
    ctx.fillRect(x,y,r,r)
  }
  for(const [x,y,z,k,n] of dots){
    const d=(z+250)/500, r=.75+1.5*d+.86*k+n*.45
    color(x,y,d,.09+d*(.4+.49*k))
    ctx.fillRect(x,y,r,r)
  }
  $('output').textContent='0'+(shape+1)+' / '+shapes[shape]
  $('.portrait').setAttribute('aria-pressed',shape===0)
  if(morph===true&&!reduced.matches&&!paused&&visible){
    const finish=ctx.getImageData(0,0,900,900)
    const from=previous
    const start=performance.now()
    ctx.resetTransform()
    const tint=ctx.createLinearGradient(100,0,800,0)
    tint.addColorStop(0,light?'#008471':'#5ef3d7')
    tint.addColorStop(.52,light?'#0075ba':'#31c4ff')
    tint.addColorStop(1,light?'#5738bb':'#ac80ff')
    function travel(now){
      const t=Math.max(0,(now-start)/760)
      if(t>=1||paused||reduced.matches||!visible){ctx.putImageData(finish,0,0);return}
      ctx.clearRect(0,0,900,900)
      ctx.fillStyle=tint
      ctx.globalAlpha=.72
      for(let i=0;i<samples.length;i++){
        const u=Math.max(0,Math.min(1,t*1.22-i/samples.length*.22))
        const mix=u*u*(3-2*u),arc=4*mix*(1-mix)
        const [x,y]=from[i], [a,b]=samples[i]
        ctx.fillRect(450+x+(a-x)*mix-y*arc*.35,435+y+(b-y)*mix+x*arc*.35,3,3)
      }
      ctx.globalAlpha=1
      frame=requestAnimationFrame(travel)
    }
    travel(start)
  }
  previous=samples
}
function change(step){
  shape=(shape+step+shapes.length)%shapes.length
  paint(true)
}
$('.portrait').onclick=()=>change(shape===0?1:-shape)
$('.sculpt').onclick=()=>change(1)
$('#next').onclick=()=>change(1)
$('#prev').onclick=()=>change(-1)
const drift=canvas.animate([{rotate:'-4deg',translate:'0 1%'},{rotate:'5deg',translate:'0 -1%'}],{duration:8500,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})
function motion(){
  if(paused||!visible) drift.pause()
  else drift.play()
  canvas.style.transform=''
  $('#pause').innerHTML=icon(paused?'play':'pause')
  $('#pause').setAttribute('aria-label',paused?'Play animation':'Pause animation')
}
$('.art').onpointermove=e=>{
  if(paused||reduced.matches||e.pointerType==='touch')return
  const r=$('.art').getBoundingClientRect()
  canvas.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*26+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*26+'deg)'
}
$('.art').onpointerleave=()=>canvas.style.transform=''
$('#pause').onclick=()=>{paused=!paused;motion()}
reduced.onchange=()=>{paused=reduced.matches;motion()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(canvas)
window.addEventListener('palette',paint)
paint()
motion()
