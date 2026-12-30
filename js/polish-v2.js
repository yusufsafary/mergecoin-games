/* Hookspace v34 polish: scroll progress, pointer glow, hero tilt,
   count-up stats, offscreen video pause, filter fade state.
   Pure enhancement; every feature no-ops when absent. */
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;

/* scroll progress bar */
var bar=document.createElement("div");
bar.className="scroll-progress";bar.setAttribute("aria-hidden","true");
document.body.appendChild(bar);
var ticking=false;
function progress(){
  var max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform="scaleX("+(max>0?Math.min(1,scrollY/max):0)+")";
  ticking=false;
}
addEventListener("scroll",function(){
  if(!ticking){ticking=true;requestAnimationFrame(progress);}
},{passive:true});
progress();

/* pointer glow on cards */
if(fine&&!reduced){
  document.addEventListener("pointermove",function(e){
    var card=e.target.closest&&e.target.closest(".pack-card,.nation-card,.nft-thumb,.wl-nft");
    if(!card)return;
    var r=card.getBoundingClientRect();
    card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
    card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
  },{passive:true});
}

/* hero art gentle tilt toward pointer, springs back on leave */
var art=document.querySelector(".hero-art");
if(art&&fine&&!reduced){
  var pack=art.querySelector(".hero-pack-real"),card=art.querySelector(".hero-card-real");
  var raf=null;
  art.addEventListener("pointermove",function(e){
    var r=art.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    if(raf)cancelAnimationFrame(raf);
    raf=requestAnimationFrame(function(){
      if(pack)pack.style.transform="translate3d("+(x*-10)+"px,"+(y*-8)+"px,0) rotate("+(x*-2.2)+"deg)";
      if(card)card.style.transform="translate3d("+(x*12)+"px,"+(y*9)+"px,0) rotate("+(x*2.6)+"deg)";
    });
  },{passive:true});
  art.addEventListener("pointerleave",function(){
    [pack,card].forEach(function(el){
      if(!el)return;
      el.style.transition="transform .7s cubic-bezier(.2,.9,.25,1.15)";
      el.style.transform="";
      setTimeout(function(){el.style.transition="";},720);
    });
  });
}

/* count-up hero stats once visible */
var stats=document.querySelectorAll(".stats strong");
if(stats.length&&"IntersectionObserver" in window&&!reduced){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      io.unobserve(en.target);
      var raw=en.target.textContent.trim();
      var m=raw.match(/^(\D*)(\d[\d,]*)(\D*)$/);
      if(!m)return;
      var target=parseInt(m[2].replace(/,/g,""),10),start=null;
      function step(ts){
        if(!start)start=ts;
        var p=Math.min(1,(ts-start)/750),ease=1-Math.pow(1-p,3);
        en.target.textContent=m[1]+Math.round(target*ease).toLocaleString("en-US")+m[3];
        if(p<1)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  },{threshold:.6});
  stats.forEach(function(s){io.observe(s);});
}

/* pause NFT loops offscreen, resume on screen: battery + smoothness */
var videos=document.querySelectorAll("video[autoplay]");
if(videos.length&&"IntersectionObserver" in window){
  var vio=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){var p=en.target.play();if(p&&p.catch)p.catch(function(){});}
      else en.target.pause();
    });
  },{threshold:.15});
  videos.forEach(function(v){vio.observe(v);});
}

/* filter row edge fade clears at scroll end */
document.querySelectorAll(".filter-row").forEach(function(row){
  function state(){
    row.classList.toggle("at-end",row.scrollLeft+row.clientWidth>=row.scrollWidth-4);
  }
  row.addEventListener("scroll",state,{passive:true});
  addEventListener("resize",state);state();
});
})();

/* v35: indexed section rails + specimen card tilt */
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
document.querySelectorAll(".section-head .eyebrow").forEach(function(el,i){
  el.setAttribute("data-index",String(i+1).padStart(2,"0"));
});
if(!fine||reduced)return;
var sel=".pack-card,.nation-card,.collection-card,.nft-thumb,.wl-nft,.dash-stat";
document.addEventListener("pointermove",function(e){
  var card=e.target.closest&&e.target.closest(sel);
  if(!card)return;
  var r=card.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  card.style.setProperty("--mx",(x*100)+"%");
  card.style.setProperty("--my",(y*100)+"%");
  card.style.transform="perspective(900px) rotateX("+((.5-y)*3.2).toFixed(2)+"deg) rotateY("+((x-.5)*3.6).toFixed(2)+"deg) translateY(-4px)";
},{passive:true});
document.addEventListener("pointerout",function(e){
  var card=e.target.closest&&e.target.closest(sel);
  if(card&&!card.contains(e.relatedTarget))card.style.transform="";
},{passive:true});
})();
