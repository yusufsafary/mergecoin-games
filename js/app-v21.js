/* v23: front page always opens at top. No auto-scroll on load/refresh:
   manual scroll restoration, in-page anchors scroll without leaving a
   hash in URL (a leftover #packs/#nations made reopen jump down). */
if("scrollRestoration" in history)history.scrollRestoration="manual";
const NATIONS=[
{name:"HOOKIT",nation:"Hookania",ticker:"HKT",fdv:"$7.39M",c1:"#7c3aed",c2:"#2b1245",motif:"hook",pattern:"rays",c3:"#b7f34a",logo:"img/coins-v2/hkt.webp"},
{name:"Siphons",nation:"Siphonia",ticker:"SIPHON",fdv:"$728.2K",c1:"#0ea5e9",c2:"#164e63",motif:"wave",pattern:"waves",c3:"#a5f3fc",logo:"img/coins-v2/siphon.webp"},
{name:"NEON",nation:"Neonara",ticker:"NEON",fdv:"$253.4K",c1:"#ec4899",c2:"#581c87",motif:"bolt",pattern:"grid",c3:"#f0abfc",logo:"img/coins-v2/neon.webp"},
{name:"inkat",nation:"Inkatia",ticker:"INKAT",fdv:"$133.6K",c1:"#f59e0b",c2:"#7c2d12",motif:"cat",pattern:"dots",c3:"#fde68a",logo:"img/coins-v2/inkat.webp"},
{name:"Dawnglass OG",nation:"Dawnglass",ticker:"DAWN",fdv:"$118.9K",c1:"#fb7185",c2:"#7f1d1d",motif:"sun",pattern:"rays",c3:"#fda4af",logo:"img/coins-v2/dawn.webp"},
{name:"Equinur OG",nation:"Equinuria",ticker:"EQUI",fdv:"$78.7K",c1:"#22c55e",c2:"#14532d",motif:"shoe",pattern:"peaks",c3:"#bbf7d0",logo:"img/coins-v2/equi.webp"},
{name:"Inkpawn",nation:"Pawnmark",ticker:"PAWN",fdv:"$58.0K",c1:"#64748b",c2:"#111827",motif:"pawn",pattern:"grid",c3:"#e2e8f0",logo:"img/coins-v2/pawn.webp"},
{name:"Arc OG",nation:"Arcland",ticker:"ARC",fdv:"$53.9K",c1:"#38bdf8",c2:"#1e3a8a",motif:"arc",pattern:"rings",c3:"#bae6fd",logo:"img/coins-v2/arc.webp"},
{name:"SPYCAT",nation:"Spycatia",ticker:"SPY",fdv:"$49.8K",c1:"#facc15",c2:"#713f12",motif:"eye",pattern:"stars",c3:"#fde68a",logo:"img/coins-v2/spy.webp"},
{name:"Lewt",nation:"Lewtland",ticker:"LEWT",fdv:"$49.0K",c1:"#a3e635",c2:"#365314",motif:"coin",pattern:"dots",c3:"#d9f99d",logo:"img/coins-v2/lewt.webp"},
{name:"BOINKVERSE",nation:"Boinkverse",ticker:"BV",fdv:"$48.5K",c1:"#fb923c",c2:"#7c2d12",motif:"spring",pattern:"stripes",c3:"#fed7aa",logo:"img/coins-v2/bv.webp"},
{name:"Vellum",nation:"Vellumia",ticker:"VELLUM",fdv:"$37.0K",c1:"#e7c873",c2:"#713f12",motif:"scroll",pattern:"stripes",c3:"#fef3c7",logo:"img/coins-v2/vellum.webp"},
{name:"INKmas",nation:"Inkmasia",ticker:"INKMAS",fdv:"$36.6K",c1:"#ef4444",c2:"#14532d",motif:"pine",pattern:"peaks",c3:"#fecaca",logo:"img/coins-v2/inkmas.webp"},
{name:"Inkstein",nation:"Inkstein",ticker:"INKSTEIN",fdv:"$34.9K",c1:"#94a3b8",c2:"#312e81",motif:"flask",pattern:"dots",c3:"#e2e8f0",logo:"img/coins-v2/inkstein.webp"},
{name:"INKAT",nation:"Katovia",ticker:"INKAT",fdv:"$34.8K",c1:"#f97316",c2:"#831843",motif:"paw",pattern:"dots",c3:"#ffedd5",logo:"img/coins-v2/inkat2.webp"},
{name:"Pepe on Ink",nation:"Pepeland",ticker:"IPEPE",fdv:"$34.8K",c1:"#4ade80",c2:"#166534",motif:"frog",pattern:"waves",c3:"#bbf7d0",logo:"img/coins-v2/ipepe.webp"},
{name:"INK SZN",nation:"Sznovia",ticker:"INKSZN",fdv:"$34.8K",c1:"#67e8f9",c2:"#155e75",motif:"snow",pattern:"stars",c3:"#cffafe",logo:"img/coins-v2/inkszn.webp"},
{name:"Nest",nation:"Nestoria",ticker:"NEST",fdv:"$33.9K",c1:"#d97706",c2:"#451a03",motif:"egg",pattern:"rings",c3:"#fde68a",logo:"img/coins-v2/nest.webp"},
{name:"Whorl",nation:"Whorlia",ticker:"WHORL",fdv:"$30.3K",c1:"#14b8a6",c2:"#042f2e",motif:"arc",pattern:"rings",c3:"#99f6e4",logo:"img/coins-v2/whorl.webp"},
{name:"apex",nation:"Apexia",ticker:"APX",fdv:"$23.2K",c1:"#c084fc",c2:"#3b0764",motif:"peak",pattern:"peaks",c3:"#e9d5ff",logo:"img/coins-v2/apx.webp"},
{name:"MergeCoin",nation:"Mergeland",ticker:"MERGE",fdv:"testnet",c1:"#7c3aed",c2:"#2b1245",motif:"coin",pattern:"dots",c3:"#b7f34a",logo:"img/logo-m-tile-a-512-v2.png"}];
const PACKS=[
{id:"gallery",name:"Gallery Pack",tag:"Starter",cost:100,cards:5,bonus:1,img:"img/pack-gallery-v37.webp",copy:"Five registered coin cards. $HKT, $NEON, $DAWN, $ARC, $SPY on pack."},
{id:"nation",name:"Nation Pack",tag:"Popular",cost:300,cards:5,bonus:2,img:"img/pack-nation-v37.webp",copy:"Five coin cards, double amounts. $SIPHON, $INKAT, $EQUI, $PAWN, $LEWT on pack."},
{id:"empire",name:"Empire Pack",tag:"High power",cost:800,cards:5,bonus:5,img:"img/pack-empire-v37.webp",copy:"Five coin cards, fivefold amounts. $BV, $VELLUM, $APX, $INKSTEIN, $NEST on pack."}];
const KEY="mergecoin-nations-v2";
const CHAIN_ID="0xba5ed";
const RPC_URLS=["https://rpc-gel-sepolia.inkonchain.com","https://rpc-qnd-sepolia.inkonchain.com","https://ink-sepolia.drpc.org"];
const EXPLORER="https://explorer-sepolia.inkonchain.com";
let state=loadState(),currentPack=null,currentCards=[],revealed=0,claimed=false,account=null;
const $=s=>document.querySelector(s);
function loadState(){try{return Object.assign({points:1000,tokens:0,cards:{},cities:{},contract:"",lastDaily:"",packsOpened:0,pendingMint:0,pendingPack:null,balances:{},history:[]},JSON.parse(localStorage.getItem(KEY)||localStorage.getItem("mergecoin-nations-v1")||"{}"));}catch(e){return{points:1000,tokens:0,cards:{},cities:{},contract:"",lastDaily:"",packsOpened:0,pendingMint:0,pendingPack:null,balances:{},history:[]};}}
function saveState(){localStorage.setItem(KEY,JSON.stringify(state));}
function logHistory(ico,title,sub){if(!state.history)state.history=[];state.history.unshift({ico,title,sub,at:Date.now()});state.history=state.history.slice(0,30);}
if(!state.balances)state.balances={};
if((state.tokens||0)>0&&!state.balances.MERGE){state.balances.MERGE=state.tokens;state.tokens=0;saveState();}
function coinBalance(i){return state.balances[NATIONS[i].ticker]||0;}
function totalCoins(){return Object.values(state.balances).reduce((a,b)=>a+b,0);}
function fmt(n){return Math.round(n).toLocaleString("en-US");}
function rarity(rank){return rank===1?"Legendary":rank<=3?"Epic":rank<=8?"Rare":"Common";}
function power(rank){return Math.max(12,102-rank*4);}

