const NATIONS=[
{name:"HOOKIT",nation:"Hookania",ticker:"HKT",fdv:"$7.60M",crest:"⚓",c1:"#7c3aed",c2:"#2b1245"},
{name:"Siphons",nation:"Siphonia",ticker:"SIPHON",fdv:"$751.2K",crest:"◉",c1:"#0ea5e9",c2:"#164e63"},
{name:"NEON",nation:"Neonara",ticker:"NEON",fdv:"$261.2K",crest:"✦",c1:"#ec4899",c2:"#581c87"},
{name:"inkat",nation:"Inkatia",ticker:"INKAT",fdv:"$152.5K",crest:"◆",c1:"#f59e0b",c2:"#7c2d12"},
{name:"Dawnglass OG",nation:"Dawnglass",ticker:"DAWN",fdv:"$116.0K",crest:"☀",c1:"#fb7185",c2:"#7f1d1d"},
{name:"Equinur OG",nation:"Equinuria",ticker:"EQUI",fdv:"$70.0K",crest:"♞",c1:"#22c55e",c2:"#14532d"},
{name:"Inkpawn",nation:"Pawnmark",ticker:"PAWN",fdv:"$60.6K",crest:"♟",c1:"#64748b",c2:"#111827"},
{name:"Arc OG",nation:"Arcland",ticker:"ARC",fdv:"$54.3K",crest:"⌒",c1:"#38bdf8",c2:"#1e3a8a"},
{name:"Lewt",nation:"Lewtland",ticker:"LEWT",fdv:"$52.0K",crest:"✧",c1:"#a3e635",c2:"#365314"},
{name:"SPYCAT",nation:"Spycatia",ticker:"SPY",fdv:"$50.2K",crest:"◐",c1:"#facc15",c2:"#713f12"},
{name:"BOINKVERSE",nation:"Boinkverse",ticker:"BV",fdv:"$49.0K",crest:"◎",c1:"#fb923c",c2:"#7c2d12"},
{name:"Vellum",nation:"Vellumia",ticker:"VELLUM",fdv:"$38.0K",crest:"▱",c1:"#e7c873",c2:"#713f12"},
{name:"INKmas",nation:"Inkmasia",ticker:"INKMAS",fdv:"$37.7K",crest:"✶",c1:"#ef4444",c2:"#14532d"},
{name:"Inkstein",nation:"Inkstein",ticker:"INKSTEIN",fdv:"$35.9K",crest:"⬢",c1:"#94a3b8",c2:"#312e81"},
{name:"INKAT",nation:"Katovia",ticker:"INKAT",fdv:"$35.8K",crest:"◇",c1:"#f97316",c2:"#831843"},
{name:"Pepe on Ink",nation:"Pepeland",ticker:"IPEPE",fdv:"$35.8K",crest:"●",c1:"#4ade80",c2:"#166534"},
{name:"INK SZN",nation:"Sznovia",ticker:"INKSZN",fdv:"$35.8K",crest:"❄",c1:"#67e8f9",c2:"#155e75"},
{name:"Nest",nation:"Nestoria",ticker:"NEST",fdv:"$34.9K",crest:"⌂",c1:"#d97706",c2:"#451a03"},
{name:"apex",nation:"Apexia",ticker:"APX",fdv:"$23.8K",crest:"▲",c1:"#c084fc",c2:"#3b0764"},
{name:"Dibs",nation:"Dibland",ticker:"DIBS",fdv:"$23.6K",crest:"✿",c1:"#fda4af",c2:"#881337"}
];
const PACKS=[
{id:"gallery",name:"Gallery Pack",tag:"Starter",cost:100,cards:5,bonus:1,copy:"Five nation cards in Collage gallery foil. Best first rip."},
{id:"nation",name:"Nation Pack",tag:"Popular",cost:300,cards:5,bonus:2,copy:"Five cards with double token amounts and stronger rare odds."},
{id:"empire",name:"Empire Pack",tag:"High power",cost:800,cards:5,bonus:5,copy:"Five cards with fivefold token amounts for serious empire builders."}
];
const KEY="mergecoin-nations-v1";
let state=loadState();
let currentPack=null;
let currentCards=[];
let revealed=0;
let claimed=false;
let account=null;

