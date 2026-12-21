const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
if(btn&&nav)btn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.querySelectorAll('#roomGrid > div').forEach(card=>{
  card.style.display=(b.dataset.filter==='all'||card.dataset.type===b.dataset.filter)?'':'none';});
}));
