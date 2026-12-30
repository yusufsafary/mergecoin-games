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
function render(){
  const t=totals(),lv=levelOf(t.empire);
  const coins=Object.values(state.balances).reduce((a,b)=>a+b,0);
  const found=NATIONS.filter((n,i)=>(state.cards[i]||0)>0||(state.cities[i]||0)>0||(state.balances[n.ticker]||0)>0).length;
  $("#levelBadge").textContent="LV "+lv;
  $("#pointsBadge").textContent=fmt(state.points)+" pts";
  $("#levelLabel").textContent="Level "+lv+" · "+fmt(t.empire)+" empire power";
  const nextAt=120*lv*lv,prevAt=120*(lv-1)*(lv-1);
  $("#levelNext").textContent="Next level at "+fmt(nextAt)+" empire power";
  $("#levelBar").style.width=Math.min(100,Math.max(0,Math.round((t.empire-prevAt)/(nextAt-prevAt)*100)))+"%";
  $("#playerTitle").textContent=lv>=5?"Empire builder":lv>=3?"City founder":t.cards>0?"Nation collector":"Nation builder";
  $("#statPoints").textContent=fmt(state.points);
  $("#statCoins").textContent=fmt(coins);
  $("#statCards").textContent=fmt(t.cards);
  $("#statCities").textContent=fmt(t.cities);
  $("#statPower").textContent=fmt(t.empire);
  $("#statPacks").textContent=fmt(state.packsOpened||0);
  $("#statNations").textContent=found+" / 21";
  const rows=NATIONS.map((n,i)=>({n,i,bal:state.balances[n.ticker]||0,cards:state.cards[i]||0,cities:state.cities[i]||0})).filter(x=>x.bal>0||x.cards>0||x.cities>0).sort((a,b)=>b.bal-a.bal);
  $("#coinEmpty").hidden=rows.length>0;
  $("#coinBalances").innerHTML=rows.map(({n,i,bal,cards,cities})=>`<div class="coin-row"><img src="${n.logo}" alt="${n.name} coin logo" loading="lazy"><div><strong>${n.nation}</strong><small>#${i+1} ${n.name} · ${cards} cards${cities?" · "+cities+" cities":""}</small></div><div class="bal">${fmt(bal)}<small>$${n.ticker}</small></div></div>`).join("");
  const pct=Math.round(found/21*100);
  $("#progressRing").style.setProperty("--p",pct);
  $("#progressText").textContent=pct+"%";
  $("#nationProgress").innerHTML=NATIONS.map((n,i)=>{const owned=(state.cards[i]||0)>0||(state.cities[i]||0)>0||(state.balances[n.ticker]||0)>0;return `<figure class="${owned?"owned":""}"><img src="${n.logo}" alt="${n.name} coin logo" loading="lazy"><figcaption>$${n.ticker}</figcaption></figure>`;}).join("");
  const today=new Date().toISOString().slice(0,10);
  const q=[
    {ico:"★",title:"Daily points",sub:"Claim +500 free points",now:state.lastDaily===today?1:0,goal:1,label:state.lastDaily===today?"Done":"Claim above"},
    {ico:"▣",title:"Rip packs",sub:"Open 3 packs",now:Math.min(state.packsOpened||0,3),goal:3,label:(state.packsOpened||0)+" / 3"},
    {ico:"⌂",title:"Build a City",sub:"Merge 3 matching cards",now:Math.min(t.cities,1),goal:1,label:t.cities+" cities"}];
  $("#questList").innerHTML=q.map(x=>`<div class="quest ${x.now>=x.goal?"done":""}"><span class="q-ico">${x.ico}</span><div><strong>${x.title}</strong><span>${x.sub}</span><div class="q-bar"><i style="width:${Math.round(x.now/x.goal*100)}%"></i></div></div><span class="q-state">${x.now>=x.goal?"✓ Done":x.label}</span></div>`).join("");
  const daily=$("#dailyBtn"),done=state.lastDaily===today;
  daily.disabled=done;daily.textContent=done?"Daily claimed ✓ · tomorrow":"+500 daily points";
  const hist=state.history||[];
  $("#historyEmpty").hidden=hist.length>0;
  $("#historyList").innerHTML=hist.slice(0,12).map(h=>`<div class="history-row"><span class="history-ico">${h.ico||"★"}</span><div><strong>${h.title}</strong><small>${h.sub||""}</small></div><time>${new Date(h.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</time></div>`).join("");
}
function provider(){return window.mergeCoinWallet||window.ethereum||null;}
async function rpc(method,params=[]){let last;for(const url of RPC_URLS){try{const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message||"RPC error");return j.result;}catch(e){last=e;}}throw last||new Error("RPC unavailable");}
async function refreshWallet(){
  const btn=$("#connectBtn");
  if(account){btn.textContent=account.slice(0,6)+"…"+account.slice(-4);$("#playerWallet").textContent=account+" · Ink Sepolia testnet";
    try{const bal=await rpc("eth_getBalance",[account,"latest"]);$("#statEth").textContent=(Number(BigInt(bal))/1e18).toFixed(5);}catch(e){$("#statEth").textContent="—";}
  }else{btn.textContent="Connect";$("#playerWallet").textContent="No wallet connected · progress saved on this device";$("#statEth").textContent="—";}
}
async function connectWallet(){
  if(!provider()){toast("Install <b>MergeCoin Wallet</b> from home page or open in a wallet browser.");return;}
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
