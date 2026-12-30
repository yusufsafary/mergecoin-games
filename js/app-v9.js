const NATIONS=[
{name:"HOOKIT",nation:"Hookania",ticker:"HKT",fdv:"$7.60M",c1:"#7c3aed",c2:"#2b1245"},
{name:"Siphons",nation:"Siphonia",ticker:"SIPHON",fdv:"$751.2K",c1:"#0ea5e9",c2:"#164e63"},
{name:"NEON",nation:"Neonara",ticker:"NEON",fdv:"$261.2K",c1:"#ec4899",c2:"#581c87"},
{name:"inkat",nation:"Inkatia",ticker:"INKAT",fdv:"$152.5K",c1:"#f59e0b",c2:"#7c2d12"},
{name:"Dawnglass OG",nation:"Dawnglass",ticker:"DAWN",fdv:"$116.0K",c1:"#fb7185",c2:"#7f1d1d"},
{name:"Equinur OG",nation:"Equinuria",ticker:"EQUI",fdv:"$70.0K",c1:"#22c55e",c2:"#14532d"},
{name:"Inkpawn",nation:"Pawnmark",ticker:"PAWN",fdv:"$60.6K",c1:"#64748b",c2:"#111827"},
{name:"Arc OG",nation:"Arcland",ticker:"ARC",fdv:"$54.3K",c1:"#38bdf8",c2:"#1e3a8a"},
{name:"Lewt",nation:"Lewtland",ticker:"LEWT",fdv:"$52.0K",c1:"#a3e635",c2:"#365314"},
{name:"SPYCAT",nation:"Spycatia",ticker:"SPY",fdv:"$50.2K",c1:"#facc15",c2:"#713f12"},
{name:"BOINKVERSE",nation:"Boinkverse",ticker:"BV",fdv:"$49.0K",c1:"#fb923c",c2:"#7c2d12"},
{name:"Vellum",nation:"Vellumia",ticker:"VELLUM",fdv:"$38.0K",c1:"#e7c873",c2:"#713f12"},
{name:"INKmas",nation:"Inkmasia",ticker:"INKMAS",fdv:"$37.7K",c1:"#ef4444",c2:"#14532d"},
{name:"Inkstein",nation:"Inkstein",ticker:"INKSTEIN",fdv:"$35.9K",c1:"#94a3b8",c2:"#312e81"},
{name:"INKAT",nation:"Katovia",ticker:"INKAT",fdv:"$35.8K",c1:"#f97316",c2:"#831843"},
{name:"Pepe on Ink",nation:"Pepeland",ticker:"IPEPE",fdv:"$35.8K",c1:"#4ade80",c2:"#166534"},
{name:"INK SZN",nation:"Sznovia",ticker:"INKSZN",fdv:"$35.8K",c1:"#67e8f9",c2:"#155e75"},
{name:"Nest",nation:"Nestoria",ticker:"NEST",fdv:"$34.9K",c1:"#d97706",c2:"#451a03"},
{name:"apex",nation:"Apexia",ticker:"APX",fdv:"$23.8K",c1:"#c084fc",c2:"#3b0764"},
{name:"Dibs",nation:"Dibland",ticker:"DIBS",fdv:"$23.6K",c1:"#fda4af",c2:"#881337"}];
const PACKS=[
{id:"gallery",name:"Gallery Pack",tag:"Starter",cost:100,cards:5,bonus:1,copy:"Five nation cards in sealed violet foil. Best first rip."},
{id:"nation",name:"Nation Pack",tag:"Popular",cost:300,cards:5,bonus:2,copy:"Five cards with double token amounts and stronger rare odds."},
{id:"empire",name:"Empire Pack",tag:"High power",cost:800,cards:5,bonus:5,copy:"Five cards with fivefold token amounts for serious empire builders."}];
const KEY="mergecoin-nations-v2";
const CHAIN_ID="0xba5ed";
const RPC_URLS=["https://rpc-gel-sepolia.inkonchain.com","https://rpc-qnd-sepolia.inkonchain.com","https://ink-sepolia.drpc.org"];
const EXPLORER="https://explorer-sepolia.inkonchain.com";
const NATION_BYTECODE="0x60c0604052601660809081527f4d65726765436f696e204e6174696f6e20546f6b656e0000000000000000000060a0525f9061003b908261011d565b506040805180820190915260068152652720aa24a7a760d11b6020820152600190610066908261011d565b506002805460ff1916601217905534801561007f575f80fd5b506101d7565b634e487b7160e01b5f52604160045260245ffd5b600181811c908216806100ad57607f821691505b6020821081036100cb57634e487b7160e01b5f52602260045260245ffd5b50919050565b601f82111561011857805f5260205f20601f840160051c810160208510156100f65750805b601f840160051c820191505b81811015610115575f8155600101610102565b50505b505050565b81516001600160401b0381111561013657610136610085565b61014a816101448454610099565b846100d1565b6020601f82116001811461017c575f83156101655750848201515b5f19600385901b1c1916600184901b178455610115565b5f84815260208120601f198516915b828110156101ab578785015182556020948501946001909201910161018b565b50848210156101c857868401515f19600387901b60f8161c191681555b50505050600190811b01905550565b610983806101e45f395ff3fe608060405234801561000f575f80fd5b50600436106100cb575f3560e01c8063501545221161008857806395d89b411161006357806395d89b41146101cb578063a9059cbb146101d3578063dd62ed3e146101e6578063eacd3ab314610210575f80fd5b8063501545221461017857806370a082311461018d5780637d5b4706146101ac575f80fd5b806306fdde03146100cf578063095ea7b3146100ed57806318160ddd1461011057806323b872dd146101275780632a916a621461013a578063313ce56714610159575b5f80fd5b6100d7610223565b6040516100e4919061078a565b60405180910390f35b6101006100fb3660046107da565b6102ae565b60405190151581526020016100e4565b61011960035481565b6040519081526020016100e4565b610100610135366004610802565b61031a565b61011961014836600461083c565b60066020525f908152604090205481565b6002546101669060ff1681565b60405160ff90911681526020016100e4565b61018b61018636600461085c565b6103ca565b005b61011961019b36600461083c565b60046020525f908152604090205481565b6101196101ba36600461083c565b60076020525f908152604090205481565b6100d76104f3565b6101006101e13660046107da565b610500565b6101196101f4366004610873565b600560209081525f928352604080842090915290825290205481565b61018b61021e3660046108a4565b610515565b5f805461022f906108c4565b80601f016020809104026020016040519081016040528092919081815260200182805461025b906108c4565b80156102a65780601f1061027d576101008083540402835291602001916102a6565b820191905f5260205f20905b81548152906001019060200180831161028957829003601f168201915b505050505081565b335f8181526005602090815260408083206001600160a01b038716808552925280832085905551919290917f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925906103089086815260200190565b60405180910390a35060015b92915050565b6001600160a01b0383165f9081526005602090815260408083203384529091528120548281101561037e5760405162461bcd60e51b8152602060048201526009602482015268616c6c6f77616e636560b81b60448201526064015b60405180910390fd5b5f1981146103b4576103908382610910565b6001600160a01b0386165f9081526005602090815260408083203384529091529020555b6103bf858585610648565b506001949350505050565b601481106104075760405162461bcd60e51b815260206004820152600a6024820152693130b2103730ba34b7b760b11b6044820152606401610375565b335f908152600660205260408120805460019290610426908490610923565b909155505060038054680821ab0d44149800009182915f90610449908490610923565b9091555050335f908152600460205260408120805483929061046c908490610923565b909155505060405181815233905f907fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9060200160405180910390a3335f81815260066020908152604091829020548251868152918201527f3a7df80ce028e9db953fa2cd36592ca9f4629ef5882741b3b86f271e93b63ae3910160405180910390a25050565b6001805461022f906108c4565b5f61050c338484610648565b50600192915050565b5f8211801561052657506127108211155b61055f5760405162461bcd60e51b815260206004820152600a60248201526918985908185b5bdd5b9d60b21b6044820152606401610375565b5f61057283670de0b6b3a7640000610936565b90508060035f8282546105859190610923565b9091555050335f90815260046020526040812080548392906105a8908490610923565b9091555050335f9081526007602052604081208054600192906105cc908490610923565b909155505060405181815233905f907fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9060200160405180910390a3604080518281526020810184905233917ff92007adb43bd7e06ca6024ae0dfc045ee510e75b5dc4e0719309b5675f6f13a910160405180910390a2505050565b6001600160a01b03821661068d5760405162461bcd60e51b815260206004820152600c60248201526b7a65726f206164647265737360a01b6044820152606401610375565b6001600160a01b0383165f908152600460205260409020548111156106de5760405162461bcd60e51b815260206004820152600760248201526662616c616e636560c81b6044820152606401610375565b6001600160a01b0383165f9081526004602052604081208054839290610705908490610910565b90915550506001600160a01b0382165f9081526004602052604081208054839290610731908490610923565b92505081905550816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef8360405161077d91815260200190565b60405180910390a3505050565b602081525f82518060208401528060208501604085015e5f604082850101526040601f19601f83011684010191505092915050565b80356001600160a01b03811681146107d5575f80fd5b919050565b5f80604083850312156107eb575f80fd5b6107f4836107bf565b946020939093013593505050565b5f805f60608486031215610814575f80fd5b61081d846107bf565b925061082b602085016107bf565b929592945050506040919091013590565b5f6020828403121561084c575f80fd5b610855826107bf565b9392505050565b5f6020828403121561086c575f80fd5b5035919050565b5f8060408385031215610884575f80fd5b61088d836107bf565b915061089b602084016107bf565b90509250929050565b5f80604083850312156108b5575f80fd5b50508035926020909101359150565b600181811c908216806108d857607f821691505b6020821081036108f657634e487b7160e01b5f52602260045260245ffd5b50919050565b634e487b7160e01b5f52601160045260245ffd5b81810381811115610314576103146108fc565b80820180821115610314576103146108fc565b8082028115828204841417610314576103146108fc56fea26469706673582212200800833ff1ae8101f01e35440ef017d26952866f847b30635650077f7da09e6d64736f6c634300081a0033";
const SELECTORS={"claimReward":"0xeacd3ab3","mergeCity":"0x50154522","balanceOf":"0x70a08231","cities":"0x2a916a62"};
let state=loadState(),currentPack=null,currentCards=[],revealed=0,claimed=false,account=null;
const $=s=>document.querySelector(s);
function loadState(){try{return Object.assign({points:1000,tokens:0,cards:{},cities:{},contract:"",lastDaily:"",packsOpened:0},JSON.parse(localStorage.getItem(KEY)||localStorage.getItem("mergecoin-nations-v1")||"{}"));}catch(e){return{points:1000,tokens:0,cards:{},cities:{},contract:"",lastDaily:"",packsOpened:0};}}
function saveState(){localStorage.setItem(KEY,JSON.stringify(state));}
function fmt(n){return Math.round(n).toLocaleString("en-US");}
function rarity(rank){return rank===1?"Legendary":rank<=3?"Epic":rank<=8?"Rare":"Common";}
function power(rank){return Math.max(12,102-rank*4);}
function cardAmount(rank,bonus){return Math.round((260-rank*9)*bonus);}
function toast(html){const w=$("#toastWrap");if(!w)return;w.innerHTML="";const t=document.createElement("div");t.className="toast";t.innerHTML=html;w.appendChild(t);setTimeout(()=>t.remove(),3400);}
function bumpPoints(){const p=$("#pointsBadge");p.classList.remove("bump");void p.offsetWidth;p.classList.add("bump");}
function weightedNation(bonus){const weights=NATIONS.map((n,i)=>Math.pow(21-(i+1),1.35)*(bonus>1&&i<8?1.35:1));let total=weights.reduce((a,b)=>a+b,0),roll=Math.random()*total;for(let i=0;i<weights.length;i++){roll-=weights[i];if(roll<=0)return i;}return 19;}
function totals(){const cards=Object.values(state.cards).reduce((a,b)=>a+b,0);const cities=Object.values(state.cities).reduce((a,b)=>a+b,0);let empire=0;Object.entries(state.cards).forEach(([i,c])=>empire+=power(Number(i)+1)*c);Object.entries(state.cities).forEach(([i,c])=>empire+=power(Number(i)+1)*4*c);return{cards,cities,empire};}
function level(){return Math.max(1,Math.floor(Math.sqrt(totals().empire/120))+1);}
function renderTicker(){const items=NATIONS.map((n,i)=>`<span><b>#${i+1}</b> ${n.nation} $${n.ticker} · ${n.fdv}</span>`).join("");$("#tickerTrack").innerHTML=items+items;}
function renderQuests(){
  const t=totals(),today=new Date().toISOString().slice(0,10);
  const q=[
    {ico:"★",title:"Daily points",sub:"Claim +500 free points",now:state.lastDaily===today?1:0,goal:1,label:state.lastDaily===today?"Done":"Claim below"},
    {ico:"▣",title:"Rip packs",sub:"Open 3 packs",now:Math.min(state.packsOpened||0,3),goal:3,label:(state.packsOpened||0)+" / 3"},
    {ico:"⬢",title:"Build a City",sub:"Merge 3 matching cards",now:Math.min(t.cities,1),goal:1,label:t.cities+" cities"}];
  $("#questList").innerHTML=q.map(x=>`<div class="quest ${x.now>=x.goal?"done":""}"><span class="q-ico">${x.ico}</span><div><strong>${x.title}</strong><span>${x.sub}</span><div class="q-bar"><i style="width:${Math.round(x.now/x.goal*100)}%"></i></div></div><span class="q-state">${x.now>=x.goal?"✓ Done":x.label}</span></div>`).join("");
}
function renderPacks(){
  $("#packGrid").innerHTML=PACKS.map(p=>`
    <article class="pack-card pack-${p.id}" id="pack-${p.id}">
      <div class="pack-head"><span class="pack-tag">${p.tag}</span></div>
      <div class="pack-photo"><img src="img/pack-cutout-v10.webp" width="1024" height="1536" alt="Sealed ${p.name} foil pack" loading="lazy"></div>
      <h3>${p.name}</h3><p>${p.copy}</p>
      <div class="pack-meta"><span>${p.cards} cards</span><span>${p.bonus}× tokens</span><span>${p.cost} pts</span></div>
      <div class="pack-odds"><span class="odds-legendary">Legendary</span><span class="odds-epic">Epic</span><span class="odds-rare">Rare</span><span class="odds-common">Common</span></div>
      <button type="button" data-pack="${p.id}" ${state.points<p.cost?"disabled":""}>${state.points<p.cost?"Need more points":"Rip pack · "+p.cost+" pts"}</button>
    </article>`).join("");
  document.querySelectorAll("[data-pack]").forEach(btn=>btn.addEventListener("click",()=>openPack(btn.dataset.pack,btn)));
}
function renderNations(){
  $("#nationGrid").innerHTML=NATIONS.map((n,i)=>`
    <article class="nation-card ${i===0?"top1":""}" style="--c1:${n.c1};--c2:${n.c2}">
      <div class="nation-top"><div><h3>${n.nation}</h3><p>${n.name} · $${n.ticker}</p></div><span class="nation-rank">#${i+1}</span></div>
      <div class="power"><i style="width:${power(i+1)}%"></i></div>
      <div class="nation-meta"><span>FDV ${n.fdv}</span><span>${rarity(i+1)}</span></div>
    </article>`).join("");
}
function renderCollection(){
  const t=totals();
  $("#pointsBadge").textContent=fmt(state.points)+" pts";
  const lv=$("#levelBadge");if(lv)lv.textContent="LV "+level();
  $("#tokenBalance").textContent=fmt(state.tokens);
  $("#cardsOwned").textContent=fmt(t.cards);
  $("#citiesOwned").textContent=fmt(t.cities);
  $("#empirePower").textContent=fmt(t.empire);
  const owned=NATIONS.map((n,i)=>({n,i,count:state.cards[i]||0,cities:state.cities[i]||0})).filter(x=>x.count||x.cities);
  $("#collectionEmpty").hidden=owned.length>0;
  $("#collectionGrid").innerHTML=owned.map(({n,i,count,cities})=>`
    <article class="collection-card" style="--c1:${n.c1};--c2:${n.c2}">
      <div class="crest-badge">${n.ticker.slice(0,2)}</div>
      <div><h3>${n.nation}${cities?`<span class="city-badge">City ×${cities}</span>`:""}</h3>
      <p>$${n.ticker} · ${count} cards · ${cities} cities</p>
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
    state.points-=pack.cost;state.packsOpened=(state.packsOpened||0)+1;
    currentPack=pack;claimed=false;revealed=0;
    currentCards=Array.from({length:pack.cards},()=>{const i=weightedNation(pack.bonus);return{i,amount:cardAmount(i+1,pack.bonus)};});
    saveState();renderCollection();bumpPoints();
    const section=$("#revealSection");section.hidden=false;
    $("#revealTitle").textContent=pack.name+" reveal";
    $("#revealMeta").textContent="Tap each card. Rare pulls burst.";
    $("#txNote").textContent="";
    $("#claimBtn").textContent="Claim tokens";
    $("#revealGrid").innerHTML=currentCards.map((card,pos)=>{
      const n=NATIONS[card.i],rank=card.i+1;
      return `<button class="flip rarity-${rarity(rank).toLowerCase()}" type="button" data-pos="${pos}" aria-label="Reveal card ${pos+1}">
        <span class="flip-inner">
          <span class="card-face card-back"><img src="img/card-back-cutout-v10.webp" alt=""><span class="tap-reveal">Tap to reveal</span></span>
          <span class="card-face card-front" style="--c1:${n.c1};--c2:${n.c2}">
            <span class="card-foil"></span><span class="rarity">${rarity(rank)}</span><span class="rank">#${rank}</span>
            <span class="crest-medal"><span class="crest">${n.ticker.slice(0,2)}</span></span><h3>${n.nation}</h3><span class="ticker">$${n.ticker}</span>
            <span class="power-line"><i style="width:${power(rank)}%"></i></span><span class="power-label">Power ${power(rank)}</span>
            <span class="amount">${fmt(card.amount)} NATION</span>
          </span>
        </span></button>`;}).join("");
    document.querySelectorAll(".flip").forEach(el=>el.addEventListener("click",()=>{
      if(el.classList.contains("revealed"))return;
      el.classList.add("revealed");revealed++;
      const c=currentCards[Number(el.dataset.pos)];burst(el,c.i+1);
      if(c.i+1<=3)toast(`<b>${rarity(c.i+1)} pull!</b> ${NATIONS[c.i].nation}`);
      updateClaim();
    }));
    updateClaim();
    section.scrollIntoView({behavior:"smooth",block:"start"});
  },420);
}
function updateClaim(){
  const total=currentCards.reduce((a,c)=>a+c.amount,0);
  $("#claimTotal").textContent=fmt(total)+" NATION";
  $("#claimHint").textContent=claimed?"Minted to your wallet.":revealed<currentCards.length?`Reveal ${currentCards.length-revealed} more card${currentCards.length-revealed===1?"":"s"}.`:account?(state.contract?"Ready to mint on Ink Sepolia.":"Deploy Nation Token, then mint."):"Connect a wallet to mint.";
  $("#claimBtn").disabled=claimed||revealed<currentCards.length;
}
function packHash(){let h=2166136261;const s=currentCards.map(c=>NATIONS[c.i].ticker+":"+c.amount).join("|")+"|"+Date.now();for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,"0").repeat(8);}
function word(v){return BigInt(v).toString(16).padStart(64,"0");}
async function rpc(method,params=[]){let last;for(const url of RPC_URLS){try{const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message||"RPC error");return j.result;}catch(e){last=e;}}throw last||new Error("RPC unavailable");}
async function refreshChain(){try{const block=await rpc("eth_blockNumber");$("#chainStatus").textContent="Ink Sepolia live";$("#blockStatus").textContent="Block "+fmt(parseInt(block,16));}catch(e){$("#chainStatus").textContent="Ink Sepolia status unavailable";}}
async function refreshWallet(){
  $("#walletStatus").textContent=account?account.slice(0,6)+"…"+account.slice(-4):"Not connected";
  $("#contractStatus").innerHTML=state.contract?`<a href="${EXPLORER}/address/${state.contract}" target="_blank" rel="noopener">${state.contract.slice(0,8)}…${state.contract.slice(-6)}</a>`:"Not deployed";
  $("#addTokenBtn").disabled=!(account&&state.contract);
  $("#deployBtn").textContent=state.contract?"Nation Token deployed":"Deploy Nation Token";
  $("#deployBtn").disabled=!!state.contract;
  if(account){
    try{const bal=await rpc("eth_getBalance",[account,"latest"]);$("#ethBalance").textContent=(Number(BigInt(bal))/1e18).toFixed(5)+" ETH";}catch(e){$("#ethBalance").textContent="—";}
    if(state.contract){try{const data=SELECTORS.balanceOf+account.slice(2).toLowerCase().padStart(64,"0");const bal=await rpc("eth_call",[{to:state.contract,data},"latest"]);state.tokens=Number(BigInt(bal)/1000000000000000000n);saveState();renderCollection();}catch(e){}}
  }else $("#ethBalance").textContent="—";
}
async function waitReceipt(tx){for(let i=0;i<90;i++){const r=await window.ethereum.request({method:"eth_getTransactionReceipt",params:[tx]});if(r){if(r.status!=="0x1")throw new Error("Transaction reverted");return r;}await new Promise(r=>setTimeout(r,1000));}throw new Error("Receipt timeout");}
async function deployNationToken(){
  if(!account)await connectWallet();
  if(!account)throw new Error("Wallet not connected");
  if(state.contract)return state.contract;
  const note=$("#walletNote");note.textContent="Deploying Nation Token on Ink Sepolia…";
  const tx=await window.ethereum.request({method:"eth_sendTransaction",params:[{from:account,data:NATION_BYTECODE}]});
  note.innerHTML=`Deploy sent: <a href="${EXPLORER}/tx/${tx}" target="_blank" rel="noopener">${tx.slice(0,10)}…${tx.slice(-8)}</a>`;
  const receipt=await waitReceipt(tx);state.contract=receipt.contractAddress;saveState();await refreshWallet();
  note.innerHTML=`Nation Token live: <a href="${EXPLORER}/address/${state.contract}" target="_blank" rel="noopener">${state.contract.slice(0,8)}…${state.contract.slice(-6)}</a>`;
  toast("<b>Nation Token deployed</b> on Ink Sepolia");
  return state.contract;
}
async function claimTokens(){
  if(claimed||revealed<currentCards.length)return;
  const total=currentCards.reduce((a,c)=>a+c.amount,0),note=$("#txNote"),btn=$("#claimBtn");
  btn.disabled=true;
  try{
    if(!account)await connectWallet();
    if(!account)throw new Error("Connect a wallet first");
    if(!state.contract){note.textContent="Step 1 of 2: deploy Nation Token.";await deployNationToken();}
    note.textContent="Step 2 of 2: mint NATION to your wallet.";
    const tx=await window.ethereum.request({method:"eth_sendTransaction",params:[{from:account,to:state.contract,data:SELECTORS.claimReward+word(total)+packHash()}]});
    note.innerHTML=`Mint sent: <a href="${EXPLORER}/tx/${tx}" target="_blank" rel="noopener">${tx.slice(0,10)}…${tx.slice(-8)}</a>`;
    await waitReceipt(tx);
    currentCards.forEach(c=>{state.cards[c.i]=(state.cards[c.i]||0)+1;});
    state.tokens+=total;state.points+=Math.round(total/10);claimed=true;
    saveState();renderCollection();updateClaim();await refreshWallet();bumpPoints();
    btn.textContent="Minted ✓";
    note.innerHTML=`${fmt(total)} NATION minted: <a href="${EXPLORER}/tx/${tx}" target="_blank" rel="noopener">${tx.slice(0,10)}…${tx.slice(-8)}</a>`;
    toast(`<b>+${fmt(total)} NATION</b> minted to wallet`);
  }catch(e){btn.disabled=false;note.textContent=e&&e.code===4001?"Wallet request cancelled. Cards stay ready.":"Mint did not finish. Check test ETH, then try again.";}
}
async function mergeCards(i){
  if((state.cards[i]||0)<3)return;
  const note=$("#walletNote");
  try{
    if(account&&state.contract){
      note.textContent="Merging city on Ink Sepolia…";
      const tx=await window.ethereum.request({method:"eth_sendTransaction",params:[{from:account,to:state.contract,data:SELECTORS.mergeCity+word(i)}]});
      await waitReceipt(tx);state.tokens+=150;
      note.innerHTML=`City merged onchain: <a href="${EXPLORER}/tx/${tx}" target="_blank" rel="noopener">${tx.slice(0,10)}…${tx.slice(-8)}</a>`;
    }
    state.cards[i]-=3;state.cities[i]=(state.cities[i]||0)+1;state.points+=150;
    saveState();renderCollection();await refreshWallet();bumpPoints();
    toast(`<b>City built!</b> ${NATIONS[i].nation} +150 pts`);
  }catch(e){note.textContent=e&&e.code===4001?"Merge cancelled in wallet.":"Merge did not finish. Cards stay in collection.";}
}
async function connectWallet(){
  const btn=$("#connectBtn");
  if(!window.ethereum){btn.textContent="No wallet";toast("Open in a <b>wallet browser</b> to connect.");return;}
  try{
    const accounts=await window.ethereum.request({method:"eth_requestAccounts"});account=accounts[0];
    try{await window.ethereum.request({method:"wallet_switchEthereumChain",params:[{chainId:CHAIN_ID}]});}
    catch(e){if(e.code===4902){await window.ethereum.request({method:"wallet_addEthereumChain",params:[{chainId:CHAIN_ID,chainName:"Ink Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:["https://rpc-gel-sepolia.inkonchain.com"],blockExplorerUrls:["https://explorer-sepolia.inkonchain.com"]}]});}else throw e;}
    btn.textContent=account.slice(0,6)+"…"+account.slice(-4);await refreshWallet();updateClaim();
    toast("<b>Wallet connected</b> · Ink Sepolia");
  }catch(e){btn.textContent="Connect";}
}
async function addNationToken(){if(!account||!state.contract)return;await window.ethereum.request({method:"wallet_watchAsset",params:{type:"ERC20",options:{address:state.contract,symbol:"NATION",decimals:18,image:"https://mergecoin.games/img/logo-m-tile-a-512-v2.png"}}});}
function claimDaily(){
  const today=new Date().toISOString().slice(0,10),note=$("#walletNote");
  if(state.lastDaily===today){note.textContent="Daily points already claimed. Come back tomorrow.";toast("Daily already claimed. <b>Tomorrow</b> again.");return;}
  state.lastDaily=today;state.points+=500;saveState();renderCollection();bumpPoints();
  note.textContent="+500 daily points added.";toast("<b>+500 points</b> claimed");
}
$("#claimBtn").addEventListener("click",claimTokens);
$("#connectBtn").addEventListener("click",connectWallet);
$("#revealAllBtn").addEventListener("click",()=>{document.querySelectorAll(".flip:not(.revealed)").forEach((el,i)=>setTimeout(()=>el.click(),i*170));});
$("#deployBtn").addEventListener("click",async()=>{try{await deployNationToken();updateClaim();}catch(e){$("#walletNote").textContent=e&&e.code===4001?"Deploy cancelled in wallet.":"Deploy did not finish. Check test ETH, then try again.";}});
$("#addTokenBtn").addEventListener("click",addNationToken);
$("#dailyBtn").addEventListener("click",claimDaily);
document.querySelectorAll(".bottom-nav a").forEach(a=>a.addEventListener("click",()=>{
  document.querySelectorAll(".bottom-nav a").forEach(x=>x.classList.remove("active"));a.classList.add("active");
}));
renderTicker();renderNations();renderCollection();
if(window.ethereum){
  window.ethereum.request({method:"eth_accounts"}).then(async accounts=>{
    if(accounts&&accounts[0]){account=accounts[0];$("#connectBtn").textContent=account.slice(0,6)+"…"+account.slice(-4);}
    await refreshWallet();
  }).catch(()=>refreshWallet());
  window.ethereum.on&&window.ethereum.on("accountsChanged",accounts=>{
    account=accounts&&accounts[0]?accounts[0]:null;
    $("#connectBtn").textContent=account?account.slice(0,6)+"…"+account.slice(-4):"Connect";
    refreshWallet();updateClaim();
  });
}else refreshWallet();
refreshChain();setInterval(refreshChain,15000);
