/* Hookspace GTD registry: connect + sign message, strict anti-bot backend. */
(function(){
var API="https://hookspace-api.houseartbase.workers.dev";
function provider(){return window.mergeCoinWallet||window.ethereum||null;}
async function register(purpose,wallet,extra){
  var p=provider();
  if(!p)throw new Error("No wallet found. Open in a wallet browser.");
  wallet=String(wallet||"").toLowerCase();
  var started=Date.now();
  var r=await fetch(API+"/challenge?purpose="+encodeURIComponent(purpose)+"&wallet="+encodeURIComponent(wallet));
  var ch=await r.json();
  if(!r.ok||!ch.ok)throw new Error(ch.error||"Session failed");
  var signature=await p.request({method:"personal_sign",params:[ch.message,wallet]});
  var wait=(ch.minFillMs||3000)-(Date.now()-started)+150;
  if(wait>0)await new Promise(function(res){setTimeout(res,wait);});
  var body=Object.assign({purpose:purpose,wallet:wallet,nonce:ch.nonce,signature:signature,website:""},extra||{});
  r=await fetch(API+"/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  var out=await r.json();
  if(!r.ok||!out.ok)throw new Error(out.error||"Registration failed");
  return out;
}
async function state(){
  var r=await fetch(API+"/state");return r.json();
}
window.HookspaceRegister={register:register,state:state,api:API};
})();
