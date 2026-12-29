const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
if(btn&&nav)btn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const panels=[...document.querySelectorAll('#roomGrid .room-panel')];
 panels.forEach(card=>{
  card.hidden=!(b.dataset.filter==='all'||card.dataset.type===b.dataset.filter);});
 const visible=panels.filter(card=>!card.hidden);
 if(visible.length&&!visible.some(card=>card.classList.contains('is-active'))){
  panels.forEach(card=>card.classList.remove('is-active'));
  visible[0].classList.add('is-active');}
}));

// room strip: hover/focus expands one panel; whole panel is the link.
// On touch screens wider than mobile layout, first tap expands, second tap opens the room.
document.querySelectorAll('.room-strip').forEach(strip=>{
 const panels=[...strip.querySelectorAll('.room-panel')];
 const activate=panel=>panels.forEach(p=>p.classList.toggle('is-active',p===panel));
 panels.forEach(panel=>{
  panel.addEventListener('mouseenter',()=>{
   if(window.matchMedia('(hover:hover)').matches)activate(panel);});
  panel.addEventListener('focus',()=>activate(panel));
  panel.addEventListener('click',e=>{
   if(!strip.classList.contains('special-strip')&&window.matchMedia('(hover:none)').matches&&window.innerWidth>820&&!panel.classList.contains('is-active')){
    e.preventDefault();activate(panel);}});
 });
});

// hero banner slider (image check, infinite loop)
(function(){
 const slider=document.getElementById('heroSlider'); if(!slider) return;
 const slides=[...slider.querySelectorAll('.hero-slide')];
 const track=document.getElementById('heroTrack');
 const label=document.getElementById('heroLabel'), count=document.getElementById('heroCount'), dotsBox=document.getElementById('heroDots');
 const len=slides.length;
 track.insertBefore(slides[len-1].cloneNode(true),track.firstChild);
 track.appendChild(slides[0].cloneNode(true));
 let i=0,pos=1,busy=false,timer=null,resumeTimer=null;
 slides.forEach((_,n)=>{const d=document.createElement('button');d.setAttribute('aria-label',(n+1)+'번 배너');d.addEventListener('click',()=>{goTo(n);scheduleResume();});dotsBox.appendChild(d);});
 const dots=[...dotsBox.children];
 function render(animate){track.style.transition=animate?'':'none';track.style.transform='translateX(-'+(pos*100)+'%)';dots.forEach((d,k)=>d.classList.toggle('on',k===i));label.textContent=slides[i].dataset.label;count.textContent=(i+1)+' / '+len;}
 function move(dir){if(busy)return;busy=true;i=(i+dir+len)%len;pos+=dir;render(true);}
 function goTo(n){if(busy||n===i)return;busy=true;i=n;pos=n+1;render(true);}
 track.addEventListener('transitionend',e=>{if(e.propertyName!=='transform')return;if(pos===0)pos=len;else if(pos===len+1)pos=1;render(false);busy=false;});
 function pauseAuto(){clearInterval(timer);clearTimeout(resumeTimer);}
 function restart(){pauseAuto();timer=setInterval(()=>move(1),4000);}
 function scheduleResume(delay){pauseAuto();resumeTimer=setTimeout(restart,delay||5000);}
 document.getElementById('heroPrev').addEventListener('click',()=>{move(-1);scheduleResume();});
 document.getElementById('heroNext').addEventListener('click',()=>{move(1);scheduleResume();});
 slider.addEventListener('mouseenter',pauseAuto);
 slider.addEventListener('mouseleave',()=>scheduleResume(3000));

 // drag / swipe
 let dragX=null,dragDX=0;
 slider.addEventListener('pointerdown',e=>{if(busy||e.target.closest('button,a'))return;dragX=e.clientX;dragDX=0;pauseAuto();slider.classList.add('dragging');slider.setPointerCapture(e.pointerId);});
 slider.addEventListener('pointermove',e=>{if(dragX===null)return;dragDX=e.clientX-dragX;track.style.transition='none';track.style.transform='translateX(calc(-'+(pos*100)+'% + '+dragDX+'px))';});
 function endDrag(){if(dragX===null)return;const dx=dragDX;dragX=null;dragDX=0;slider.classList.remove('dragging');if(dx<=-50)move(1);else if(dx>=50)move(-1);else render(true);scheduleResume();}
 slider.addEventListener('pointerup',endDrag);
 slider.addEventListener('pointercancel',endDrag);
 render(false);restart();
})();

