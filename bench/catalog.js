const works=[
  {title:'The Long Way Home',slug:'the-long-way-home',type:'Film',model:'GPT-6.3 Astra',duration:'06:36'},
  {title:'One More Take',slug:'one-more-take',type:'Film',model:'GPT-6.3 Astra',duration:'08:48'},
  {title:'The Long Queue',slug:'the-long-queue',type:'Film',model:'GPT-6.3 Astra',duration:'09:00'},
  {title:'Low Water',slug:'low-water',type:'Game',model:'GPT-6.3 Astra',duration:'Interactive'}
]

const $=selector=>document.querySelector(selector)
const icon=name=>`<svg aria-hidden="true"><use href="#${name}"/></svg>`
const types=[...new Set(works.map(w=>w.type))]
const models=[...new Set(works.map(w=>w.model))]
const params=new URLSearchParams(location.search)
const select=$('#models')
select.add(new Option('All models',''))
for(const model of models)select.add(new Option(model,model))
if(models.includes(params.get('model')))select.value=params.get('model')
let type=types.find(t=>t.toLowerCase()===params.get('type'))||''
let layout=params.get('view')==='list'?'list':'grid'

for(const key of ['',...types]){
  const button=document.createElement('button')
  button.value=key
  button.innerHTML=`${key?icon(key.toLowerCase()):''}${key?key+'s':'All works'} <span></span>`
  button.onclick=()=>{type=key;render()}
  $('#types').append(button)
}
for(const button of document.querySelectorAll('.layouts button')){
  button.onclick=()=>{layout=button.value;render()}
}
select.onchange=render
$('#empty button').onclick=()=>{type='';select.value='';render()}

function render(){
  const byModel=works.filter(w=>!select.value||w.model===select.value)
  const shown=byModel.filter(w=>!type||w.type===type)
  for(const button of document.querySelectorAll('#types button')){
    button.setAttribute('aria-pressed',button.value===type)
    button.querySelector('span').textContent=byModel.filter(w=>!button.value||button.value===w.type).length
  }
  for(const button of document.querySelectorAll('.layouts button'))button.setAttribute('aria-pressed',layout===button.value)
  const gallery=$('#works')
  gallery.className=layout
  gallery.innerHTML=shown.map(w=>{
    const film=w.type==='Film'
    return `<a class="work" href="./${film?'films':'games'}/${w.slug}/">
      <div class="frame">
        <img src="./bench/covers/${w.slug}.webp" alt="" width="1350" height="750">
        <span class="launch">${icon(film?'play':'game')}</span>
        <span class="runtime">${w.duration}</span>
      </div>
      <div class="entry">
        <h2>${w.title}</h2>
        <div class="info">${icon(w.type.toLowerCase())}${w.type}<b></b>${w.model}</div>
      </div>
      <span class="go">${icon('arrow')}</span>
    </a>`
  }).join('')
  $('#status').textContent=`Showing ${shown.length} ${shown.length===1?'work':'works'}`
  $('#empty').hidden=shown.length>0
  const url=new URL(location)
  for(const [key,value] of [['type',type.toLowerCase()],['model',select.value],['view',layout==='list'?layout:'']]){
    if(value)url.searchParams.set(key,value)
    else url.searchParams.delete(key)
  }
  if(url.href!==location.href)history.replaceState(null,'',url)
}
render()

const dialog=$('dialog')
$('#about').onclick=()=>dialog.showModal()
dialog.onclick=e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}

const plot=$('#plot')
for(let i=0;i<68;i++){
  const u=i/67
  const line=document.createElementNS('http://www.w3.org/2000/svg','ellipse')
  const a=u*Math.PI*2
  const x=64+201*u,y=85+16*Math.sin(a+.14)
  line.setAttribute('rx',59+12*Math.cos(a))
  line.setAttribute('ry',24+6*Math.cos(a*2))
  line.setAttribute('transform',`translate(${x} ${y}) rotate(${-54+155*u+30*Math.sin(a)})`)
  plot.append(line)
}
