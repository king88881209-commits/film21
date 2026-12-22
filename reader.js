(()=>{
const leaves=Array.from(document.querySelectorAll('.leaf')),nav=document.getElementById('jump'),prev=document.getElementById('prev'),next=document.getElementById('next')
let current=1,queued=false
function load(n){
 if(n<1||n>leaves.length)return
 const el=leaves[n-1],im=el.querySelector('img')
 if(im.dataset.bound)return
 im.dataset.bound='1'
 function retry(){
  if(el.querySelector('button'))return
  const btn=document.createElement('button');btn.innerText='重新加载';btn.onclick=()=>{btn.remove();im.src=im.dataset.src+'?retry='+Date.now()};el.append(btn)
 }
 im.onerror=retry
 if(!im.getAttribute('src'))im.src=im.dataset.src
 else if(im.complete&&im.naturalWidth===0)retry()
}
function update(n){
 current=n;load(n);load(n+1);load(n-1)
 if(nav){nav.value=String(n);prev.disabled=n===1;next.disabled=n===leaves.length}
}
function go(n){
 n=Math.min(leaves.length,Math.max(1,n))
 update(n);leaves[n-1].scrollIntoView({block:'start'})
}
if(nav){nav.onchange=()=>go(+nav.value);prev.onclick=()=>go(current-1);next.onclick=()=>go(current+1)}
if('IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting)load(+e.target.dataset.p)},{rootMargin:'160px 0px'})
 leaves.forEach(el=>observer.observe(el))
}else leaves.forEach(el=>load(+el.dataset.p))
const start=/^#n(\d+)$/.exec(location.hash)
if(start)go(+start[1]);else update(1)
window.addEventListener('scroll',()=>{
 if(queued)return;queued=true
 requestAnimationFrame(()=>{queued=false
 const el=document.elementFromPoint(innerWidth/2,Math.min(0.42*innerHeight,320))?.closest('.leaf')
 if(el&&+el.dataset.p!==current)update(+el.dataset.p)
 })},{passive:true})
document.querySelector('.back').onclick=function(e){
 if(document.referrer===location.origin+'/'&&history.length>1){e.preventDefault();history.back()}
}
})()
