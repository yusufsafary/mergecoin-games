(function(){
var btn=document.getElementById('wlSubmit'),toast=document.getElementById('wlToast');
var wallet=document.getElementById('wlWallet'),handle=document.getElementById('wlHandle');
var honey=document.getElementById('wlWebsite'),count=document.getElementById('wlCount');
function provider(){return window.mergeCoinWallet||window.ethereum||null;}
if(count&&window.HookspaceRegister){
  window.HookspaceRegister.state().then(function(s){
    if(s&&s.ok)count.textContent=s.wl+" WL · "+s.gtd+" GTD recorded.";
  }).catch(function(){count.textContent='';});
}
if(!btn)return;
btn.addEventListener('click',async function(){
  var checks=[].slice.call(document.querySelectorAll('.wl-check'));
  if(!checks.every(function(c){return c.checked})){toast.textContent='Complete all 4 steps first.';return;}
  var h=handle.value.trim().replace(/^@+/,'');
  if(!/^[A-Za-z0-9_]{1,15}$/.test(h)){toast.textContent='Enter a valid X handle.';handle.focus();return;}
  var p=provider();
  if(!p){toast.textContent='No wallet found. Open in a wallet browser to sign.';return;}
  if(!window.HookspaceRegister){toast.textContent='Registry script failed to load. Refresh page and try again.';return;}
  btn.disabled=true;btn.textContent='Signing…';
  try{
    var accounts=await p.request({method:'eth_requestAccounts'});
    var account=accounts&&accounts[0];
    if(!account)throw new Error('Wallet not connected. Unlock wallet and try again.');
    wallet.value=account;wallet.dispatchEvent(new Event('input'));
    var out=await window.HookspaceRegister.register('wl',account,{
      xHandle:h,website:honey?honey.value:'',
      tasks:{follow:true,like:true,repost:true,comment:true}});
    toast.textContent=out.gtdEligible
      ?'WL submitted. GTD recorded for your wallet.'
      :'WL submitted. GTD unlocks after faucet + 1 Ink Sepolia transaction, then submit again.';
    if(count&&out.counts)count.textContent=out.counts.wl+' WL · '+out.counts.gtd+' GTD recorded.';
    btn.textContent='Submitted ✓';
  }catch(e){
    toast.textContent=(e&&e.code===4001)?'Signature rejected in wallet. Tap Submit again to retry.':((e&&e.message)||'Submit failed. Try again.');
    btn.disabled=false;btn.textContent='Submit WL + GTD';
  }
});
})();
