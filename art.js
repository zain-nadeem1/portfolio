// Sample a tube along a parametric curve and cache the particles as a bitmap.
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let shape=0, paused=reduced.matches, visible=true
const tau=Math.PI*2, {sin,cos}=Math
function point(t){
  if(shape===1)return [238*cos(t),175*sin(2*t),140*sin(t)]
  if(shape===2)return [210*cos(t),210*sin(t),140*sin(4*t)]
  return [107*(sin(t)+2*sin(2*t)),107*(cos(t)-2*cos(2*t)),-132*sin(3*t)]
}
function paint(){
  const light=document.body.classList.contains('light')
  ctx.resetTransform()
  ctx.clearRect(0,0,900,900)
  ctx.translate(450,435)
  ctx.rotate(shape?-.32:-.53)
  let seed=42
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const dots=[]
  for(let i=0;i<690;i++){
    const t=tau*i/690,[x,y,z]=point(t),[a,b,c]=point(t+.001)
    const angle=Math.atan2(b-y,a-x), tilt=Math.atan2(c-z,Math.hypot(b-y,a-x))
    for(let j=0;j<82;j++){
      const u=tau*j/82+t*3, r=(shape?96:78)+11*sin(5*u+3*t)+7*sin(8*t)
      const v=r*cos(u), w=r*sin(u)
      const X=x-v*sin(angle)-w*sin(tilt)*cos(angle),Y=y+v*cos(angle)-w*sin(tilt)*sin(angle)
      dots.push([X,Y,z+w*cos(tilt),.5+.5*cos(u*5+3*t),rand()])
    }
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
  $('output').textContent='0'+(shape+1)+' / '+['Knot','Infinity','Ripple'][shape]
}
function change(step){
  shape=(shape+step+3)%3
  paint()
  if(!reduced.matches)canvas.animate([{opacity:.2,scale:'.88'},{opacity:1,scale:'1'}],{duration:480,easing:'ease-out'})
}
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
