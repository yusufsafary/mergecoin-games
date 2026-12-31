/* Hookspace quests v1: daily quests, special rewards, Season 01 challenge.
   Rewards pay testnet points only. No cash value, no token promise. */
(function(){
"use strict";
function today(){return new Date().toISOString().slice(0,10);}
function fmt(n){return Math.round(n).toLocaleString("en-US");}
function ensure(s){
  if(!s.daily||typeof s.daily!=="object")s.daily={};
  if(!s.questClaimed||typeof s.questClaimed!=="object")s.questClaimed={};
  if(!s.seasonClaimed||typeof s.seasonClaimed!=="object")s.seasonClaimed={};
  if(!s.specialClaimed||typeof s.specialClaimed!=="object")s.specialClaimed={};
  if(typeof s.streak!=="number")s.streak=0;
  if(s.questDay!==today()){s.questDay=today();s.daily={packs:0,claims:0,merges:0,rare:0};s.questClaimed={};}
  ["packs","claims","merges","rare"].forEach(k=>{if(typeof s.daily[k]!=="number")s.daily[k]=0;});
  return s;
}
function track(s,key,n){ensure(s);s.daily[key]=(s.daily[key]||0)+(n||1);}
function touchStreak(s){
  ensure(s);var t=today();if(s.lastStreakDay===t)return s.streak;
  var y=new Date(Date.now()-864e5).toISOString().slice(0,10);
  s.streak=(s.lastStreakDay===y)?(s.streak||0)+1:1;s.lastStreakDay=t;return s.streak;
}
function dailyDefs(s){
  var t=today();
  return [
   {id:"daily",ico:"★",title:"Daily points",sub:"Claim +500 free points",now:s.lastDaily===t?1:0,goal:1,reward:500,auto:true},
   {id:"rip3",ico:"▣",title:"Rip 3 packs",sub:"Open any 3 packs today",now:s.daily.packs,goal:3,reward:150},
   {id:"claim2",ico:"◉",title:"Claim coins twice",sub:"Claim 2 pack reveals today",now:s.daily.claims,goal:2,reward:120},
   {id:"rare1",ico:"◆",title:"Pull Rare or better",sub:"Claim a Rare, Epic, or Legendary card",now:s.daily.rare,goal:1,reward:180},
   {id:"merge1",ico:"⬢",title:"Build a City",sub:"Merge 3 matching cards today",now:s.daily.merges,goal:1,reward:200}];
}
function seasonDefs(s,m){
  return [
   {id:"nations7",ico:"◎",title:"Find 7 nations",sub:"Collect cards from 7 registered nations",now:m.nationsFound,goal:7,reward:400},
   {id:"packs10",ico:"▣",title:"Rip 10 packs",sub:"Season 01 pack count",now:s.packsOpened||0,goal:10,reward:400},
   {id:"epic1",ico:"◆",title:"Hold an Epic nation",sub:"Own a card from a top 3 nation",now:m.epicFound?1:0,goal:1,reward:500},
   {id:"cities3",ico:"⬢",title:"Build 3 Cities",sub:"Merge nine matching cards in total",now:m.cities,goal:3,reward:600},
   {id:"coins5000",ico:"◉",title:"Claim 5,000 coins",sub:"Registered coin balances combined",now:m.coins,goal:5000,reward:600}];
}
function specialDefs(s,m){
  return [
   {id:"power500",ico:"⚡",title:"Empire power 500",sub:"Special reward chest",now:m.empire,goal:500,reward:300},
   {id:"nations14",ico:"◎",title:"Find 14 nations",sub:"Special reward chest",now:m.nationsFound,goal:14,reward:800},
   {id:"power1500",ico:"⚡",title:"Empire power 1,500",sub:"Special reward chest",now:m.empire,goal:1500,reward:700},
   {id:"power4000",ico:"♛",title:"Empire power 4,000",sub:"Special reward chest",now:m.empire,goal:4000,reward:1500},
   {id:"nations21",ico:"♛",title:"Complete all 21 nations",sub:"Grand reward chest",now:m.nationsFound,goal:21,reward:2000}];
}
function row(x,claimed,kind){
  var done=x.now>=x.goal,pct=Math.min(100,Math.round(x.now/x.goal*100));
  var side;
  if(claimed)side='<span class="q-claimed">✓ Claimed</span>';
  else if(x.auto)side='<span class="q-state">'+(done?"✓ Done":"+"+fmt(x.reward)+" pts")+"</span>";
  else if(done)side='<button class="q-claim" type="button" data-quest-claim="'+kind+":"+x.id+'">Claim +'+fmt(x.reward)+"</button>";
  else side='<span class="q-state">'+fmt(Math.min(x.now,x.goal))+" / "+fmt(x.goal)+"</span>";
  return '<div class="quest '+(claimed||done?"done":"")+'"><span class="q-ico" aria-hidden="true">'+x.ico+'</span><div class="q-main"><strong>'+x.title+'</strong><span>'+x.sub+'</span><div class="q-bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="'+x.title+' progress"><i style="width:'+pct+'%"></i></div></div><span class="q-side"><em>+'+fmt(x.reward)+' pts</em>'+side+"</span></div>";
}
function render(s,m,onClaim){
  ensure(s);
  var daily=dailyDefs(s),season=seasonDefs(s,m),special=specialDefs(s,m);
  var qEl=document.querySelector("#questList");
  if(qEl){
    var claimable=daily.filter(x=>!x.auto);
    var allClaimed=claimable.every(x=>s.questClaimed[x.id]);
    var chest=row({id:"chest",ico:"♛",title:"Daily chest",sub:"Claim every daily quest reward",now:claimable.filter(x=>s.questClaimed[x.id]).length,goal:claimable.length,reward:300},!!s.questClaimed.chest,"daily");
    qEl.innerHTML=daily.map(x=>row(x,!!s.questClaimed[x.id],"daily")).join("")+chest;
    qEl.dataset.allClaimed=allClaimed?"1":"";
  }
  var sEl=document.querySelector("#seasonList");
  if(sEl)sEl.innerHTML=season.map(x=>row(x,!!s.seasonClaimed[x.id],"season")).join("");
  var pEl=document.querySelector("#specialList");
  if(pEl)pEl.innerHTML=special.map(x=>row(x,!!s.specialClaimed[x.id],"special")).join("");
  var claimedSeason=season.filter(x=>s.seasonClaimed[x.id]).length;
  var tier=claimedSeason>=5?"Gold":claimedSeason>=3?"Silver":claimedSeason>=1?"Bronze":"Unranked";
  document.querySelectorAll("[data-season-tier]").forEach(el=>{el.textContent="Season 01 · "+tier+" · "+claimedSeason+" / 5 claimed";});
  document.querySelectorAll("[data-streak]").forEach(el=>{el.textContent="🔥 "+(s.streak||0)+" day streak";});
  document.querySelectorAll("[data-quest-claim]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      var parts=btn.dataset.questClaim.split(":"),kind=parts[0],id=parts[1];
      var defs=kind==="daily"?dailyDefs(s).concat([{id:"chest",title:"Daily chest",reward:300,now:dailyDefs(s).filter(x=>!x.auto&&s.questClaimed[x.id]).length,goal:4}]):kind==="season"?seasonDefs(s,m):specialDefs(s,m);
      var def=defs.find(x=>x.id===id);if(!def||def.now<def.goal)return;
      var bag=kind==="daily"?s.questClaimed:kind==="season"?s.seasonClaimed:s.specialClaimed;
      if(bag[id])return;bag[id]=true;s.points=(s.points||0)+def.reward;
      if(onClaim)onClaim(def,kind);
    });
  });
  return{claimedSeason:claimedSeason,tier:tier};
}
function resetLabel(){
  var now=new Date(),end=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+1);
  var mins=Math.max(0,Math.round((end-now.getTime())/60000));
  return "Resets in "+Math.floor(mins/60)+"h "+String(mins%60).padStart(2,"0")+"m UTC";
}
window.HookspaceQuests={ensure:ensure,track:track,touchStreak:touchStreak,render:render,resetLabel:resetLabel,today:today};
})();
