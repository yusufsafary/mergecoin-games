(function(){
  var appHashes=["#packs","#collection","#nations","#nft","#quests","#wallet","#feedback"];
  var video=document.getElementById("introBg");
  function playFilm(){
    if(!video||document.body.classList.contains("app-open")) return;
    video.muted=true; video.defaultMuted=true; video.volume=0;
    video.setAttribute("muted",""); video.setAttribute("playsinline","");
    var p=video.play();
    if(p&&p.catch) p.catch(function(){});
  }
  if(video){
    video.muted=true; video.defaultMuted=true;
    ["loadedmetadata","loadeddata","canplay","canplaythrough"].forEach(function(e){video.addEventListener(e,playFilm);});
    document.addEventListener("visibilitychange",function(){if(!document.hidden)playFilm();});
    ["pointerdown","touchstart","click"].forEach(function(e){document.addEventListener(e,playFilm,{passive:true});});
    playFilm();
    var tries=0,timer=setInterval(function(){
      tries++;
      if(!video.paused&&video.currentTime>0){clearInterval(timer);return;}
      playFilm();
      if(tries>40)clearInterval(timer);
    },500);
  }
  if("scrollRestoration" in history) history.scrollRestoration="manual";
  function openApp(){
    document.body.classList.remove("intro-mode");
    document.body.classList.add("app-open");
    if(video) video.pause();
    window.scrollTo(0,0);
    history.replaceState(null,"",location.pathname+location.search);
  }
  if(appHashes.indexOf(location.hash)>-1||location.search.indexOf("app=1")>-1) openApp();
  var btn=document.getElementById("enterApp");
  if(btn) btn.addEventListener("click",function(){
    var intro=document.querySelector(".intro");
    var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!intro||reduced){openApp();return;}
    btn.disabled=true;
    intro.classList.add("leaving");
    setTimeout(openApp,420);
  });
})();
