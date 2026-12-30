/* Hookspace v37 lite polish */
(function(){"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
document.querySelectorAll(".section-head .eyebrow").forEach(function(el,i){el.setAttribute("data-index",String(i+1).padStart(2,"0"));});
/* lazy-load NFT loops only near viewport, pause offscreen */
var videos=document.querySelectorAll("video[data-src]");
if(videos.length&&"IntersectionObserver" in window){
 var vio=new IntersectionObserver(function(es){es.forEach(function(en){var v=en.target;
  if(en.isIntersecting){if(!v.src){v.src=v.dataset.src;v.load();}if(!reduced){var p=v.play();if(p&&p.catch)p.catch(function(){});}}
  else v.pause();});},{threshold:.12,rootMargin:"240px 0px"});
 videos.forEach(function(v){vio.observe(v);});
}else videos.forEach(function(v){v.src=v.dataset.src;});
/* desktop pointer glow, one rAF per frame */
if(fine&&!reduced){var raf=0,last=null;
 document.addEventListener("pointermove",function(e){last=e;if(raf)return;raf=requestAnimationFrame(function(){raf=0;var card=last.target.closest&&last.target.closest(".pack-card,.nation-card,.nft-thumb,.wl-nft");if(!card)return;var r=card.getBoundingClientRect();card.style.setProperty("--mx",((last.clientX-r.left)/r.width*100)+"%");card.style.setProperty("--my",((last.clientY-r.top)/r.height*100)+"%");});},{passive:true});}
document.querySelectorAll(".filter-row").forEach(function(row){function s(){row.classList.toggle("at-end",row.scrollLeft+row.clientWidth>=row.scrollWidth-4);}row.addEventListener("scroll",s,{passive:true});s();});
})();