function loadState(){
  try{return Object.assign({points:1000,tokens:0,cards:{},cities:{}},JSON.parse(localStorage.getItem(KEY)||"{}"));}
  catch(e){return {points:1000,tokens:0,cards:{},cities:{}};}
}
function saveState(){localStorage.setItem(KEY,JSON.stringify(state));}
function fmt(n){return Math.round(n).toLocaleString("en-US");}
function rarity(rank){return rank===1?"Legendary":rank<=3?"Epic":rank<=8?"Rare":"Common";}
function power(rank){return Math.max(12,102-rank*4);}
function cardAmount(rank,bonus){return Math.round((260-rank*9)*bonus);}
function weightedNation(bonus){
  const weights=NATIONS.map((n,i)=>Math.pow(21-(i+1),1.35)*(bonus>1&&i<8?1.35:1));
  let total=weights.reduce((a,b)=>a+b,0),roll=Math.random()*total;
  for(let i=0;i<weights.length;i++){roll-=weights[i];if(roll<=0)return i;}
  return 19;
}
function renderPacks(){
  document.querySelector("#packGrid").innerHTML=PACKS.map(p=>`
    <article class="pack-card">
      <span class="pack-tag">${p.tag}</span>
      <h3>${p.name}</h3><p>${p.copy}</p>
      <div class="pack-meta"><span>${p.cards} cards</span><span>${p.bonus}× tokens</span><span>${p.cost} pts</span></div>
      <button type="button" data-pack="${p.id}" ${state.points<p.cost?"disabled":""}>${state.points<p.cost?"Need more points":"Open pack"}</button>
    </article>`).join("");
  document.querySelectorAll("[data-pack]").forEach(btn=>btn.addEventListener("click",()=>openPack(btn.dataset.pack)));
}
function renderNations(){
  document.querySelector("#nationGrid").innerHTML=NATIONS.map((n,i)=>`
    <article class="nation-card" style="--c1:${n.c1};--c2:${n.c2}">
      <div class="nation-top"><div><h3>${n.crest} ${n.nation}</h3><p>${n.name} · $${n.ticker}</p></div><span class="nation-rank">#${i+1}</span></div>
      <div class="power"><i style="width:${power(i+1)}%"></i></div>
      <div class="nation-meta"><span>FDV ${n.fdv}</span><span>${rarity(i+1)}</span></div>
    </article>`).join("");
}
function totals(){
  const cards=Object.values(state.cards).reduce((a,b)=>a+b,0);
  const cities=Object.values(state.cities).reduce((a,b)=>a+b,0);
  let empire=0;
  Object.entries(state.cards).forEach(([i,count])=>empire+=power(Number(i)+1)*count);
  Object.entries(state.cities).forEach(([i,count])=>empire+=power(Number(i)+1)*4*count);
  return {cards,cities,empire};
}
function renderCollection(){
  const t=totals();
  document.querySelector("#pointsBadge").textContent=fmt(state.points)+" pts";
  document.querySelector("#tokenBalance").textContent=fmt(state.tokens);
  document.querySelector("#cardsOwned").textContent=fmt(t.cards);
  document.querySelector("#citiesOwned").textContent=fmt(t.cities);
  document.querySelector("#empirePower").textContent=fmt(t.empire);
  const owned=NATIONS.map((n,i)=>({n,i,count:state.cards[i]||0,cities:state.cities[i]||0})).filter(x=>x.count||x.cities);
  document.querySelector("#collectionEmpty").hidden=owned.length>0;
  document.querySelector("#collectionGrid").innerHTML=owned.map(({n,i,count,cities})=>`
    <article class="collection-card" style="--c1:${n.c1};--c2:${n.c2}">
      <div class="crest-badge">${n.crest}</div>
      <div><h3>${n.nation}</h3><p>$${n.ticker} · ${count} cards · ${cities} cities</p></div>
      <button class="merge-btn" type="button" data-merge="${i}" ${count<3?"disabled":""}>Merge ×3</button>
    </article>`).join("");
  document.querySelectorAll("[data-merge]").forEach(btn=>btn.addEventListener("click",()=>mergeCards(Number(btn.dataset.merge))));
  renderPacks();
}
function openPack(id){
  const pack=PACKS.find(p=>p.id===id);
  if(!pack||state.points<pack.cost)return;
  state.points-=pack.cost;
  currentPack=pack;claimed=false;revealed=0;
  currentCards=Array.from({length:pack.cards},()=>{
    const i=weightedNation(pack.bonus);
    return {i,amount:cardAmount(i+1,pack.bonus)};
  });
  saveState();renderCollection();
  const section=document.querySelector("#revealSection");
  section.hidden=false;
  document.querySelector("#revealTitle").textContent=pack.name+" reveal";
  document.querySelector("#revealMeta").textContent="Tap each card to reveal.";
  document.querySelector("#txNote").textContent="";
  document.querySelector("#claimBtn").disabled=true;
  document.querySelector("#claimBtn").textContent="Claim tokens";
  updateClaim();
  document.querySelector("#revealGrid").innerHTML=currentCards.map((card,pos)=>{
    const n=NATIONS[card.i],rank=card.i+1;
    return `<button class="flip" type="button" data-pos="${pos}" aria-label="Reveal card ${pos+1}">
      <span class="flip-inner">
        <span class="card-face card-back"><img src="img/logo-collage-3d.png" alt=""><strong>Gallery Pack</strong><span>Tap to reveal</span></span>
        <span class="card-face card-front" style="--c1:${n.c1};--c2:${n.c2}">
          <span class="rarity">${rarity(rank)}</span><span class="rank">Nation #${rank}</span>
          <span class="crest">${n.crest}</span><h3>${n.nation}</h3><span class="ticker">$${n.ticker}</span>
          <span class="amount">${fmt(card.amount)} testnet tokens</span>
        </span>
      </span></button>`;
  }).join("");
  document.querySelectorAll(".flip").forEach(el=>el.addEventListener("click",()=>{
    if(el.classList.contains("revealed"))return;
    el.classList.add("revealed");revealed++;updateClaim();
  }));
  section.scrollIntoView({behavior:"smooth",block:"start"});
}
function updateClaim(){
  const total=currentCards.reduce((a,c)=>a+c.amount,0);
  document.querySelector("#claimTotal").textContent=fmt(total)+" testnet tokens";
  document.querySelector("#claimHint").textContent=claimed?"Claimed to game balance.":revealed<currentCards.length?`Reveal ${currentCards.length-revealed} more card${currentCards.length-revealed===1?"":"s"}.`:"Ready to claim.";
  document.querySelector("#claimBtn").disabled=claimed||revealed<currentCards.length;
}
async function claimTokens(){
  if(claimed||revealed<currentCards.length)return;
  const total=currentCards.reduce((a,c)=>a+c.amount,0);
  currentCards.forEach(c=>{state.cards[c.i]=(state.cards[c.i]||0)+1;});
  state.tokens+=total;
  state.points+=Math.round(total/10);
  claimed=true;saveState();renderCollection();updateClaim();
  document.querySelector("#claimBtn").textContent="Claimed";
  const note=document.querySelector("#txNote");
  if(account&&window.ethereum){
    try{
      note.textContent="Recording claim receipt on Ink Sepolia…";
      const data="0x"+Array.from(new TextEncoder().encode(`MergeCoin Nations claim ${total} tokens ${currentCards.map(c=>NATIONS[c.i].ticker).join(",")}`)).map(b=>b.toString(16).padStart(2,"0")).join("");
      const tx=await window.ethereum.request({method:"eth_sendTransaction",params:[{from:account,to:account,value:"0x0",data}]});
      note.innerHTML=`Claim receipt recorded: <a href="https://explorer-sepolia.inkonchain.com/tx/${tx}" target="_blank" rel="noopener">${tx.slice(0,10)}…${tx.slice(-8)}</a>`;
    }catch(e){note.textContent="Tokens claimed in game. Onchain receipt was not sent.";}
  }else{
    note.textContent="Tokens claimed in game. Connect a wallet before a future pack to record an Ink Sepolia claim receipt.";
  }
}
function mergeCards(i){
  if((state.cards[i]||0)<3)return;
  state.cards[i]-=3;
  state.cities[i]=(state.cities[i]||0)+1;
  state.points+=150;
  saveState();renderCollection();
}
async function connectWallet(){
  const btn=document.querySelector("#connectBtn");
  if(!window.ethereum){btn.textContent="No wallet";alert("Open this page in a wallet browser or install a wallet extension.");return;}
  try{
    const accounts=await window.ethereum.request({method:"eth_requestAccounts"});
    account=accounts[0];
    try{
      await window.ethereum.request({method:"wallet_switchEthereumChain",params:[{chainId:"0xba5ed"}]});
    }catch(e){
      if(e.code===4902){
        await window.ethereum.request({method:"wallet_addEthereumChain",params:[{chainId:"0xba5ed",chainName:"Ink Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:["https://rpc-gel-sepolia.inkonchain.com"],blockExplorerUrls:["https://explorer-sepolia.inkonchain.com"]}]});
      }else throw e;
    }
    btn.textContent=account.slice(0,6)+"…"+account.slice(-4);
  }catch(e){btn.textContent="Connect";}
}
document.querySelector("#claimBtn").addEventListener("click",claimTokens);
document.querySelector("#connectBtn").addEventListener("click",connectWallet);
renderNations();
renderCollection();
