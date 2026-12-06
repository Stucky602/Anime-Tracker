'use strict';
// Progressive accessibility and image recovery for dynamically rendered views.
function enhance(){document.querySelectorAll('button[data-view],button[data-tool],button[data-score],#favorite').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active')||b.classList.contains('selected'))));document.querySelectorAll('img').forEach(i=>{if(!i.dataset.recovery){i.dataset.recovery='1';i.addEventListener('error',()=>{if(!i.src.endsWith('/assets/placeholder.svg'))i.src='assets/placeholder.svg'},{once:true});if(i.complete&&!i.naturalWidth&&!i.src.endsWith('/assets/placeholder.svg'))i.src='assets/placeholder.svg'}});}
new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});enhance();

document.querySelectorAll('[data-launch]').forEach(b=>b.onclick=()=>showTool(b.dataset.launch));

// Normalize existing local records after the custom catalog is loaded.
for(const a of catalog){if(!Object.hasOwn(state,a.id))continue;let r=record(a);r.watched=Math.max(0,Math.min(total(a),Math.floor(Number(r.watched)||0)));r.score=Math.max(0,Math.min(10,Math.floor(Number(r.score)||0)));r.rank=Math.max(0,Math.min(catalog.length,Math.floor(Number(r.rank)||0)));r.notes=String(r.notes||'');r.favorite=r.favorite===true;r.film=r.film===true;const done=r.watched===total(a)&&(a.id!==12||r.film);if(done)r.status='Completed';else if(!['Watching','On hold','Dropped'].includes(r.status))r.status=r.watched?'Watching':'Not started';if(!done)r.date='';state[a.id]=r;}render();
