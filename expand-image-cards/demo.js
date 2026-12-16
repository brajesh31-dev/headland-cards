import './index.js';
const embedded=new URLSearchParams(location.search).has('embed');
document.documentElement.classList.toggle('embed',embedded);
const component=document.querySelector('expand-image-cards');
if(embedded) for(const link of component.querySelectorAll('a')){
  link.href='./full.html'+new URL(link.href).hash;
  link.target='_blank';
  link.rel='noopener';
}
const toggle=document.querySelector('.tour');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const updatePreference=()=>{toggle.hidden=reduce.matches;};
updatePreference();
reduce.addEventListener('change',updatePreference);
toggle.addEventListener('click',()=>{
  const paused=toggle.getAttribute('aria-pressed')!=='true';
  toggle.setAttribute('aria-pressed',String(paused));
  toggle.textContent=paused?'Resume motion':'Pause motion';
  component.setTour(!paused);
});
