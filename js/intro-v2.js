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
  function openApp(scroll){
    document.body.classList.remove("intro-mode");
    document.body.classList.add("app-open");
    if(video) video.pause();
    if(scroll){
      var target=document.getElementById("packs");
      if(target) target.scrollIntoView({behavior:"smooth"});
      history.replaceState(null,"","#packs");
    }
  }
  if(appHashes.indexOf(location.hash)>-1||location.search.indexOf("app=1")>-1) openApp(false);
  var btn=document.getElementById("enterApp");
  if(btn) btn.addEventListener("click",function(){openApp(true);});
})();
