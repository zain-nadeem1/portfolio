// Illustrative miniatures run locally without external APIs or uploaded visitor data.
function mountPreview(project,root){
  if(project.image){
    const img=new Image()
    img.alt=project.name+' preview'
    img.src=project.image
    root.append(img)
    return
  }
  if(!Object.hasOwn(previews,project.preview))return root.remove()
  root.dataset.preview=project.preview
  root.setAttribute('role','group')
  root.setAttribute('aria-label',project.name+' interactive preview')
  previews[project.preview](root)
}

function choices(root,labels,select){
  const controls=root.querySelector('.choices')
  controls.innerHTML=labels.map(label=>`<button>${esc(label)}</button>`).join('')
  const buttons=[...controls.children]
  function choose(index){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    select(index)
  }
  buttons.forEach((button,i)=>button.onclick=()=>choose(i))
  choose(0)
}

const previews={
  pantry(root){
    const ingredients=['Rice','Chicken','Potato','Egg','Tomato','Peas']
    const recipes=[['Chicken pulao',[0,1,5]],['Aloo anda',[2,3,4]],['Matar pulao',[0,5,2]],['Chicken karahi',[1,4]]]
    root.innerHTML=`<div class="preview-title">Pantry demo</div>
      <div class="phone"><strong>What’s in your kitchen?</strong>
      <div class="pantry-grid">${ingredients.map((name,i)=>`<button aria-pressed="${i<2}">${name}</button>`).join('')}</div>
      <div class="dish" role="status"><strong></strong><meter min="0" max="1" aria-label="Ingredient match"></meter><span></span></div></div>`
    const buttons=[...root.querySelectorAll('button')]
    function match(){
      const has=i=>buttons[i].getAttribute('aria-pressed')==='true'
      const [name,missing,score]=recipes.map(([name,ids])=>{
        const missing=ids.filter(i=>!has(i))
        return [name,missing,1-missing.length/ids.length]
      }).sort((a,b)=>b[2]-a[2])[0]
      root.querySelector('.dish strong').textContent=score?name+' · '+Math.round(score*100)+'%':'Select ingredients'
      root.querySelector('meter').value=score
      root.querySelector('.dish span').textContent=!score?'Find a recipe match':missing.length?'Add '+missing.map(i=>ingredients[i].toLowerCase()).join(' and '):'All key ingredients ready'
    }
    buttons.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');match()})
    match()
  },
  mission(root){
    root.innerHTML=`<div class="preview-title">Simulated telemetry</div>
      <svg class="scope" viewBox="0 0 260 122" aria-hidden="true">
        <path d="M0 30H260M0 60H260M0 90H260M52 0V122M104 0V122M156 0V122M208 0V122" stroke="#ffffff18"/>
        <polyline pathLength="1"/><circle r="4" cx="252"/>
      </svg><strong role="status"></strong><div class="choices"></div>`
    const runs=[[20,25,24,38,48,55,74,81,79,85,92],[87,82,89,92,88,85,88,90,86,84,82],[84,74,68,51,49,35,24,23,18,12,9]]
    choices(root,['Ignition','Burn','Cooling'],i=>{
      const values=runs[i],end=values.at(-1)
      const trace=root.querySelector('polyline')
      trace.setAttribute('points',values.map((v,n)=>(2+25*n)+','+(111-v)).join(' '))
      root.querySelector('circle').setAttribute('cy',111-end)
      root.querySelector('strong').textContent='Relative heat · '+end+' / 100'
      if(!reduced.matches)trace.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:530})
    })
  },
  match(root){
    root.innerHTML=`<div class="preview-title">Illustrative scores</div>
      <strong>Article · Red fox habitat</strong>
      <div class="specimen" aria-hidden="true">
        <svg viewBox="0 0 180 112">
          <path d="M18 28V12H38M142 12H162V28M162 84V100H142M38 100H18V84" stroke="var(--mint)"/>
          <g stroke="none">
            <path class="ears" fill="currentColor"/>
            <path d="M48 61L65 34 90 29 115 34 132 61 90 99Z" fill="currentColor"/>
            <path d="M48 61L76 67 90 87 104 67 132 61 90 99Z" fill="#fff1dd"/>
            <path d="M90 29L78 67 90 87 102 67Z" fill="#ffffff35"/>
            <path d="M84 83H96L90 90Z" fill="#0a1422"/>
            <circle cx="72" cy="59" r="3" fill="#101420"/><circle cx="108" cy="59" r="3" fill="#101420"/>
          </g>
        </svg>
      </div>
      <div class="choices"></div><strong role="status"></strong>`
    choices(root,['Fox','Wolf','Dog'],i=>{
      root.querySelector('.specimen svg').style.color=['#ff883f','#91a7c4','#c49062'][i]
      root.querySelector('.ears').setAttribute('d',[
        'M50 59L48 10 84 36H96L132 10 130 59Z',
        'M48 62L60 14 86 40H94L120 14 132 62 125 80 90 90 55 80Z',
        'M78 39Q43 12 41 67Q42 91 60 64L90 46 120 64Q138 91 139 67Q137 12 102 39Z'
      ][i])
      root.querySelector('[role=status]').textContent=['96% · Subject matched','74% · Wrong species','61% · Wrong species'][i]
      if(!reduced.matches)root.querySelector('.specimen').animate([{opacity:.3},{opacity:1}],{duration:300})
    })
  },
  pipeline(root){
    const stages=['Fetch','Decode','Execute','Memory','Write back']
    root.innerHTML=`<div class="preview-title">Single instruction demo</div>
      <code>add $t0, $t1, $t2</code><div class="stages" aria-hidden="true">${['IF','ID','EX','MEM','WB'].map(label=>`<span>${label}</span>`).join('')}</div>
      <strong role="status"></strong><code class="registers"></code>
      <div class="choices"><button>Reset</button><button>Step →</button></div>`
    const [reset,step]=root.querySelectorAll('button')
    let index=0
    function draw(){
      root.querySelectorAll('.stages span').forEach((s,i)=>s.classList.toggle('current',i===index))
      root.querySelector('strong').textContent=(index+1)+' / 5 · '+stages[index]
      root.querySelector('.registers').textContent='$t1: 7   $t2: 5   $t0: '+(index===4?'12':'0')
      step.textContent=index===4?'Restart':'Step →'
    }
    step.onclick=()=>{index=(index+1)%5;draw()}
    reset.onclick=()=>{index=0;draw()}
    draw()
  }
}
