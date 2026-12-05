const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn?.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',String(open));
});
navLinks?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  navLinks.classList.remove('open');
  menuBtn?.setAttribute('aria-expanded','false');
}));

document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const filter=btn.dataset.filter;
  document.querySelectorAll('.work-card').forEach(card=>{
    card.style.display=(filter==='all'||card.dataset.kind===filter)?'':'none';
  });
}));

// If an asset is accidentally omitted during GitHub upload, show a designed fallback
// instead of a broken-image icon or a large empty white rectangle.
document.querySelectorAll('.image-button img').forEach(img=>{
  img.addEventListener('error',()=>{
    const button=img.closest('.image-button');
    button?.classList.add('image-missing');
    img.style.display='none';
    const label=document.createElement('span');
    label.textContent='PREVIEW FILE NOT FOUND';
    label.className='missing-label';
    button?.appendChild(label);
  },{once:true});
});

const lightbox=document.getElementById('lightbox');
const lightboxImg=document.getElementById('lightboxImg');
document.querySelectorAll('.image-button').forEach(button=>button.addEventListener('click',()=>{
  if(button.classList.contains('image-missing')) return;
  lightboxImg.src=button.dataset.full;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}));
function closeBox(){
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden','true');
  if(lightboxImg) lightboxImg.src='';
  document.body.style.overflow='';
}
document.getElementById('lightboxClose')?.addEventListener('click',closeBox);
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)closeBox();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeBox();});
