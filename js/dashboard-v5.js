/* v23: front page always opens at top. No auto-scroll on load/refresh:
   manual scroll restoration, in-page anchors scroll without leaving a
   hash in URL (a leftover #packs/#nations made reopen jump down). */
if("scrollRestoration" in history)history.scrollRestoration="manual";
if(!location.hash)window.scrollTo(0,0);
const NATIONS=[{"name": "HOOKIT", "nation": "Hookania", "ticker": "HKT", "fdv": "$7.39M", "logo": "img/coins/hkt.webp"}, {"name": "Siphons", "nation": "Siphonia", "ticker": "SIPHON", "fdv": "$728.2K", "logo": "img/coins/siphon.webp"}, {"name": "NEON", "nation": "Neonara", "ticker": "NEON", "fdv": "$253.4K", "logo": "img/coins/neon.webp"}, {"name": "inkat", "nation": "Inkatia", "ticker": "INKAT", "fdv": "$133.6K", "logo": "img/coins/inkat.webp"}, {"name": "Dawnglass OG", "nation": "Dawnglass", "ticker": "DAWN", "fdv": "$118.9K", "logo": "img/coins/dawn.webp"}, {"name": "Equinur OG", "nation": "Equinuria", "ticker": "EQUI", "fdv": "$78.7K", "logo": "img/coins/equi.webp"}, {"name": "Inkpawn", "nation": "Pawnmark", "ticker": "PAWN", "fdv": "$58.0K", "logo": "img/coins/pawn.webp"}, {"name": "Arc OG", "nation": "Arcland", "ticker": "ARC", "fdv": "$53.9K", "logo": "img/coins/arc.webp"}, {"name": "SPYCAT", "nation": "Spycatia", "ticker": "SPY", "fdv": "$49.8K", "logo": "img/coins/spy.webp"}, {"name": "Lewt", "nation": "Lewtland", "ticker": "LEWT", "fdv": "$49.0K", "logo": "img/coins/lewt.webp"}, {"name": "BOINKVERSE", "nation": "Boinkverse", "ticker": "BV", "fdv": "$48.5K", "logo": "img/coins/bv.webp"}, {"name": "Vellum", "nation": "Vellumia", "ticker": "VELLUM", "fdv": "$37.0K", "logo": "img/coins/vellum.webp"}, {"name": "INKmas", "nation": "Inkmasia", "ticker": "INKMAS", "fdv": "$36.6K", "logo": "img/coins/inkmas.webp"}, {"name": "Inkstein", "nation": "Inkstein", "ticker": "INKSTEIN", "fdv": "$34.9K", "logo": "img/coins/inkstein.webp"}, {"name": "INKAT", "nation": "Katovia", "ticker": "INKAT", "fdv": "$34.8K", "logo": "img/coins/inkat2.webp"}, {"name": "Pepe on Ink", "nation": "Pepeland", "ticker": "IPEPE", "fdv": "$34.8K", "logo": "img/coins/ipepe.webp"}, {"name": "INK SZN", "nation": "Sznovia", "ticker": "INKSZN", "fdv": "$34.8K", "logo": "img/coins/inkszn.webp"}, {"name": "Nest", "nation": "Nestoria", "ticker": "NEST", "fdv": "$33.9K", "logo": "img/coins/nest.webp"}, {"name": "Whorl", "nation": "Whorlia", "ticker": "WHORL", "fdv": "$30.3K", "logo": "img/coins/whorl.webp"}, {"name": "apex", "nation": "Apexia", "ticker": "APX", "fdv": "$23.2K", "logo": "img/coins/apx.webp"}, {"name": "MergeCoin", "nation": "Mergeland", "ticker": "MERGE", "fdv": "testnet", "logo": "img/logo-m-tile-a-512-v2.png"}];
const KEY="mergecoin-nations-v2",CHAIN_ID="0xba5ed";
const RPC_URLS=["https://rpc-gel-sepolia.inkonchain.com","https://rpc-qnd-sepolia.inkonchain.com","https://ink-sepolia.drpc.org"];
let account=null;
const $=s=>document.querySelector(s);
function loadState(){try{return Object.assign({points:1000,tokens:0,cards:{},cities:{},lastDaily:"",packsOpened:0,balances:{},history:[]},JSON.parse(localStorage.getItem(KEY)||localStorage.getItem("mergecoin-nations-v1")||"{}"));}catch(e){return{points:1000,tokens:0,cards:{},cities:{},lastDaily:"",packsOpened:0,balances:{},history:[]};}}
let state=loadState();
if(!state.balances)state.balances={};
if(!state.history)state.history=[];
function saveState(){localStorage.setItem(KEY,JSON.stringify(state));}
function fmt(n){return Math.round(n||0).toLocaleString("en-US");}
function power(rank){return Math.max(12,102-rank*4);}
function totals(){const cards=Object.values(state.cards||{}).reduce((a,b)=>a+b,0);const cities=Object.values(state.cities||{}).reduce((a,b)=>a+b,0);let empire=0;Object.entries(state.cards||{}).forEach(([i,c])=>empire+=power(Number(i)+1)*c);Object.entries(state.cities||{}).forEach(([i,c])=>empire+=power(Number(i)+1)*4*c);return{cards,cities,empire};}
function levelOf(empire){return Math.max(1,Math.floor(Math.sqrt(empire/120))+1);}
function toast(html){const w=$("#toastWrap");if(!w)return;w.innerHTML="";const t=document.createElement("div");t.className="toast";t.innerHTML=html;w.appendChild(t);setTimeout(()=>t.remove(),3400);}
function logHistory(ico,title,sub){state.history.unshift({ico,title,sub,at:Date.now()});state.history=state.history.slice(0,30);saveState();}

