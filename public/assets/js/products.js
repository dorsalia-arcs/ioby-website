'use strict';
// PRODUCTS: 端末で絞り込むボタン
document.querySelectorAll('.lib-filter button').forEach(function(b){b.addEventListener('click',function(){
  var k=b.dataset.filter,shown=0;
  document.querySelectorAll('.lib-filter button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  document.querySelectorAll('.lib-card:not(.lib-soon)').forEach(function(c){var on=k==='all'||c.dataset.platforms.split(' ').indexOf(k)>=0;c.hidden=!on;if(on)shown++});
  var e=document.querySelector('.lib-empty');if(e)e.hidden=shown>0;
  var n=document.querySelector('.lib-count b');if(n)n.textContent=shown;
});});
