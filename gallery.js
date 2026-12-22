const themes=[
 {
  "id": "iris",
  "name": "雾蓝丁香",
  "en": "Iris",
  "accent": [
   "#547BD7",
   "#956BB9",
   "#EBAA59"
  ],
  "pale": [
   "#DBE4F6",
   "#E1D5E7",
   "#FEF2CD"
  ],
  "paper": "TCEI",
  "page": 4,
  "fig": 2,
  "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Dual-level_Adaptation_for_Multi-Object_Tracking_Building_Test-Time_Calibration_from_Experience_CVPR_2026_paper.pdf#page=4",
  "text": "雾蓝和淡紫分隔两条分支，少量奶油黄标记输出。",
  "key": "01"
 },
 {
  "id": "glacier",
  "name": "冰蓝浅金",
  "en": "Glacier",
  "accent": [
   "#426FD5",
   "#8297B9",
   "#F0BE50"
  ],
  "pale": [
   "#DAE3F5",
   "#E4E9F2",
   "#FFF2CA"
  ],
  "paper": "VideoITG",
  "page": 6,
  "fig": 4,
  "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_VideoITG_Multimodal_Video_Understanding_with_Instructed_Temporal_Grounding_CVPR_2026_paper.pdf#page=6",
  "text": "用蓝色深浅串联流程，浅金留给少数重点模块。",
  "key": "02"
 },
 {
  "id": "coral",
  "name": "冷蓝珊瑚",
  "en": "Coral",
  "accent": [
   "#4187CE",
   "#E27682",
   "#8C77C9"
  ],
  "pale": [
   "#CFE2F3",
   "#F4CCCC",
   "#D9D2E9"
  ],
  "paper": "LIT-LoRA",
  "page": 4,
  "fig": 2,
  "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Live_Interactive_Training_for_Video_Segmentation_CVPR_2026_paper.pdf#page=4",
  "text": "蓝与珊瑚色拉开分支，浅紫用于辅助步骤。",
  "key": "03"
 },
 {
  "id": "slate",
  "name": "石墨亮蓝",
  "en": "Graphite",
  "accent": [
   "#326DC7",
   "#495873",
   "#93A4BE"
  ],
  "pale": [
   "#D8E8FD",
   "#D7DFEB",
   "#E7EBF1"
  ],
  "paper": "ConceptPose",
  "page": 3,
  "fig": 2,
  "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Kuang_ConceptPose_Training-Free_Zero-Shot_Object_Pose_Estimation_using_Concept_Vectors_CVPR_2026_paper.pdf#page=3",
  "text": "灰阶组织大部分信息，蓝色突出特征和主流程。",
  "key": "04"
 }
], data={
 "1-2": {
  "title": "研究内容与技术路线",
  "versions": [
   {
    "width": 430.8500061035156,
    "height": 410.3500061035156,
    "v": "3"
   },
   {
    "width": 430.8500061035156,
    "height": 410.3500061035156,
    "v": "4"
   }
  ]
 },
 "4-3": {
  "title": "跟踪与姿态估计总体框架",
  "versions": [
   {
    "width": 453.5,
    "height": 211.85000610351562,
    "v": "1"
   },
   {
    "width": 453.5,
    "height": 211.85000610351562,
    "v": "2"
   }
  ]
 },
 "4-4": {
  "title": "掩码引导姿态头",
  "versions": [
   {
    "width": 453.5,
    "height": 276.70001220703125,
    "v": "3"
   },
   {
    "width": 453.5,
    "height": 276.70001220703125,
    "v": "4"
   }
  ]
 },
 "4-7": {
  "title": "双模态输入与训练样本",
  "versions": [
   {
    "width": 453.5,
    "height": 271.54998779296875,
    "v": "3"
   },
   {
    "width": 453.5,
    "height": 271.54998779296875,
    "v": "4"
   }
  ]
 },
 "4-8": {
  "title": "视觉语言模型行为识别",
  "versions": [
   {
    "width": 453.5,
    "height": 275.29998779296875,
    "v": "3"
   },
   {
    "width": 453.5,
    "height": 275.29998779296875,
    "v": "4"
   }
  ]
 },
 "5-3": {
  "title": "天地协同系统架构",
  "versions": [
   {
    "width": 453.5,
    "height": 331.20001220703125,
    "v": "1"
   },
   {
    "width": 453.5,
    "height": 331.20001220703125,
    "v": "2"
   }
  ]
 },
 "5-4": {
  "title": "舱内采样与坐标回映",
  "versions": [
   {
    "width": 444.45001220703125,
    "height": 130.4499969482422,
    "v": "3"
   },
   {
    "width": 444.45001220703125,
    "height": 130.4499969482422,
    "v": "4"
   }
  ]
 }
}
const $=q=>document.querySelector(q), node=t=>document.createElement(t)
const ids=Object.keys(data),pic=$('#pic'),stage=$('#stage'),view=$('#view'),grid=$('#grid')
const original={id:'original',name:'原版',accent:['#284F80','#AA433F','#A46716']}
let fig='4-4',side=0,cur=2,oldMode=false,quad=false,zoom=1
const artwork=()=>data[fig].versions[side]
const source=t=>'preview/'+t.id+'/'+fig+'-v'+artwork().v+'.webp'
const shareKey=()=>'#'+fig+'/v'+artwork().v+'/'+(oldMode?'original':themes[cur].id)+(quad?'/compare':'')
function restore(){
 const [id,v,t,mode]=location.hash.slice(1).split('/')
 if(!ids.includes(id))return
 fig=id; side=Math.max(0,data[fig].versions.findIndex(a=>'v'+a.v===v))
 const j=themes.findIndex(x=>x.id===t)
 if(j>=0)cur=j
 quad=mode==='compare';oldMode=!quad&&t==='original';zoom=1
}
function notice(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(notice.timer);notice.timer=setTimeout(()=>$('#toast').hidden=true,2200)}
async function copy(text,message){
 try{await navigator.clipboard.writeText(text);notice(message)}
 catch(_){const ta=node('textarea');ta.value=text;ta.style.cssText='position:fixed;left:-9999px';document.body.append(ta);ta.select()
 const ok=document.execCommand('copy');ta.remove();if(ok)notice(message);else window.prompt('复制以下内容',text)}
}
function button(label,fn,parent){
 const b=node('button');b.textContent=label;b.onclick=fn;parent.appendChild(b);return b
}
function toggle(b,active){b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)}
function useTheme(n){cur=n;oldMode=false;quad=false;render()}
function go(n){fig=n;zoom=1;render()}
function step(d){go(ids[(ids.indexOf(fig)+d+ids.length)%ids.length])}
function resize(z=zoom){
 const a=artwork(),r=a.width/a.height
 if(quad){
  const two=view.clientWidth>540
  grid.style.gridTemplateColumns=two?'repeat(2,minmax(0,1fr))':'1fr'
  grid.style.maxWidth=two?Math.max(500, Math.min(view.clientWidth,(view.clientHeight-103)*r+66))+'px':'100%'
  grid.style.margin='auto';return
 }
 const pad=parseInt(getComputedStyle(stage).padding)*2+2
 const x=(view.scrollLeft+view.clientWidth/2)/view.scrollWidth, y=(view.scrollTop+view.clientHeight/2)/view.scrollHeight
 zoom=Math.min(5,Math.max(1,z))
 stage.style.width=Math.floor(Math.min(view.clientWidth-pad,(view.clientHeight-pad)*r)*zoom)+pad+'px'
 pic.style.aspectRatio=r;pic.style.cursor=zoom===1?'zoom-in':'zoom-out'
 view.scrollLeft=view.scrollWidth*x-view.clientWidth/2;view.scrollTop=view.scrollHeight*y-view.clientHeight/2
 $('#fit').textContent=zoom===1?'适应':Math.round(zoom*100)+'%'
}
function render(){
 const t=oldMode?original:themes[cur],a=artwork()
 if($('#multi-link'))$('#multi-link').href='multitone/#'+fig+'/prism'
 $('#fid').textContent='图 '+fig;$('h1').textContent=data[fig].title
 ;[...$('#tabs').children].forEach((b,i)=>toggle(b,fig===ids[i]))
 ;[...$('#versions').children].forEach((b,i)=>{b.textContent='版本 '+data[fig].versions[i].v;toggle(b,side===i)})
 ;[...$('#palettes').children].forEach((b,i)=>toggle(b,!oldMode&&i===cur))
 ;[...$('#custom').children].forEach((l,k)=>{
  const c=t.accent[k];l.querySelector('i').style.background=c;l.querySelector('small').textContent=c;l.title='复制 '+c
 })
 $('.paper').hidden=oldMode
 if(!oldMode){
  $('#source').textContent=t.paper+' · Fig. '+t.fig+'　↗';$('#source').href=t.url;$('#detail').textContent=t.text
 }
 $('#old').textContent=oldMode?'回到试色':'看原版';toggle($('#old'),oldMode);toggle($('#quad'),quad)
 stage.hidden=quad;grid.hidden=!quad;$('.switch').hidden=quad
 $('.key').innerHTML=quad?'点击任一方案，查看大图':'<span>←</span><span>→</span> 切换版本　<span>1–4</span> 切换配色'
 if(!quad){
  pic.alt='图 '+fig+' '+data[fig].title+'，版本 '+a.v+'，'+t.name
  pic.src=source(t)
 }else{
  grid.replaceChildren()
  themes.forEach((s,i)=>{
   const m=button('',()=>{useTheme(i);view.scrollTop=0},grid);m.className='mini'
   m.innerHTML='<div class="row"><b>'+s.key+'　'+s.name+'</b><small>'+s.paper+'</small></div>'
   const img=node('img');img.alt=s.name;img.style.aspectRatio=a.width/a.height;img.src=source(s);m.append(img)
  })
 }
 resize()
 document.title=data[fig].title+' · '+(quad?'四套对比':t.name)+' | PaperDraw'
 if(location.hash || fig!=='4-4'||side||cur!==2||oldMode||quad){
  try{history.replaceState(null,'',shareKey())}catch(e){}
 }
}
ids.forEach(n=>{button(n,()=>go(n),$('#tabs')).title=data[n].title})
;[0,1].forEach(i=>button('',()=>{side=i;render()},$('#versions')))
themes.forEach((t,i)=>{
 const b=button('',()=>useTheme(i),$('#palettes'));b.className='theme'
 b.innerHTML='<span><span class="radio"></span>'+t.name+'</span><span class="colors"></span>'
 t.accent.forEach((color,j)=>{const chip=node('i');chip.className='swatch';chip.style.setProperty('--c',color);chip.style.setProperty('--p',t.pale[j]);b.lastChild.append(chip)})
})
;[0,1,2].forEach(k=>{
 const b=button('',()=>{const c=b.querySelector('small').textContent;copy(c,'已复制 '+c)},$('#custom'))
 b.innerHTML='<i></i><small></small>'
})
$('#old').onclick=()=>{quad=false;oldMode=!oldMode;render()}
$('#quad').onclick=()=>{oldMode=false;quad=!quad;zoom=1;render();view.scrollTop=0}
$('#fit').onclick=()=>resize(1);$('#minus').onclick=()=>resize(zoom/1.35);$('#plus').onclick=()=>resize(zoom*1.35)
pic.onclick=()=>resize(zoom===1?1.8:1)
$('#share').onclick=()=>copy(location.href.split('#')[0]+shareKey(),'已复制当前图稿和配色的链接')
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
function wide(){
 const on=document.body.classList.toggle('big')
 $('#wide span').textContent=on?'退出大图':'大图'
 zoom=1;window.scrollTo(0,0);resize()
}
$('#wide').onclick=wide
new ResizeObserver(()=>resize()).observe(view)
window.addEventListener('hashchange',()=>{restore();render()})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();side=e.key==='ArrowLeft'?0:1;render()}
 else if(/^[1-4]$/.test(e.key))useTheme(Number(e.key)-1)
 else if(e.key==='Escape'){if(document.body.classList.contains('big'))wide();else{quad=false;oldMode=false;zoom=1;render()}}
})
restore();render()
