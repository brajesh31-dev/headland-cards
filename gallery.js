for(const button of document.querySelectorAll('[data-copy]')) button.addEventListener('click',async()=>{
  const status=button.parentElement.querySelector('output');
  try { await navigator.clipboard.writeText(button.dataset.copy); status.textContent='Install command copied.'; }
  catch { status.textContent=button.dataset.copy; }
});