// generic room slider (infinite, swipe, auto pause/resume)
document.querySelectorAll('[data-slider]').forEach(slider=>{
 const track=slider.querySelector('.room-track');
 const slides=[...track.children]; const len=slides.length; if(!len) return;
 track.insertBefore(slides[len-1].cloneNode(true),track.firstChild);
 track.appendChild(slides[0].cloneNode(true));
 const dotsBox=slider.querySelector('[data-dots]'), count=slider.querySelector('[data-count]');
 const thumbs=[...slider.parentElement.querySelectorAll('.room-thumb')];
 let i=0,pos=1,busy=false,timer=null,resumeTimer=null;
 slides.forEach((_,n)=>{const d=document.createElement('button');d.setAttribute('aria-label',(n+1)+'번 사진');d.addEventListener('click',()=>{goTo(n);scheduleResume();});dotsBox.appendChild(d);});
 const dots=[...dotsBox.children];
 function render(animate){track.style.transition=animate?'':'none';track.style.transform='translateX(-'+(pos*100)+'%)';dots.forEach((d,k)=>d.classList.toggle('on',k===i));thumbs.forEach((t,k)=>t.classList.toggle('on',k===i));if(count)count.textContent=(i+1)+' / '+len;}
 function move(dir){if(busy)return;busy=true;i=(i+dir+len)%len;pos+=dir;render(true);}
 function goTo(n){if(busy||n===i)return;busy=true;i=n;pos=n+1;render(true);}
 track.addEventListener('transitionend',e=>{if(e.propertyName!=='transform')return;if(pos===0)pos=len;else if(pos===len+1)pos=1;render(false);busy=false;});
 function pauseAuto(){clearInterval(timer);clearTimeout(resumeTimer);}
 function restart(){pauseAuto();timer=setInterval(()=>move(1),4000);}
 function scheduleResume(delay){pauseAuto();resumeTimer=setTimeout(restart,delay||5000);}
 slider.querySelector('[data-prev]').addEventListener('click',()=>{move(-1);scheduleResume();});
 slider.querySelector('[data-next]').addEventListener('click',()=>{move(1);scheduleResume();});
 thumbs.forEach((t,n)=>t.addEventListener('click',()=>{goTo(n);scheduleResume();}));
 slider.addEventListener('mouseenter',pauseAuto);
 slider.addEventListener('mouseleave',()=>scheduleResume(3000));
 let dragX=null,dragDX=0;
 slider.addEventListener('pointerdown',e=>{if(busy||e.target.closest('button,a'))return;dragX=e.clientX;dragDX=0;pauseAuto();slider.classList.add('dragging');slider.setPointerCapture(e.pointerId);});
 slider.addEventListener('pointermove',e=>{if(dragX===null)return;dragDX=e.clientX-dragX;track.style.transition='none';track.style.transform='translateX(calc(-'+(pos*100)+'% + '+dragDX+'px))';});
 function endDrag(){if(dragX===null)return;const dx=dragDX;dragX=null;dragDX=0;slider.classList.remove('dragging');if(dx<=-50)move(1);else if(dx>=50)move(-1);else render(true);scheduleResume();}
 slider.addEventListener('pointerup',endDrag);
 slider.addEventListener('pointercancel',endDrag);
 render(false);restart();
});
