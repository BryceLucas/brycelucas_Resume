'use strict';
(() => {
 const nodes=[...document.querySelectorAll('[data-node]')];const layers=[...document.querySelectorAll('[data-layer]')];
 function select(index){nodes.forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.node===index)));layers.forEach(l=>l.hidden=l.dataset.layer!==index);document.querySelectorAll('[data-edge]').forEach(e=>e.classList.toggle('active',e.dataset.edge===index));}
 nodes.forEach(n=>n.addEventListener('click',()=>select(n.dataset.node)));if(nodes.length)select('0');
 const filters=document.querySelector('.filter-row');if(!filters)return;filters.hidden=false;const cards=[...document.querySelectorAll('.tech-card')];const status=document.querySelector('.tech-status');
 function filter(category){filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.techFilter===category)));let count=0;cards.forEach(c=>{c.hidden=category!=='All'&&c.dataset.techCategory!==category;if(!c.hidden)count++;});status.textContent=`Showing ${count} technologies`;}
 filters.addEventListener('click',e=>{const b=e.target.closest('[data-tech-filter]');if(b)filter(b.dataset.techFilter);});filter('All');
})();