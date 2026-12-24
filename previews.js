// Small, local demonstrations. A real screenshot can replace any of them.
function mountPreview(project,root){
  if(project.image){
    const img=new Image()
    img.alt=project.name+' preview'
    img.src=project.image
    root.append(img)
    return
  }
  if(!Object.hasOwn(previews,project.preview)){
    root.remove()
    return
  }
  root.innerHTML='<div class="preview-title">Interactive sample</div>'
  previews[project.preview](project,root)
}

const previews={
  sprint({tasks},root){
    root.innerHTML+=`<div class="dial"><strong aria-live="polite"></strong></div>
    ${tasks.map((label,i)=>`<label><input type="checkbox" ${i<2?'checked':''}><span>${esc(label)}</span></label>`).join('')}`
    function progress(){
      const percent=Math.round(root.querySelectorAll(':checked').length/tasks.length*100)
      root.style.setProperty('--done',percent+'%')
      root.querySelector('strong').textContent=percent+'%'
    }
    root.onchange=progress
    progress()
  },
  studio({finishes},root){
    root.innerHTML+=`<svg class="scene" viewBox="0 0 260 175" role="img" aria-label="Upholstered lounge chair">
      <defs><linearGradient id="cloth" x2=".35" y2="1"><stop stop-color="white" stop-opacity=".38"/><stop offset=".5" stop-opacity="0"/><stop offset="1" stop-opacity=".32"/></linearGradient></defs>
      <ellipse cx="130" cy="157" rx="98" ry="9" fill="#030711" opacity=".45"/>
      <path d="M62 124L54 156M198 124L206 156M100 121L95 147M160 121L165 147" stroke="#cfad87" stroke-width="7"/>
      <g fill="currentColor"><rect x="48" y="14" width="164" height="111" rx="38"/><rect x="48" y="14" width="164" height="111" rx="38" fill="url(#cloth)"/>
      <rect x="44" y="82" width="172" height="50" rx="20"/><rect x="44" y="82" width="172" height="50" rx="20" fill="url(#cloth)"/>
      ${[26,190].map(x=>`<rect x="${x}" y="66" width="44" height="67" rx="20"/><rect x="${x}" y="66" width="44" height="67" rx="20" fill="url(#cloth)"/>`).join('')}</g>
    </svg><div class="swatches">${finishes.map(([name,color])=>`<button aria-label="${esc(name)}" style="--finish:${esc(color)}"></button>`).join('')}</div><strong role="status"></strong>`
    const choices=[...root.querySelectorAll('button')]
    function choose(i){
      choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
      root.querySelector('svg').style.color=finishes[i][1]
      root.querySelector('strong').textContent=finishes[i][0]
    }
    choices.forEach((b,i)=>b.onclick=()=>choose(i))
    choose(0)
  },
  trail({stops},root){
    root.innerHTML+=`<svg class="scene" viewBox="0 0 260 175" aria-hidden="true">
      ${Array.from({length:18},(_,i)=>`<path d="M0 ${i*11} Q55 ${i*19-160} 115 ${i*12} T260 ${i*10}" fill="none" stroke="#81cadb" opacity=".2"/>`).join('')}
      <path d="M27 138Q100 148 73 110T127 84T173 47L226 26" stroke="#73f3cd" fill="none" stroke-width="3" stroke-dasharray="6 4"/>
      <circle r="9" fill="#70f3e3" stroke="#fff" stroke-width="3"/>
    </svg><strong role="status"></strong><button class="step">Next pin ${icon('right')}</button>`
    let index=0
    function pin(){
      const [x,y]=[[27,138],[127,84],[226,26]][index]
      root.querySelector('circle').style.transform='translate('+x+'px,'+y+'px)'
      root.querySelector('strong').textContent=stops[index].join(' · ')
    }
    root.querySelector('button').onclick=()=>{index=(index+1)%stops.length;pin()}
    pin()
  },
  build({steps},root){
    root.innerHTML+=`<strong role="status"></strong>${steps.map(([name])=>`<div class="timebar">${esc(name)}<span></span><div></div></div>`).join('')}
      <button class="step">Use build cache</button>`
    const button=root.querySelector('button')
    function run(cached){
      const k=cached?2:1
      root.querySelector('strong').textContent='Build · '+steps.reduce((sum,row)=>sum+row[k],0)+'s'
      root.querySelectorAll('.timebar').forEach((row,i)=>{
        row.querySelector('span').textContent=steps[i][k]+'s'
        row.querySelector('div').style.width=steps[i][k]/Math.max(...steps.flatMap(s=>s.slice(1)))*100+'%'
      })
      button.setAttribute('aria-pressed',cached)
    }
    button.onclick=()=>run(button.getAttribute('aria-pressed')!=='true')
    run(false)
  }
}
