'use strict';
(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
 // Existing homepage metrics: preserve exact visible text and surrounding copy.
 const patterns = {'5+ years':[5,'','+ years'],'450+ employees':[450,'','+ employees'],'$175,000+':[175000,'$','+'],'210 desks':[210,'',' desks'],'Up to $300K annually':[300,'Up to $','K annually']};
 document.querySelectorAll('.stats .accent').forEach(el=>{const a=patterns[el.textContent.trim()];if(a){el.dataset.count=a[0];el.dataset.prefix=a[1];el.dataset.suffix=a[2];}});
 const animate = el => {
  const target=Number(el.dataset.count); if(!Number.isFinite(target)||reduced.matches)return;
  const final=el.textContent, prefix=el.dataset.prefix||'', suffix=el.dataset.suffix||'';
  const start=performance.now();
  const tick=now=>{const t=Math.min(1,(now-start)/1300);if(t===1||reduced.matches){el.textContent=final;return;}const n=Math.round(target*(1-Math.pow(1-t,3)));el.textContent=prefix+(el.dataset.format==='compact'?(n/1000).toFixed(0)+'K':n.toLocaleString('en-US'))+suffix;requestAnimationFrame(tick);};requestAnimationFrame(tick);
 };
 if('IntersectionObserver' in window && !reduced.matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;observer.unobserve(entry.target);if(entry.target.hasAttribute('data-count'))animate(entry.target);else entry.target.classList.add('revealed');}),{threshold:0.12});
  document.querySelectorAll('[data-count]').forEach(el=>observer.observe(el));
  document.querySelectorAll('[data-reveal]').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});
 }
 if(document.body.matches('.projects-page,.technology-page')){const bar=document.createElement('div');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';};addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();}
})();