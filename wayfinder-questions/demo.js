import './index.js';
document.documentElement.classList.toggle('embed',new URLSearchParams(location.search).has('embed'));
const button=document.querySelector('.tour'),target=document.querySelector('wayfinder-questions');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const sync=()=>button.hidden=reduced.matches;
sync();reduced.addEventListener('change',sync);
button.addEventListener('click',()=>{
  const paused=button.getAttribute('aria-pressed')!=='true';
  button.setAttribute('aria-pressed',String(paused));
  button.textContent=paused?'Resume motion':'Pause motion';
  target.setTour(!paused);
});
