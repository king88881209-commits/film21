(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),entries=all('.project'),tabs=all('[data-group]'),search=$('input'),store='film-list-2'
let group='all',saved=null
function apply(){
 const terms=search.value.trim().toLowerCase().split(/\s+/)
 for(let p of entries){p.hidden=(group!=='all'&&p.dataset.cat!==group)||!terms.every(s=>(p.dataset.q+p.textContent).toLowerCase().includes(s))}
 for(let b of tabs)b.setAttribute('aria-pressed',String(b.dataset.group===group))
 $('#empty').hidden=entries.some(p=>!p.hidden)
}
function remember(){
 try{sessionStorage.setItem(store,JSON.stringify({group,search:search.value,open:entries.filter(p=>p.open).map(p=>p.id),pub:entries.filter(p=>p.querySelector('.pub[open]')).map(p=>p.id),y:scrollY}))}catch{}
}
function restore(){
 let h=location.hash.slice(1),p=document.getElementById(h)
 if(!p||!p.classList.contains('project'))return
 try{saved=JSON.parse(sessionStorage.getItem(store))}catch{}
 if(saved&&saved.open.includes(h)){group=saved.group;search.value=saved.search;apply();for(const x of entries){x.open=saved.open.includes(x.id);if(saved.pub.includes(x.id)&&x.querySelector('.pub'))x.querySelector('.pub').open=true}}
 p.hidden=false;p.open=true
 requestAnimationFrame(()=>{let top=p.getBoundingClientRect().top+scrollY;let dest=saved?.open.includes(h)&&saved.y>=top-120&&saved.y<top+p.offsetHeight-40?saved.y:top;scrollTo(0,dest)})
}
search.addEventListener('input',apply)
for(let btn of tabs)btn.onclick=()=>{group=btn.dataset.group;apply()}
$('#reset').onclick=()=>{group='all';search.value='';apply()}
for(let p of entries){
 let sum=p.querySelector('summary')
 sum.addEventListener('click',()=>{if(!p.open)requestAnimationFrame(()=>{if(p.getBoundingClientRect().top>innerHeight*.28)p.scrollIntoView()})})
 p.querySelector('.collapse').onclick=e=>{e.preventDefault();p.open=false;p.scrollIntoView()}
 for(let a of p.querySelectorAll('.record,.doc,.jump a'))a.addEventListener('click',remember)
}
$('#top').onclick=e=>{e.preventDefault();scrollTo(0,0)}
restore()
})()