const MOTIFS={
hook:'<path d="M14 3v11a5 5 0 1 1-5-5"/><path d="M14 3l-3 3M14 3l3 3"/>',
wave:'<path d="M3 9c3-3 6-3 9 0s6 3 9 0"/><path d="M3 15c3-3 6-3 9 0s6 3 9 0"/>',
bolt:'<path d="M13 2L5 13h5l-1 9 8-11h-5l1-9z"/>',
cat:'<path d="M6 4l3 3a7 7 0 0 1 6 0l3-3v7a7 7 0 1 1-12 0V4z"/><circle cx="9.5" cy="13" r=".6" fill="currentColor"/><circle cx="14.5" cy="13" r=".6" fill="currentColor"/><path d="M11 16h2"/>',
sun:'<circle cx="12" cy="14" r="4"/><path d="M4 20h16M12 4v3M5 7l2 2M19 7l-2 2"/>',
shoe:'<path d="M7 4v7a5 5 0 0 0 10 0V4"/><path d="M7 4h3M14 4h3M7 11h3M14 11h3"/>',
pawn:'<circle cx="12" cy="7" r="3"/><path d="M8 21c0-4 1.5-6 4-6s4 2 4 6z"/><path d="M6 21h12"/>',
arc:'<path d="M4 19a8 8 0 0 1 16 0"/><path d="M7.5 19a4.5 4.5 0 0 1 9 0"/><path d="M3 19h18"/>',
coin:'<circle cx="12" cy="12" r="8"/><path d="M12 7v10M15 9.2c-.7-1-4.6-1.1-4.6.8 0 2.6 5.2 1.3 5.2 3.9 0 2-4 1.9-4.7.7"/>',
eye:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="3"/>',
spring:'<path d="M5 4h14l-14 4h14l-14 4h14l-14 4h14"/>',
scroll:'<path d="M7 4h11v13a3 3 0 0 1-3 3H7z"/><path d="M7 4a3 3 0 0 0 0 6h11M10 12h5M10 15h5"/>',
pine:'<path d="M12 3l5 7h-3l4 6H6l4-6H7l5-7z"/><path d="M12 16v5"/>',
flask:'<path d="M10 3h4M11 3v5l-5 9a2.4 2.4 0 0 0 2 4h8a2.4 2.4 0 0 0 2-4l-5-9V3"/><path d="M8.5 15h7"/>',
paw:'<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="7" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M12 12c3 0 5.5 2.4 5.5 5 0 1.7-1.3 3-3 3-1 0-1.5-.4-2.5-.4s-1.5.4-2.5.4c-1.7 0-3-1.3-3-3 0-2.6 2.5-5 5.5-5z"/>',
frog:'<circle cx="8" cy="8" r="2.6"/><circle cx="16" cy="8" r="2.6"/><circle cx="8" cy="8" r=".5" fill="currentColor"/><circle cx="16" cy="8" r=".5" fill="currentColor"/><path d="M5 13a7 6 0 0 0 14 0z"/><path d="M9 16c1.8 1.2 4.2 1.2 6 0"/>',
snow:'<path d="M12 3v18M5 7l14 10M19 7L5 17M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5"/>',
egg:'<path d="M4 15c2 3 5 4.5 8 4.5S18 18 20 15"/><path d="M5 15c2-1 4 1 7 0s5 1 7 0"/><ellipse cx="12" cy="10" rx="4" ry="5"/>',
peak:'<path d="M3 20L10 7l4 6 3-4 4 11z"/><path d="M10 7l-1.5 3L10 11l1.5-1.4"/>',
star:'<path d="M12 3l2.6 5.6L20.5 9.4l-4.3 4 1.2 6L12 16.4l-5.4 3 1.2-6-4.3-4 5.9-.8L12 3z"/>'};
function motifSvg(n,cls){return `<svg class="${cls||"motif"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MOTIFS[n.motif]||MOTIFS.star}</svg>`;}
function flagBar(n){return `<span class="flag-bar" aria-hidden="true"><i style="background:${n.c1}"></i><i style="background:${n.c3}"></i><i style="background:${n.c2}"></i></span>`;}
function cardAmount(rank,bonus){return Math.round((260-rank*9)*bonus);}
function toast(html){const w=$("#toastWrap");if(!w)return;w.innerHTML="";const t=document.createElement("div");t.className="toast";t.innerHTML=html;w.appendChild(t);setTimeout(()=>t.remove(),3400);}
function bumpPoints(){const p=$("#pointsBadge");p.classList.remove("bump");void p.offsetWidth;p.classList.add("bump");}
function weightedNation(bonus){const weights=NATIONS.map((n,i)=>Math.pow(22-(i+1),1.35)*(bonus>1&&i<8?1.35:1));let total=weights.reduce((a,b)=>a+b,0),roll=Math.random()*total;for(let i=0;i<weights.length;i++){roll-=weights[i];if(roll<=0)return i;}return 20;}
function totals(){const cards=Object.values(state.cards).reduce((a,b)=>a+b,0);const cities=Object.values(state.cities).reduce((a,b)=>a+b,0);let empire=0;Object.entries(state.cards).forEach(([i,c])=>empire+=power(Number(i)+1)*c);Object.entries(state.cities).forEach(([i,c])=>empire+=power(Number(i)+1)*4*c);return{cards,cities,empire};}
function level(){return Math.max(1,Math.floor(Math.sqrt(totals().empire/120))+1);}
function renderTicker(){const items=NATIONS.map((n,i)=>`<span><b>#${i+1}</b> ${n.nation} $${n.ticker} · ${n.fdv}</span>`).join("");$("#tickerTrack").innerHTML=items+items;}
function questMetrics(){const t=totals();let found=0,epic=false;NATIONS.forEach((n,i)=>{if((state.cards[i]||0)>0||(state.cities[i]||0)>0||coinBalance(i)>0){found++;if(i<3)epic=true;}});return{nationsFound:found,cities:t.cities,coins:totalCoins(),empire:t.empire,epicFound:epic};}
function renderQuests(){
  if(!window.HookspaceQuests)return;
  HookspaceQuests.render(state,questMetrics(),(def,kind)=>{
    logHistory("★",def.title+" reward claimed","+"+fmt(def.reward)+" pts · "+kind);
    saveState();renderCollection();bumpPoints();
    toast("<b>+"+fmt(def.reward)+" pts</b> · "+def.title);
  });
  const r=document.querySelector("[data-quest-reset]");if(r)r.textContent=HookspaceQuests.resetLabel();
}
function renderPacks(){
  $("#packGrid").innerHTML=PACKS.map(p=>`
    <article class="pack-card pack-${p.id}" id="pack-${p.id}">
      <div class="pack-head"><span class="pack-tag">${p.tag}</span></div>
      <div class="pack-photo"><img src="${p.img}" width="900" height="1350" alt="${p.name} Hookit coin pack with registered coin logos" loading="lazy"></div>
      <h3>${p.name}</h3><p>${p.copy}</p>
      <div class="pack-meta"><span>${p.cards} cards</span><span>${p.bonus}× tokens</span><span>${p.cost} pts</span></div>
      <div class="pack-odds"><span class="odds-legendary">Legendary</span><span class="odds-epic">Epic</span><span class="odds-rare">Rare</span><span class="odds-common">Common</span></div>
      <button type="button" data-pack="${p.id}" class="${state.points<p.cost?"need-points":""}">${state.points<p.cost?"Need "+fmt(p.cost-state.points)+" more pts":"Rip pack · "+p.cost+" pts"}</button>
    </article>`).join("");
  document.querySelectorAll("[data-pack]").forEach(btn=>btn.addEventListener("click",()=>{const p=PACKS.find(x=>x.id===btn.dataset.pack);if(state.points<p.cost){claimDaily();if(state.points<p.cost)toast("Come back tomorrow or merge a City for <b>+150 pts</b>.");return;}openPack(btn.dataset.pack,btn);}));
}
let nationFilter="all",nationQuery="";
function renderNations(){
  const list=NATIONS.map((n,i)=>({n,i})).filter(({n,i})=>(nationFilter==="all"||rarity(i+1)===nationFilter)&&(!nationQuery||(n.nation+" "+n.name+" "+n.ticker).toLowerCase().includes(nationQuery)));
  $("#nationGrid").innerHTML=list.length?list.map(({n,i})=>`
    <article class="nation-card pat-${n.pattern} ${i===0?"top1":""}" style="--c1:${n.c1};--c2:${n.c2};--c3:${n.c3}">
      <div class="nation-art"><img class="nation-logo" src="${n.logo}" alt="${n.name} coin logo" loading="lazy"><span class="nation-rank">#${i+1}</span>${flagBar(n)}</div>
      <div class="nation-body"><div class="nation-top"><div><h3>${n.nation}</h3><p>${n.name} · $${n.ticker}</p></div><span class="rarity-chip rarity-${rarity(i+1).toLowerCase()}">${rarity(i+1)}</span></div>
      <div class="power"><i style="width:${power(i+1)}%"></i></div>
      <div class="nation-meta"><span>FDV ${n.fdv}</span><span>Power ${power(i+1)}</span><span>${state.cards[i]||0} cards · ${fmt(coinBalance(i))} $${n.ticker}</span></div></div>
    </article>`).join(""):'<p class="empty">No nation matches. Clear search or pick another rarity.</p>';
}
function renderCollection(){
  const t=totals();
  $("#pointsBadge").textContent=fmt(state.points)+" pts";
  const lv=$("#levelBadge");if(lv)lv.textContent="LV "+level();
  $("#tokenBalance").textContent=fmt(totalCoins());
  $("#cardsOwned").textContent=fmt(t.cards);
  $("#citiesOwned").textContent=fmt(t.cities);
  $("#empirePower").textContent=fmt(t.empire);
  let owned=NATIONS.map((n,i)=>({n,i,count:state.cards[i]||0,cities:state.cities[i]||0})).filter(x=>x.count||x.cities||coinBalance(x.i)>0);
  const sortEl=$("#collectionSort");const sortMode=sortEl?sortEl.value:"power";
  owned.sort((a,b)=>sortMode==="count"?(b.count+b.cities*3)-(a.count+a.cities*3):sortMode==="rank"?a.i-b.i:(power(b.i+1)*(b.count+b.cities*4))-(power(a.i+1)*(a.count+a.cities*4)));
  $("#collectionEmpty").hidden=owned.length>0;
  $("#collectionGrid").innerHTML=owned.map(({n,i,count,cities})=>`
    <article class="collection-card pat-${n.pattern} ${cities?"has-city":""}" style="--c1:${n.c1};--c2:${n.c2};--c3:${n.c3}">
      <div class="crest-badge pat-${n.pattern}" style="--c3:${n.c3}"><img class="crest-logo" src="${n.logo}" alt="${n.name} coin logo" loading="lazy"></div>
      <div><h3>${n.nation}${cities?`<span class="city-badge">City ×${cities}</span>`:""}</h3>
      <p>$${n.ticker} · ${count} cards · ${cities} cities · <b>${fmt(coinBalance(i))} $${n.ticker}</b></p>
      <div class="merge-pips"><i class="${count>=1?"on":""}"></i><i class="${count>=2?"on":""}"></i><i class="${count>=3?"on":""}"></i><span>${Math.min(count,3)}/3 to City</span></div></div>
      <button class="merge-btn" type="button" data-merge="${i}" ${count<3?"disabled":""}>Merge ×3</button>
    </article>`).join("");
  document.querySelectorAll("[data-merge]").forEach(btn=>btn.addEventListener("click",()=>mergeCards(Number(btn.dataset.merge))));
  renderPacks();renderQuests();
}
function burst(el,rank){
  if(rank>8)return;
  const colors=rank===1?["#f5b301","#fff3c4","#b7f34a"]:rank<=3?["#c084fc","#f472b6","#fff"]:["#38bdf8","#b7f34a","#fff"];
  for(let k=0;k<16;k++){const s=document.createElement("span");s.className="sparkle";s.style.background=colors[k%3];s.style.left="50%";s.style.top="42%";const a=Math.random()*Math.PI*2,d=54+Math.random()*70;s.style.setProperty("--dx",Math.cos(a)*d+"px");s.style.setProperty("--dy",Math.sin(a)*d+"px");el.appendChild(s);setTimeout(()=>s.remove(),900);}
}
function openPack(id,btn){
  const pack=PACKS.find(p=>p.id===id);
  if(!pack||state.points<pack.cost){toast("Not enough points. Claim <b>+500 daily</b>.");return;}
  const card=$("#pack-"+id);
  if(card){card.classList.add("pack-shake");}
  setTimeout(()=>{
    state.points-=pack.cost;state.packsOpened=(state.packsOpened||0)+1;if(window.HookspaceQuests)HookspaceQuests.track(state,"packs");
    currentPack=pack;claimed=false;revealed=0;
    currentCards=Array.from({length:pack.cards},()=>{const i=weightedNation(pack.bonus);return{i,amount:cardAmount(i+1,pack.bonus)};});
    state.pendingPack={packId:pack.id,cards:currentCards,revealed:0,claimed:false};logHistory("▣",pack.name+" ripped","-"+pack.cost+" pts · 5 coin cards");
    saveState();renderCollection();bumpPoints();
    showReveal(pack);
  },420);
}
function showReveal(pack,opts={}){
    const section=$("#revealSection");section.hidden=false;
    $("#revealTitle").textContent=pack.name+" reveal";
    $("#revealMeta").textContent="Tap each card. Rare pulls burst.";
    $("#txNote").textContent="";
    $("#claimBtn").textContent="Claim coins";
    $("#revealGrid").innerHTML=currentCards.map((card,pos)=>{
      const n=NATIONS[card.i],rank=card.i+1;
      return `<button class="flip rarity-${rarity(rank).toLowerCase()}" type="button" data-pos="${pos}" aria-label="Reveal card ${pos+1}">
        <span class="flip-inner">
          <span class="card-face card-back"><img src="img/card-back-hookit-v37.webp" alt=""><span class="tap-reveal">Tap to reveal</span></span>
          <span class="card-face card-front pat-${n.pattern}" style="--c1:${n.c1};--c2:${n.c2};--c3:${n.c3}">
            <span class="card-foil"></span>
            <span class="card-top"><span class="rank">#${rank}</span><span class="rarity">${rarity(rank)}</span></span>
            <span class="emblem coin-emblem"><img class="coin-logo" src="${n.logo}" alt="${n.name} coin logo" loading="lazy">${flagBar(n)}</span>
            <h3>${n.nation}</h3><span class="ticker">${n.name} · $${n.ticker}</span>
            <span class="card-stats"><span>Power <b>${power(rank)}</b></span><span>FDV <b>${n.fdv}</b></span></span>
            <span class="power-line"><i style="width:${power(rank)}%"></i></span>
            <span class="amount">+${fmt(card.amount)} $${n.ticker}</span>
          </span>
        </span></button>`;}).join("");
    document.querySelectorAll(".flip").forEach(el=>el.addEventListener("click",()=>{
      if(el.classList.contains("revealed"))return;
      el.classList.add("revealed");revealed++;
      if(state.pendingPack){state.pendingPack.revealed=revealed;saveState();}
      const c=currentCards[Number(el.dataset.pos)];burst(el,c.i+1);
      if(c.i+1<=3)toast(`<b>${rarity(c.i+1)} pull!</b> ${NATIONS[c.i].nation}`);
      updateClaim();
    }));
    updateClaim();
    if(opts.scroll!==false)section.scrollIntoView({behavior:"smooth",block:"start"});
}
function updateClaim(){
  const total=currentCards.reduce((a,c)=>a+c.amount,0);
  $("#claimTotal").textContent=currentCards.map(c=>fmt(c.amount)+" $"+NATIONS[c.i].ticker).join(" · ")||"0 coins";
  $("#claimHint").textContent=claimed?"Coins in your balances. Cards in collection.":revealed<currentCards.length?`Reveal ${currentCards.length-revealed} more card${currentCards.length-revealed===1?"":"s"}.`:"Claim every coin on these cards.";
  $("#claimBtn").disabled=claimed||revealed<currentCards.length;
}
function packHash(){let h=2166136261;const s=currentCards.map(c=>NATIONS[c.i].ticker+":"+c.amount).join("|")+"|"+Date.now();for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,"0").repeat(8);}
function word(v){return BigInt(v).toString(16).padStart(64,"0");}
async function rpc(method,params=[]){let last;for(const url of RPC_URLS){try{const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message||"RPC error");return j.result;}catch(e){last=e;}}throw last||new Error("RPC unavailable");}
async function refreshChain(){try{const block=await rpc("eth_blockNumber");$("#chainStatus").textContent="Ink Sepolia live";$("#blockStatus").textContent="Block "+fmt(parseInt(block,16));}catch(e){$("#chainStatus").textContent="Ink Sepolia status unavailable";}}
async function refreshWallet(){
  $("#walletStatus").textContent=account?account.slice(0,6)+"…"+account.slice(-4):"No wallet";
  const cs=$("#contractStatus");if(cs)cs.textContent=fmt(totalCoins())+" coins";
  if(account){
    try{const bal=await rpc("eth_getBalance",[account,"latest"]);$("#ethBalance").textContent=(Number(BigInt(bal))/1e18).toFixed(5)+" ETH";}catch(e){$("#ethBalance").textContent="0";}
  }else $("#ethBalance").textContent="0";
}
function provider(){return window.mergeCoinWallet||window.ethereum||null;}
async function waitReceipt(tx){for(let i=0;i<90;i++){const r=await provider().request({method:"eth_getTransactionReceipt",params:[tx]});if(r){if(r.status!=="0x1")throw new Error("Transaction reverted");return r;}await new Promise(r=>setTimeout(r,1000));}throw new Error("Receipt timeout");}
function claimTokens(){
  if(claimed||revealed<currentCards.length)return;
  const note=$("#txNote"),btn=$("#claimBtn");
  const got={};
  currentCards.forEach(c=>{state.cards[c.i]=(state.cards[c.i]||0)+1;const t=NATIONS[c.i].ticker;state.balances[t]=(state.balances[t]||0)+c.amount;got[t]=(got[t]||0)+c.amount;});
  const total=currentCards.reduce((a,c)=>a+c.amount,0);
  state.points+=Math.round(total/10);claimed=true;if(window.HookspaceQuests){HookspaceQuests.track(state,"claims");if(currentCards.some(c=>c.i+1<=8))HookspaceQuests.track(state,"rare");}logHistory("◉","Coins claimed",Object.entries(got).map(([t,a])=>"+"+fmt(a)+" $"+t).join(" · "));
  state.pendingPack=null;
  saveState();renderCollection();renderNations();updateClaim();bumpPoints();
  btn.textContent="Claimed ✓";
  const list=Object.entries(got).map(([t,a])=>`<b>+${fmt(a)} $${t}</b>`).join(" · ");
  note.innerHTML=`Coins claimed to your balances: ${list}. Testnet mirror of registered Hookit coins.`;
  toast(`<b>Coins claimed</b> · ${currentCards.length} cards added`);
}
async function mergeCards(i){
  if((state.cards[i]||0)<3)return;
  state.cards[i]-=3;state.cities[i]=(state.cities[i]||0)+1;state.points+=150;if(window.HookspaceQuests)HookspaceQuests.track(state,"merges");
  const t=NATIONS[i].ticker;state.balances[t]=(state.balances[t]||0)+150;logHistory("⌂","City built in "+NATIONS[i].nation,"+150 pts · +150 $"+t);
  saveState();renderCollection();renderNations();bumpPoints();
  toast(`<b>City built!</b> ${NATIONS[i].nation} +150 pts · +150 $${t}`);
}
async function registerGtd(wallet){
  const key="hookspace-gtd-"+String(wallet).toLowerCase();
  if(localStorage.getItem(key)||!window.HookspaceRegister)return;
  try{
    const out=await window.HookspaceRegister.register("testnet",wallet);
    localStorage.setItem(key,out.gtdEligible?"gtd":"recorded");
    toast(out.gtdEligible?"<b>GTD recorded</b> · testnet wallet verified":"<b>Wallet recorded</b> · faucet + 1 testnet tx unlocks GTD");
  }catch(e){toast("Sign message to record <b>GTD</b> eligibility.");}
}
async function connectWallet(){
  const btn=$("#connectBtn");
  if(!provider()){btn.textContent="No wallet";toast("Install <b>Hookspace Wallet</b> below or open in a wallet browser.");document.querySelector("#wallet").scrollIntoView({behavior:"smooth"});return;}
  try{
    const accounts=await provider().request({method:"eth_requestAccounts"});account=accounts[0];
    try{await provider().request({method:"wallet_switchEthereumChain",params:[{chainId:CHAIN_ID}]});}
    catch(e){if(e.code===4902){await provider().request({method:"wallet_addEthereumChain",params:[{chainId:CHAIN_ID,chainName:"Ink Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:["https://rpc-gel-sepolia.inkonchain.com"],blockExplorerUrls:["https://explorer-sepolia.inkonchain.com"]}]});}else throw e;}
    btn.textContent=account.slice(0,6)+"…"+account.slice(-4);btn.classList.add("is-connected");btn.setAttribute("aria-label","Wallet connected "+account);await refreshWallet();updateClaim();
    toast("<b>Wallet connected</b> · Ink Sepolia");
    registerGtd(account);
  }catch(e){btn.textContent="Connect";}
}
function renderDaily(){
  const today=new Date().toISOString().slice(0,10),b=$("#dailyBtn");
  if(!b)return;
  const done=state.lastDaily===today;
  b.disabled=done;b.textContent=done?"Daily claimed ✓ · tomorrow":"+500 daily points";
}
function claimDaily(){
  const today=new Date().toISOString().slice(0,10),note=$("#walletNote");
  if(state.lastDaily===today){note.textContent="Daily points already claimed. Come back tomorrow.";toast("Daily already claimed. <b>Tomorrow</b> again.");return;}
  state.lastDaily=today;state.points+=500;if(window.HookspaceQuests)HookspaceQuests.touchStreak(state);logHistory("★","Daily points claimed","+500 points");saveState();renderCollection();bumpPoints();
  note.textContent="+500 daily points added.";toast("<b>+500 points</b> claimed");renderDaily();
}
$("#claimBtn").addEventListener("click",claimTokens);
document.querySelectorAll("[data-filter]").forEach(ch=>ch.addEventListener("click",()=>{
  document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));ch.classList.add("active");
  nationFilter=ch.dataset.filter;renderNations();
}));
const nationSearchEl=$("#nationSearch");if(nationSearchEl)nationSearchEl.addEventListener("input",e=>{nationQuery=e.target.value.trim().toLowerCase();renderNations();});
const sortEl2=$("#collectionSort");if(sortEl2)sortEl2.addEventListener("change",renderCollection);
$("#connectBtn").addEventListener("click",connectWallet);
$("#revealAllBtn").addEventListener("click",()=>{document.querySelectorAll(".flip:not(.revealed)").forEach((el,i)=>setTimeout(()=>el.click(),i*170));});
$("#dailyBtn").addEventListener("click",claimDaily);
document.querySelectorAll(".bottom-nav a").forEach(a=>a.addEventListener("click",()=>{
  document.querySelectorAll(".bottom-nav a").forEach(x=>x.classList.remove("active"));a.classList.add("active");
}));
if("IntersectionObserver" in window){
  const spy=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){
    document.querySelectorAll(".bottom-nav a").forEach(x=>x.classList.toggle("active",x.getAttribute("href")==="#"+en.target.id&&!x.dataset.nav));
  }});},{rootMargin:"-40% 0px -55% 0px"});
  ["packs","collection","nations"].forEach(id=>{const el=document.getElementById(id);if(el)spy.observe(el);});
}
if(window.HookspaceQuests)HookspaceQuests.ensure(state);
renderTicker();renderNations();renderCollection();renderDaily();
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
  const id=a.getAttribute("href").slice(1),el=id&&document.getElementById(id);
  if(!el)return;e.preventDefault();
  el.scrollIntoView({behavior:"smooth",block:"start"});
  history.replaceState(null,"",location.pathname+location.search);
}));
/* deep link with hash: honor once, then clean URL so refresh stays put */
if(location.hash){const el=document.getElementById(location.hash.slice(1));
  if(el)requestAnimationFrame(()=>el.scrollIntoView({block:"start"}));
  history.replaceState(null,"",location.pathname+location.search);}