function histIcon(title){const t=(title||"").toLowerCase();
  if(t.includes("city")||t.includes("merge"))return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/></svg>';
  if(t.includes("pack")||t.includes("rip"))return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l-1.2 18H7.2L6 3z"/><path d="M6 8h12"/></svg>';
  if(t.includes("coin")||t.includes("claim"))return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>';}
function render(){
  const t=totals(),lv=levelOf(t.empire);
  const coins=Object.values(state.balances).reduce((a,b)=>a+b,0);
  const found=NATIONS.filter((n,i)=>(state.cards[i]||0)>0||(state.cities[i]||0)>0||(state.balances[n.ticker]||0)>0).length;
  $("#levelBadge").textContent="LV "+lv;
  $("#pointsBadge").textContent=fmt(state.points)+" pts";
  $("#levelLabel").textContent="Level "+lv+" · "+fmt(t.empire)+" power";
  const nextAt=120*lv*lv,prevAt=120*(lv-1)*(lv-1);
  $("#levelNext").textContent="Next level · "+fmt(nextAt)+" power";
  $("#levelBar").style.width=Math.min(100,Math.max(0,Math.round((t.empire-prevAt)/(nextAt-prevAt)*100)))+"%";
  $("#playerTitle").textContent=lv>=5?"Empire builder":lv>=3?"City founder":t.cards>0?"Nation collector":"Nation builder";
  $("#statPoints").textContent=fmt(state.points);
  $("#statCoins").textContent=fmt(coins);
  $("#statCards").textContent=fmt(t.cards);
  $("#statCities").textContent=fmt(t.cities);
  $("#statPower").textContent=fmt(t.empire);
  $("#statPacks").textContent=fmt(state.packsOpened||0);
  $("#statNations").textContent=found+" / 21";
  $("#avatarLevel").textContent="LV "+lv;
  $("#heroPower").textContent=fmt(t.empire);
  $("#heroNations").textContent=found+" / 21 nations";
  $("#coinTotal").textContent=fmt(coins)+" coins";
  $("#foundPill").textContent=found+" / 21 found";
  $("#historyCount").textContent=(state.history||[]).length+" entries";
  const rows=NATIONS.map((n,i)=>({n,i,bal:state.balances[n.ticker]||0,cards:state.cards[i]||0,cities:state.cities[i]||0})).filter(x=>x.bal>0||x.cards>0||x.cities>0).sort((a,b)=>b.bal-a.bal);
  $("#coinEmpty").hidden=rows.length>0;
  const maxBal=Math.max(1,...rows.map(x=>x.bal));
  $("#coinBalances").innerHTML=rows.map(({n,i,bal,cards,cities},rank)=>`<div class="coin-row${rank===0?" top":""}"><span class="coin-medal"><img src="${n.logo}" alt="${n.name} coin logo" loading="lazy">${rank<3?`<i>${rank+1}</i>`:""}</span><div class="coin-main"><strong>${n.nation}</strong><small>#${i+1} ${n.name} · ${cards} cards${cities?" · "+cities+" cities":""}</small><span class="coin-share"><i style="width:${Math.max(4,Math.round(bal/maxBal*100))}%"></i></span></div><div class="bal">${fmt(bal)}<small>$${n.ticker} · ${coins?Math.round(bal/coins*100):0}%</small></div></div>`).join("");
  const pct=Math.round(found/21*100);
  $("#progressRing").style.setProperty("--p",pct);
  $("#progressText").textContent=pct+"%";
  $("#nationProgress").innerHTML=NATIONS.map((n,i)=>{const count=state.cards[i]||0;const owned=count>0||(state.balances[n.ticker]||0)>0;return `<figure class="${owned?"owned":"locked"}" title="${n.nation} · ${n.name}"><span class="nation-slot"><img src="${n.logo}" alt="${n.name} coin logo" loading="lazy">${count?`<i>×${count}</i>`:""}</span><figcaption>$${n.ticker}</figcaption></figure>`;}).join("");
  const today=new Date().toISOString().slice(0,10);
  const q=[
    {ico:"★",title:"Daily points",sub:"Claim +500 free points",reward:"+500 pts",now:state.lastDaily===today?1:0,goal:1,label:state.lastDaily===today?"Done":"Claim above"},
    {ico:"▣",title:"Rip packs",sub:"Open 3 packs",reward:"5 cards each",now:Math.min(state.packsOpened||0,3),goal:3,label:(state.packsOpened||0)+" / 3"},
    {ico:"⌂",title:"Build a City",sub:"Merge 3 matching cards",reward:"+150 coin bonus",now:Math.min(t.cities,1),goal:1,label:t.cities+" cities"}];
  $("#questList").innerHTML=q.map(x=>`<div class="quest ${x.now>=x.goal?"done":""}"><span class="q-ico">${x.ico}</span><div><strong>${x.title}</strong><span>${x.sub}</span><div class="q-bar"><i style="width:${Math.round(x.now/x.goal*100)}%"></i></div></div><span class="q-side"><em>${x.reward}</em><span class="q-state">${x.now>=x.goal?"✓ Done":x.label}</span></span></div>`).join("");
  const daily=$("#dailyBtn"),done=state.lastDaily===today;
  daily.disabled=done;daily.textContent=done?"Daily claimed ✓":"+500 daily points";
  const hist=state.history||[];
  $("#historyEmpty").hidden=hist.length>0;
  const rel=at=>{const d=new Date(at),now=new Date();const day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate());const diff=Math.round((day(now)-day(d))/864e5);const time=d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});return diff===0?"Today "+time:diff===1?"Yesterday "+time:d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})+" "+time;};
  $("#historyList").innerHTML=hist.slice(0,12).map(h=>`<div class="history-row"><span class="history-ico">${histIcon(h.title)}</span><div><strong>${h.title}</strong><small>${h.sub||""}</small></div><time>${rel(h.at)}</time></div>`).join("");
}
function provider(){return window.mergeCoinWallet||window.ethereum||null;}
async function rpc(method,params=[]){let last;for(const url of RPC_URLS){try{const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message||"RPC error");return j.result;}catch(e){last=e;}}throw last||new Error("RPC unavailable");}
async function refreshWallet(){
  const btn=$("#connectBtn");
  if(account){btn.textContent=account.slice(0,6)+"…"+account.slice(-4);btn.classList.add("is-connected");btn.setAttribute("aria-label","Wallet connected "+account);$("#playerWallet").textContent=account+" · Ink Sepolia testnet";$("#playerWallet").title=account;
    try{const bal=await rpc("eth_getBalance",[account,"latest"]);$("#statEth").textContent=(Number(BigInt(bal))/1e18).toFixed(5);}catch(e){$("#statEth").textContent="—";}
  }else{btn.textContent="Connect";btn.classList.remove("is-connected");btn.setAttribute("aria-label","Connect wallet");$("#playerWallet").textContent="No wallet connected · progress saved on this device";$("#statEth").textContent="—";}
}
async function connectWallet(){
  if(!provider()){toast("Install <b>Hookspace Wallet</b> from home page or open in a wallet browser.");return;}
  try{const accounts=await provider().request({method:"eth_requestAccounts"});account=accounts[0];
    try{await provider().request({method:"wallet_switchEthereumChain",params:[{chainId:CHAIN_ID}]});}
    catch(e){if(e.code===4902){await provider().request({method:"wallet_addEthereumChain",params:[{chainId:CHAIN_ID,chainName:"Ink Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:["https://rpc-gel-sepolia.inkonchain.com"],blockExplorerUrls:["https://explorer-sepolia.inkonchain.com"]}]});}else throw e;}
    await refreshWallet();toast("<b>Wallet connected</b> · Ink Sepolia");
  }catch(e){}
}
$("#connectBtn").addEventListener("click",connectWallet);
$("#dailyBtn").addEventListener("click",()=>{
  const today=new Date().toISOString().slice(0,10);
  if(state.lastDaily===today){toast("Daily already claimed. <b>Tomorrow</b> again.");return;}
  state.lastDaily=today;state.points+=500;logHistory("★","Daily points claimed","+500 points");render();toast("<b>+500 points</b> claimed");
});
render();refreshWallet();
const p=provider();
if(p&&p.request){p.request({method:"eth_accounts"}).then(accounts=>{if(accounts&&accounts[0]){account=accounts[0];refreshWallet();}}).catch(()=>{});}
window.addEventListener("storage",e=>{if(e.key===KEY){state=loadState();render();}});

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
