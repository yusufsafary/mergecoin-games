(function(){
  var appHashes=["#packs","#collection","#nations","#nft","#quests","#wallet","#feedback"];
  function openApp(scroll){
    document.body.classList.remove("intro-mode");
    document.body.classList.add("app-open");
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