else window.scrollTo(0,0);

if(state.pendingPack&&!state.pendingPack.claimed&&state.pendingPack.cards&&state.pendingPack.cards.length){
  currentPack=PACKS.find(p=>p.id===state.pendingPack.packId)||PACKS[0];
  currentCards=state.pendingPack.cards;claimed=false;revealed=0;
  showReveal(currentPack,{scroll:false});
  const saved=state.pendingPack.revealed||0;
  document.querySelectorAll(".flip").forEach((el,i)=>{if(i<saved){el.classList.add("revealed");revealed++;}});
  updateClaim();
}
function initProvider(){
  const p=provider();if(!p){refreshWallet();return;}
  p.request({method:"eth_accounts"}).then(async accounts=>{
    if(accounts&&accounts[0]){account=accounts[0];var cb=$("#connectBtn");cb.textContent=account.slice(0,6)+"…"+account.slice(-4);cb.classList.add("is-connected");cb.setAttribute("aria-label","Wallet connected "+account);}
    await refreshWallet();
  }).catch(()=>refreshWallet());
  p.on&&p.on("accountsChanged",accounts=>{
    account=accounts&&accounts[0]?accounts[0]:null;
    var cb=$("#connectBtn");cb.textContent=account?account.slice(0,6)+"…"+account.slice(-4):"Connect";cb.classList.toggle("is-connected",!!account);cb.setAttribute("aria-label",account?"Wallet connected "+account:"Connect wallet");
    refreshWallet();updateClaim();
  });
}
initProvider();
window.addEventListener("mergeCoinWallet#initialized",()=>{if(!account)initProvider();});
refreshChain();setInterval(refreshChain,15000);

/* v31 smooth: header condenses on scroll + scroll reveal */
(function(){
  var bar=document.querySelector(".topbar");
  var onScroll=function(){if(bar)bar.classList.toggle("scrolled",window.scrollY>10);};
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
  var els=document.querySelectorAll(".section,.quest-bar,.ticker,.dash-panel,.dash-hero,.dash-stats,.wl-panel,.wl-nfts,main.legal");
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});},
    {threshold:.08,rootMargin:"0px 0px -4% 0px"});
  els.forEach(function(el){
    if(el.getBoundingClientRect().top<innerHeight*.92){el.classList.add("rv","in");}
    else{el.classList.add("rv");io.observe(el);}
  });
})();
