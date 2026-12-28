const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
if(btn&&nav)btn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.querySelectorAll('#roomGrid > div').forEach(card=>{
  card.style.display=(b.dataset.filter==='all'||card.dataset.type===b.dataset.filter)?'':'none';});
}));

// hero banner slider (image check)
(function(){
 const slider=document.getElementById('heroSlider'); if(!slider) return;
 const slides=[...slider.querySelectorAll('.hero-slide')];
 const track=document.getElementById('heroTrack');
 const label=document.getElementById('heroLabel'), count=document.getElementById('heroCount'), dotsBox=document.getElementById('heroDots');
 let i=0, timer=null;
 slides.forEach((_,n)=>{const d=document.createElement('button');d.setAttribute('aria-label',(n+1)+'번 배너');d.addEventListener('click',()=>{show(n);restart();});dotsBox.appendChild(d);});
 const dots=[...dotsBox.children];
 function show(n){i=(n+slides.length)%slides.length;track.style.transform='translateX(-'+(i*100)+'%)';dots.forEach((d,k)=>d.classList.toggle('on',k===i));label.textContent=slides[i].dataset.label;count.textContent=(i+1)+' / '+slides.length;}
 function restart(){clearInterval(timer);timer=setInterval(()=>show(i+1),4000);}
 document.getElementById('heroPrev').addEventListener('click',()=>{show(i-1);restart();});
 document.getElementById('heroNext').addEventListener('click',()=>{show(i+1);restart();});
 slider.addEventListener('mouseenter',()=>clearInterval(timer));
 slider.addEventListener('mouseleave',restart);
 show(0);restart();
})();
