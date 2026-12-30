/* Hookspace testnet feedback: rating + message, optional verified wallet.
   Anti-bot backend: one-time nonce, min fill time, honeypot, rate limits. */
(function () {
  var API = "https://hookspace-api.houseartbase.workers.dev";
  var form = document.getElementById("feedbackForm");
  if (!form) return;
  var rating = 0, category = "gameplay";
  var stars = [].slice.call(form.querySelectorAll(".fb-star"));
  var cats = [].slice.call(form.querySelectorAll(".fb-cat"));
  var msg = document.getElementById("fbMessage");
  var walletInput = document.getElementById("fbWallet");
  var count = document.getElementById("fbCount");
  var status = document.getElementById("fbStatus");
  var submit = document.getElementById("fbSubmit");
  var challenge = null, challengeWallet = null, challengeAt = 0;

  function setStatus(text, cls) { status.textContent = text; status.className = "fb-status " + (cls || ""); }
  function paintStars() {
    stars.forEach(function (b, i) {
      b.classList.toggle("on", i < rating);
      b.setAttribute("aria-checked", i + 1 === rating ? "true" : "false");
    });
  }
  stars.forEach(function (b) {
    b.addEventListener("click", function () { rating = +b.dataset.rating; paintStars(); var l=document.getElementById("fbRatingLabel"); if(l)l.textContent="Rating \u00b7 "+rating+"/5"; warm(); });
  });
  cats.forEach(function (b) {
    b.addEventListener("click", function () {
      category = b.dataset.category;
      cats.forEach(function (x) { x.classList.toggle("on", x === b); });
      warm();
    });
  });
  msg.addEventListener("input", function () {
    count.textContent = msg.value.trim().length + " / 1000";
  });
  msg.addEventListener("focus", warm);
  walletInput.addEventListener("input", function () { challenge = null; });

  function provider() { return window.mergeCoinWallet || window.ethereum || null; }
  function wallet() { return walletInput.value.trim().toLowerCase(); }

  async function ensureChallenge() {
    var w = wallet();
    if (challenge && challengeWallet === w) return challenge;
    var r = await fetch(API + "/challenge?purpose=feedback" + (w ? "&wallet=" + encodeURIComponent(w) : ""));
    var ch = await r.json();
    if (!r.ok || !ch.ok) throw new Error(ch.error || "Session failed. Try again.");
    challenge = ch; challengeWallet = w; challengeAt = Date.now();
    return ch;
  }
  function warm() { ensureChallenge().catch(function () {}); }

  document.getElementById("fbUseWallet").addEventListener("click", async function () {
    var p = provider();
    if (!p) { setStatus("No wallet found. Paste an address, or leave wallet empty.", "err"); return; }
    try {
      var accounts = await p.request({ method: "eth_requestAccounts" });
      if (accounts && accounts[0]) {
        walletInput.value = accounts[0]; challenge = null; warm();
        setStatus("Wallet connected. Signing on send proves ownership, no funds move.", "ok");
      }
    } catch (e) { setStatus("Wallet connect cancelled.", "err"); }
  });

  form.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var text = msg.value.trim();
    if (!rating) { setStatus("Pick a star rating first.", "err"); return; }
    if (text.length < 10) { setStatus("Write at least 10 characters so feedback helps.", "err"); msg.focus(); return; }
    var w = wallet();
    if (w && !/^0x[a-fA-F0-9]{40}$/.test(w)) { setStatus("Wallet format invalid, or clear the field.", "err"); return; }
    submit.disabled = true;
    try {
      setStatus("Sending feedback…");
      var ch = await ensureChallenge();
      var signature = "";
      if (w) {
        var p = provider();
        if (!p) throw new Error("Connect that wallet to sign, or clear the wallet field.");
        signature = await p.request({ method: "personal_sign", params: [ch.message, w] });
      }
      var wait = (ch.minFillMs || 3000) - (Date.now() - challengeAt) + 150;
      if (wait > 0) await new Promise(function (res) { setTimeout(res, wait); });
      var r = await fetch(API + "/feedback", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nonce: ch.nonce, rating: rating, category: category,
          message: text, wallet: w, signature: signature,
          website: document.getElementById("fbWebsite").value })
      });
      var out = await r.json();
      challenge = null;
      if (!r.ok || !out.ok) throw new Error(out.error || "Send failed. Try again.");
      form.reset(); rating = 0; paintStars();
      cats.forEach(function (x) { x.classList.toggle("on", x.dataset.category === "gameplay"); });
      category = "gameplay"; count.textContent = "0 / 1000";
      setStatus("Thanks. Feedback recorded" + (out.feedbackAvgRating ? " · average rating " + out.feedbackAvgRating + "/5 from " + out.feedback + " sends." : "."), "ok");
    } catch (e) {
      challenge = null;
      setStatus(e.message || "Send failed. Try again.", "err");
    } finally { submit.disabled = false; }
  });
})();
