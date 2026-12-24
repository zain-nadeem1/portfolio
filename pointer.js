// Keep the click target at the native cursor hotspot. The halo never intercepts input.
const finePointer=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)')
const halo=document.createElement('div')
halo.id='halo'
halo.setAttribute('aria-hidden','true')
document.body.append(halo)
function hideHalo(){
  halo.className=''
}
function locatePointer(e){
  if(!finePointer.matches||e.pointerType!=='mouse'||e.target.closest('input,textarea,dialog'))return hideHalo()
  halo.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'
  halo.classList.add('visible')
  halo.classList.toggle('target',!!e.target.closest('button,a'))
}
document.addEventListener('pointermove',locatePointer,{passive:true})
document.addEventListener('pointerdown',()=>halo.classList.add('pressed'))
document.addEventListener('pointerup',()=>halo.classList.remove('pressed'))
document.documentElement.addEventListener('pointerleave',hideHalo)
window.addEventListener('blur',hideHalo)
window.addEventListener('scroll',hideHalo,{passive:true})
document.addEventListener('keydown',hideHalo)
finePointer.addEventListener('change',hideHalo)
