
(function(){
try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
if(!location.hash){window.scrollTo(0,0);addEventListener('pageshow',function(){if(!location.hash)window.scrollTo(0,0)})}
var b=document.querySelector('.burger'),n=document.querySelector('.nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var r=document.querySelector('.rvs');
if(r){
 var car=r.parentNode,stop=false,go=function(d){var w=r.firstElementChild.offsetWidth+14,m=r.scrollWidth-r.clientWidth;
  if(d>0&&r.scrollLeft>=m-4)r.scrollTo({left:0});else if(d<0&&r.scrollLeft<=4)r.scrollTo({left:m});else r.scrollBy({left:d*w})};
 [].forEach.call(car.querySelectorAll('.carnav button'),function(x){x.addEventListener('click',function(){go(+x.dataset.d)})});
 ['mouseenter','focusin','touchstart'].forEach(function(e){car.addEventListener(e,function(){stop=true},{passive:true})});
 ['mouseleave','focusout'].forEach(function(e){car.addEventListener(e,function(){stop=false})});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){if(!stop&&!document.hidden)go(1)},4500);
}
var q=document.getElementById('q');
if(q){
 var cards=[].slice.call(document.querySelectorAll('.ex')),btns=[].slice.call(document.querySelectorAll('.filters button')),emp=document.getElementById('empty'),g='all';
 function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
 function run(){var t=norm(q.value.trim()),c=0;cards.forEach(function(x){var ok=(g==='all'||x.dataset.g===g)&&(!t||norm(x.dataset.t).indexOf(t)>-1);x.hidden=!ok;if(ok)c++});emp.style.display=c?'none':'block'}
 q.addEventListener('input',run);
 btns.forEach(function(x){x.addEventListener('click',function(){g=x.dataset.g;btns.forEach(function(y){y.setAttribute('aria-pressed',y===x)});run()})});
 if(location.hash.length>1){q.value=decodeURIComponent(location.hash.slice(1)).replace(/-/g,' ');run()}
}
})();
