
const btn = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
if(btn){ btn.addEventListener('click', ()=> menu.classList.toggle('open')); }

document.addEventListener('click',(e)=>{
  const a=e.target.closest('[data-lightbox]');
  if(!a) return;
  e.preventDefault();
  const src=a.getAttribute('href');
  const overlay=document.createElement('div');
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;z-index:1000;padding:24px';
  const img=document.createElement('img');
  img.src=src; img.alt='Expanded photo';
  img.style.cssText='max-width:min(100%,1200px);max-height:90vh;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.5)';
  overlay.appendChild(img);
  overlay.addEventListener('click',()=>overlay.remove());
  document.body.appendChild(overlay);
});

const form=document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    document.querySelector('.success')?.setAttribute('style','display:block');
    form.reset();
  });
}
