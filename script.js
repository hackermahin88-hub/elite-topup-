L = "https://backbend-1.onrender.com";

const KEYS = {
  notice: "elite_topup_notice",
  orders: "elite_topup_orders",
  brand: "elite_topup_brand",
  banner: "elite_topup_banner",
  colors: "elite_topup_colors",
  links: "elite_topup_links",
  pay: "elite_topup_pay"
};

const DB = {
  idcode: { title:"IDCODE Topup [BD SERVER]", mode:"uid", pkgs:[["25 Diamond",20],["50 Diamond",35],["115 Diamond",79],["240 Diamond",158],["355 Diamond",237],["480 Diamond",316],["610 Diamond",400],["1090 Diamond",716],["Weekly",158],["Monthly",790]] },
  indo: { title:"Indonesia Server [UID]", mode:"uid", pkgs:[["50 Diamonds",65],["140 Diamonds",180],["355 Diamonds",445],["720 Diamonds",890],["Weekly",255],["Monthly",800],["BP card",418]] },
  airdrop: { title:"FF Ingame [Airdrop]", mode:"fb", pkgs:[["Airdrop $0.99",120],["Airdrop $1.50",160],["Airdrop $1.99",240],["Airdrop $2.99",360],["Choose 1st - $0.99",120],["[Indonesia] $0.99",119]] },
  lvlup: { title:"Level Up Pass (BD Server)", mode:"uid", pkgs:[["Lv.6 - BDT 40",40],["Lv.10 - BDT 70",75],["Lv.20 - BDT 70",75],["Lv.30 - BDT 100",105],["Full Pass (1270)",445]] },
  wlite: { title:"Weekly Lite (Bd Server)", mode:"uid", pkgs:[["1X Weekly Lite",40],["2X Weekly Lite",80],["3X Weekly Lite",120],["5X Weekly Lite",200],["10X Weekly Lite",400]] },
  weekly: { title:"Weekly [BD SERVER]", mode:"uid", pkgs:[["1X Weekly",158],["2X Weekly",316],["3X Weekly",474],["5X Weekly",790],["10X Weekly",1580]] },
  monthly: { title:"Monthly [BD SERVER]", mode:"uid", pkgs:[["1X Monthly",790],["2X Monthly",1580],["3X Monthly",2370],["5X Monthly",3950],["10X Monthly",7900]] },
  combo: { title:"Weekly + Monthly [ Offer BD Server ]", mode:"uid", pkgs:[["1X Weekly + 1X Monthly",948],["2X Weekly + 2X Monthly",1896],["3X Weekly + 3X Monthly",2844],["5X Weekly + 5X Monthly",4740]] }
};

const MEGA = [
  ["FF Like",30,"fa-thumbs-up","uid"],
  ["Guild Glory Bot",150,"fa-robot","uid"],
  ["Mystery Box Offer 🎁",99,"fa-gift","uid"],
  ["Game Information Check",10,"fa-gamepad","uid"],
  ["IMO DIAMOND RECHARGE",120,"fa-gem","uid"]
];

const OTHERS = [
  ["EFootball Coin ( Android )",140,"fa-futbol","uid"],
  ["EFootball ( Android ) Offer",120,"fa-trophy","uid"],
  ["PUBG MOBILE",135,"fa-crosshairs","uid"],
  ["FARLIGHT 84",110,"fa-jet-fighter","uid"],
  ["Likee",95,"fa-heart","social"],
  ["Call Of Duty Mobile",130,"fa-shield","uid"]
];

const SOCIAL = [
  ["Tiktok Followers",80,"fa-brands fa-tiktok","social"],
  ["TikTok Video Views",40,"fa-brands fa-tiktok","social"],
  ["TikTok Coin",150,"fa-coins","fb"],
  ["Facebook Followers",90,"fa-brands fa-facebook-f","social"],
  ["Facebook React Post/Photos",50,"fa-thumbs-up","social"],
  ["Facebook Video View",45,"fa-play","social"]
];

let logged=false, bal=0, cur=null, selIdx=0, payMode="wallet", pendingAcc="";

function parseBalanceFromResponse(data){
  if(!data || typeof data !== "object") return 0;
  const raw =
    data.balance ??
    data.wallet ??
    data.amount ??
    data.data?.balance ??
    data.data?.wallet ??
    0;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

function updateWalletUI(){
  const loginBtn = document.getElementById("loginBtn");
  const walletBalShow = document.getElementById("walletBalShow");
  const walletSubTxt = document.getElementById("walletSubTxt");
  if(loginBtn && logged){
    loginBtn.textContent = `Wallet: ${bal} TK`;
  }
  if(walletBalShow){
    walletBalShow.textContent = bal;
  }
  if(walletSubTxt){
    walletSubTxt.textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  }
}

async function fetchBackendBalance(){
  try {
    const res = await fetch(`${BACKEND_URL}/api/balance`);
    const data = await res.json();
    console.log("Balance API response:", data);
    if(res.ok){
      bal = parseBalanceFromResponse(data);
      updateWalletUI();
    }
    return data;
  } catch (err) {
    console.error("Error fetching balance:", err);
    return null;
  }
}

function getOrders(){
  try { return JSON.parse(localStorage.getItem(KEYS.orders) || "[]"); }
  catch { return []; }
}

function setOrders(list){
  localStorage.setItem(KEYS.orders, JSON.stringify(list));
}

function syncBadge(){
  document.getElementById("ordCount").textContent = getOrders().length;
}

function applyAdminSettings(){
  document.getElementById("noticeTxt").textContent =
    localStorage.getItem(KEYS.notice) || "আমাদের সাইটে রাত-দিন ২৪ ঘন্টাই অর্ডার করতে পারবেন। ⚡ ২ সেকেন্ডে ডেলিভারি পাবেন।";

  const colors = JSON.parse(localStorage.getItem(KEYS.colors) || "null");
  if(colors){
    const r = document.documentElement.style;
    if(colors.primary) r.setProperty("--primary", colors.primary);
    if(colors.bg) r.setProperty("--bg", colors.bg);
    if(colors.navy) r.setProperty("--navy", colors.navy);
    if(colors.banner1) r.setProperty("--b1", colors.banner1);
    if(colors.banner2) r.setProperty("--b2", colors.banner2);
  }

  const brand = JSON.parse(localStorage.getItem(KEYS.brand) || "null");
  const logoImg = document.getElementById("customLogoImg");
  if(brand){
    if(brand.name){
      document.getElementById("brandNameTxt").innerHTML = brand.name;
      document.title = brand.name;
    }
    if(brand.subText) document.getElementById("brandSubTxt").textContent = brand.subText;
    if(brand.logoUrl){
      logoImg.src = brand.logoUrl;
      logoImg.classList.remove("hidden");
    } else {
      logoImg.classList.add("hidden");
    }
  }

  const banner = JSON.parse(localStorage.getItem(KEYS.banner) || "null");
  const hero = document.getElementById("heroBanner");
  if(banner){
    if(banner.badge) document.getElementById("bannerBadgeTxt").textContent = banner.badge;
    if(banner.title) document.getElementById("bannerTitleTxt").textContent = banner.title;
    if(banner.subText) document.getElementById("bannerSubTxt").textContent = banner.subText;
    if(banner.imgUrl){
      hero.style.backgroundImage = `url("${banner.imgUrl}")`;
    } else {
      hero.style.backgroundImage = "";
    }
  }

  const links = JSON.parse(localStorage.getItem(KEYS.links) || "null") || {};
  const btns = [];
  if(links.phone) btns.push(`<a href="tel:${links.phone}" class="s-btn"><i class="fa-solid fa-phone"></i> ${links.phone}</a>`);
  if(links.tg) btns.push(`<a href="${links.tg}" target="_blank" class="s-btn"><i class="fa-solid fa-paper-plane"></i> Telegram</a>`);
  if(links.yt) btns.push(`<a href="${links.yt}" target="_blank" class="s-btn"><i class="fa-brands fa-youtube"></i> YouTube</a>`);
  if(links.ig) btns.push(`<a href="${links.ig}" target="_blank" class="s-btn"><i class="fa-brands fa-instagram"></i> Instagram</a>`);
  if(links.tt) btns.push(`<a href="${links.tt}" target="_blank" class="s-btn"><i class="fa-brands fa-tiktok"></i> TikTok</a>`);
  if(links.fb) btns.push(`<a href="${links.fb}" target="_blank" class="s-btn"><i class="fa-brands fa-facebook-f"></i> Facebook</a>`);
  document.getElementById("socialBar").innerHTML = btns.join("");

  const pay = JSON.parse(localStorage.getItem(KEYS.pay) || "null") || {};
  document.getElementById("payNumbersBox").innerHTML = `
    <strong>Send Money / Payment Numbers:</strong><br>
    bKash: <strong>${pay.bkash || "01700000000"}</strong> |
    Nagad: <strong>${pay.nagad || "01800000000"}</strong> |
    Rocket: <strong>${pay.rocket || "01900000000"}</strong>
  `;
}

function init(){
  applyAdminSettings();
  document.getElementById("megaGrid").innerHTML = MEGA.map(m=>`<div class="mega-card" onclick="openCustom('${m[0]}',${m[1]},'${m[3]}')"><div class="mega-top"><i class="fa-solid ${m[2]}" style="font-size:32px;color:#ffd166"></i><b>${m[0]}</b></div><div class="mega-bot">${m[0]}</div></div>`).join("");
  document.getElementById("gamesGrid").innerHTML = Object.entries(DB).map(([k,v])=>`<div class="item-card" onclick="openProd('${k}')"><div class="tile"><span>Ai ডেলিভারি</span><i class="fa-solid fa-gem"></i><span>BD/UID</span></div><p>${v.title}</p></div>`).join("");
  document.getElementById("othersGrid").innerHTML = OTHERS.map(o=>`<div class="item-card" onclick="openCustom('${o[0]}',${o[1]},'${o[3]}')"><div class="tile purple"><span>OFFER</span><i class="fa-solid ${o[2]}"></i><span>TOPUP</span></div><p>${o[0]}</p></div>`).join("");
  document.getElementById("socialGrid").innerHTML = SOCIAL.map(s=>`<div class="item-card" onclick="openCustom('${s[0]}',${s[1]},'${s[3]}')"><div class="tile gold"><span>AD</span><i class="${s[2].includes('fa-brands')?s[2]:'fa-solid '+s[2]}"></i><span>BOOST</span></div><p>${s[0]}</p></div>`).join("");
  syncBadge();
  fetchBackendBalance();
}

function openCustom(title, price, mode="uid"){
  DB.custom = { title, mode, pkgs:[[`1X ${title}`,price],[`2X ${title}`,price*2],[`3X ${title}`,price*3],[`5X ${title}`,price*5]] };
  openProd("custom");
}

function openProd(key){
  cur = DB[key]; selIdx = 0; pendingAcc = "";
  document.getElementById("pTitle").textContent = cur.title;
  document.getElementById("uidBox").classList.toggle("hidden", cur.mode!=="uid");
  document.getElementById("fbBox").classList.toggle("hidden", cur.mode!=="fb");
  document.getElementById("socialBox").classList.toggle("hidden", cur.mode!=="social");
  renderPkgs();
  showView("order");
}

function renderPkgs(){
  document.getElementById("pkgGrid").innerHTML = cur.pkgs.map((p,i)=>`<div class="pkg ${i===selIdx?'active':''}" onclick="pickPkg(${i})"><span>${p[0]}</span><span>${p[1]} TK</span></div>`).join("");
  document.getElementById("needTk").textContent = cur.pkgs[selIdx][1];
}

function pickPkg(i){ selIdx=i; renderPkgs(); }

function goToPaymentPage(){
  if(!cur) return;
  let acc = "";
  if(cur.mode==="uid"){
    acc = document.getElementById("uidInp").value.trim();
  } else if(cur.mode==="fb"){
    const fbId = document.getElementById("fbIdInp").value.trim();
    const fbPass = document.getElementById("fbPassInp").value.trim();
    const fbCode = document.getElementById("fbCodeInp").value.trim();
    acc = fbId ? `${fbId}${fbPass ? " | Pass: " + fbPass : ""}${fbCode ? " | Code: " + fbCode : ""}` : "";
  } else if(cur.mode==="social"){
    const u = document.getElementById("socUserInp").value.trim();
    const url = document.getElementById("socUrlInp").value.trim();
    const note = document.getElementById("socNoteInp").value.trim();
    acc = [u, url, note].filter(Boolean).join(" | ");
  }

  if(!acc){
    toast("আগে Account / UID / Link তথ্য দিন!");
    return;
  }

  pendingAcc = acc;
  const pkg = cur.pkgs[selIdx];
  document.getElementById("checkoutSummary").innerHTML = `
    <strong>Product:</strong> ${cur.title}<br>
    <strong>Package:</strong> ${pkg[0]}<br>
    <strong>Account / UID / Link:</strong> ${pendingAcc}<br>
    <strong>Total Amount:</strong> <span style="color:var(--primary);font-weight:800">${pkg[1]} TK</span>
  `;
  document.getElementById("walletBalShow").textContent = bal;
  document.getElementById("walletPayShow").textContent = pkg[1];
  document.getElementById("walletSubTxt").textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  setPay(payMode);
  showView("payment");
}

function setPay(m){
  payMode = m;
  document.getElementById("optWallet").classList.toggle("active", m==="wallet");
  document.getElementById("optInstant").classList.toggle("active", m==="instant");
  document.getElementById("walletBox").classList.toggle("hidden", m!=="wallet");
  document.getElementById("trxBox").classList.toggle("hidden", m!=="instant");
  updatePayBtn();
}

function updatePayBtn(){
  if(!cur) return;
  const tk = cur.pkgs[selIdx][1];
  document.getElementById("finalPayBtn").textContent = !logged
    ? `Login & Pay ${tk} TK`
    : (payMode==="wallet" ? `Confirm Wallet Payment (${tk} TK)` : `Submit bKash/Nagad/Rocket Payment (${tk} TK)`);
}

async function loginDemo(){
  logged = true;
  await fetchBackendBalance();
  updateWalletUI();
  updatePayBtn();
  toast("লগইন সফল হয়েছে!");
}

async function completePayment(){
  if(!cur || !pendingAcc) return;
  if(!logged){ await loginDemo(); return; }

  const pkg = cur.pkgs[selIdx];
  let methodLabel = "Wallet";
  let orderStatus = "Pending";

  if(payMode==="wallet"){
    if(bal < pkg[1]){ toast("Wallet ব্যালেন্স কম!"); return; }

    toast("B2B সার্ভারের সাথে কানেক্ট হচ্ছে...");
    try {
      const res = await fetch(`${BACKEND_URL}/api/topup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: cur.title,
          package_name: pkg[0],
          amount: pkg[1],
          uid: pendingAcc,
          account: pendingAcc
        })
      });
      const apiRes = await res.json().catch(() => ({}));
      console.log("Topup API response:", apiRes);

      if(!res.ok || apiRes.success === false || apiRes.status === "failed" || apiRes.error){
        toast(apiRes.message || apiRes.error || "Topup API অর্ডার ব্যর্থ হয়েছে!");
        return;
      }

      orderStatus = apiRes.status || "Completed";
      await fetchBackendBalance();
    } catch (err) {
      console.error("Topup request failed:", err);
      toast("ব্যাকএন্ড সার্ভারে সংযোগ করা যাচ্ছে না!");
      return;
    }
  } else {
    const ch = document.getElementById("channelSel").value;
    const trx = document.getElementById("trxInp").value.trim();
    if(!trx){ toast("Sender Number বা TrxID দিন!"); return; }
    methodLabel = `${ch} (${trx})`;
    orderStatus = "Pending";
  }

  const list = getOrders();
  list.unshift({
    id: "ORD" + Math.floor(1000 + Math.random()*9000),
    prod: cur.title,
    pkg: pkg[0],
    tk: pkg[1],
    acc: `${pendingAcc} [${methodLabel}]`,
    st: orderStatus
  });
  setOrders(list);
  syncBadge();
  toast("পেমেন্ট কনফার্ম হয়েছে! হোমে ফিরছি...");
  setTimeout(() => showView("home"), 600);
}

function showView(v){
  ["homeView","orderView","paymentView","ordersView"].forEach(id=>document.getElementById(id).classList.add("hidden"));
  document.getElementById(v+"View").classList.remove("hidden");
  if(v==="home"){
    applyAdminSettings();
    syncBadge();
    fetchBackendBalance();
  }
  if(v==="orders") renderUserOrders();
}

function renderUserOrders(){
  const list = getOrders();
  document.getElementById("userOrders").innerHTML = list.length
    ? `<table><tr><th>ID</th><th>Product</th><th>Package</th><th>Account / Link</th><th>TK</th><th>Status</th></tr>${list.map(o=>`<tr><td>${o.id}</td><td>${o.prod}</td><td>${o.pkg}</td><td>${o.acc}</td><td>${o.tk}</td><td>${o.st}</td></tr>`).join("")}</table>`
    : "<p>কোনো অর্ডার নেই।</p>";
    }L = "https://backbend-1.onrender.com";

const KEYS = {
  notice: "elite_topup_notice",
  orders: "elite_topup_orders",
  brand: "elite_topup_brand",
  banner: "elite_topup_banner",
  colors: "elite_topup_colors",
  links: "elite_topup_links",
  pay: "elite_topup_pay"
};

const DB = {
  idcode: { title:"IDCODE Topup [BD SERVER]", mode:"uid", pkgs:[["25 Diamond",20],["50 Diamond",35],["115 Diamond",79],["240 Diamond",158],["355 Diamond",237],["480 Diamond",316],["610 Diamond",400],["1090 Diamond",716],["Weekly",158],["Monthly",790]] },
  indo: { title:"Indonesia Server [UID]", mode:"uid", pkgs:[["50 Diamonds",65],["140 Diamonds",180],["355 Diamonds",445],["720 Diamonds",890],["Weekly",255],["Monthly",800],["BP card",418]] },
  airdrop: { title:"FF Ingame [Airdrop]", mode:"fb", pkgs:[["Airdrop $0.99",120],["Airdrop $1.50",160],["Airdrop $1.99",240],["Airdrop $2.99",360],["Choose 1st - $0.99",120],["[Indonesia] $0.99",119]] },
  lvlup: { title:"Level Up Pass (BD Server)", mode:"uid", pkgs:[["Lv.6 - BDT 40",40],["Lv.10 - BDT 70",75],["Lv.20 - BDT 70",75],["Lv.30 - BDT 100",105],["Full Pass (1270)",445]] },
  wlite: { title:"Weekly Lite (Bd Server)", mode:"uid", pkgs:[["1X Weekly Lite",40],["2X Weekly Lite",80],["3X Weekly Lite",120],["5X Weekly Lite",200],["10X Weekly Lite",400]] },
  weekly: { title:"Weekly [BD SERVER]", mode:"uid", pkgs:[["1X Weekly",158],["2X Weekly",316],["3X Weekly",474],["5X Weekly",790],["10X Weekly",1580]] },
  monthly: { title:"Monthly [BD SERVER]", mode:"uid", pkgs:[["1X Monthly",790],["2X Monthly",1580],["3X Monthly",2370],["5X Monthly",3950],["10X Monthly",7900]] },
  combo: { title:"Weekly + Monthly [ Offer BD Server ]", mode:"uid", pkgs:[["1X Weekly + 1X Monthly",948],["2X Weekly + 2X Monthly",1896],["3X Weekly + 3X Monthly",2844],["5X Weekly + 5X Monthly",4740]] }
};

const MEGA = [
  ["FF Like",30,"fa-thumbs-up","uid"],
  ["Guild Glory Bot",150,"fa-robot","uid"],
  ["Mystery Box Offer 🎁",99,"fa-gift","uid"],
  ["Game Information Check",10,"fa-gamepad","uid"],
  ["IMO DIAMOND RECHARGE",120,"fa-gem","uid"]
];

const OTHERS = [
  ["EFootball Coin ( Android )",140,"fa-futbol","uid"],
  ["EFootball ( Android ) Offer",120,"fa-trophy","uid"],
  ["PUBG MOBILE",135,"fa-crosshairs","uid"],
  ["FARLIGHT 84",110,"fa-jet-fighter","uid"],
  ["Likee",95,"fa-heart","social"],
  ["Call Of Duty Mobile",130,"fa-shield","uid"]
];

const SOCIAL = [
  ["Tiktok Followers",80,"fa-brands fa-tiktok","social"],
  ["TikTok Video Views",40,"fa-brands fa-tiktok","social"],
  ["TikTok Coin",150,"fa-coins","fb"],
  ["Facebook Followers",90,"fa-brands fa-facebook-f","social"],
  ["Facebook React Post/Photos",50,"fa-thumbs-up","social"],
  ["Facebook Video View",45,"fa-play","social"]
];

let logged=false, bal=0, cur=null, selIdx=0, payMode="wallet", pendingAcc="";

function parseBalanceFromResponse(data){
  if(!data || typeof data !== "object") return 0;
  const raw =
    data.balance ??
    data.wallet ??
    data.amount ??
    data.data?.balance ??
    data.data?.wallet ??
    0;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

function updateWalletUI(){
  const loginBtn = document.getElementById("loginBtn");
  const walletBalShow = document.getElementById("walletBalShow");
  const walletSubTxt = document.getElementById("walletSubTxt");
  if(loginBtn && logged){
    loginBtn.textContent = `Wallet: ${bal} TK`;
  }
  if(walletBalShow){
    walletBalShow.textContent = bal;
  }
  if(walletSubTxt){
    walletSubTxt.textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  }
}

async function fetchBackendBalance(){
  try {
    const res = await fetch(`${BACKEND_URL}/api/balance`);
    const data = await res.json();
    console.log("Balance API response:", data);
    if(res.ok){
      bal = parseBalanceFromResponse(data);
      updateWalletUI();
    }
    return data;
  } catch (err) {
    console.error("Error fetching balance:", err);
    return null;
  }
}

function getOrders(){
  try { return JSON.parse(localStorage.getItem(KEYS.orders) || "[]"); }
  catch { return []; }
}

function setOrders(list){
  localStorage.setItem(KEYS.orders, JSON.stringify(list));
}

function syncBadge(){
  document.getElementById("ordCount").textContent = getOrders().length;
}

function applyAdminSettings(){
  document.getElementById("noticeTxt").textContent =
    localStorage.getItem(KEYS.notice) || "আমাদের সাইটে রাত-দিন ২৪ ঘন্টাই অর্ডার করতে পারবেন। ⚡ ২ সেকেন্ডে ডেলিভারি পাবেন।";

  const colors = JSON.parse(localStorage.getItem(KEYS.colors) || "null");
  if(colors){
    const r = document.documentElement.style;
    if(colors.primary) r.setProperty("--primary", colors.primary);
    if(colors.bg) r.setProperty("--bg", colors.bg);
    if(colors.navy) r.setProperty("--navy", colors.navy);
    if(colors.banner1) r.setProperty("--b1", colors.banner1);
    if(colors.banner2) r.setProperty("--b2", colors.banner2);
  }

  const brand = JSON.parse(localStorage.getItem(KEYS.brand) || "null");
  const logoImg = document.getElementById("customLogoImg");
  if(brand){
    if(brand.name){
      document.getElementById("brandNameTxt").innerHTML = brand.name;
      document.title = brand.name;
    }
    if(brand.subText) document.getElementById("brandSubTxt").textContent = brand.subText;
    if(brand.logoUrl){
      logoImg.src = brand.logoUrl;
      logoImg.classList.remove("hidden");
    } else {
      logoImg.classList.add("hidden");
    }
  }

  const banner = JSON.parse(localStorage.getItem(KEYS.banner) || "null");
  const hero = document.getElementById("heroBanner");
  if(banner){
    if(banner.badge) document.getElementById("bannerBadgeTxt").textContent = banner.badge;
    if(banner.title) document.getElementById("bannerTitleTxt").textContent = banner.title;
    if(banner.subText) document.getElementById("bannerSubTxt").textContent = banner.subText;
    if(banner.imgUrl){
      hero.style.backgroundImage = `url("${banner.imgUrl}")`;
    } else {
      hero.style.backgroundImage = "";
    }
  }

  const links = JSON.parse(localStorage.getItem(KEYS.links) || "null") || {};
  const btns = [];
  if(links.phone) btns.push(`<a href="tel:${links.phone}" class="s-btn"><i class="fa-solid fa-phone"></i> ${links.phone}</a>`);
  if(links.tg) btns.push(`<a href="${links.tg}" target="_blank" class="s-btn"><i class="fa-solid fa-paper-plane"></i> Telegram</a>`);
  if(links.yt) btns.push(`<a href="${links.yt}" target="_blank" class="s-btn"><i class="fa-brands fa-youtube"></i> YouTube</a>`);
  if(links.ig) btns.push(`<a href="${links.ig}" target="_blank" class="s-btn"><i class="fa-brands fa-instagram"></i> Instagram</a>`);
  if(links.tt) btns.push(`<a href="${links.tt}" target="_blank" class="s-btn"><i class="fa-brands fa-tiktok"></i> TikTok</a>`);
  if(links.fb) btns.push(`<a href="${links.fb}" target="_blank" class="s-btn"><i class="fa-brands fa-facebook-f"></i> Facebook</a>`);
  document.getElementById("socialBar").innerHTML = btns.join("");

  const pay = JSON.parse(localStorage.getItem(KEYS.pay) || "null") || {};
  document.getElementById("payNumbersBox").innerHTML = `
    <strong>Send Money / Payment Numbers:</strong><br>
    bKash: <strong>${pay.bkash || "01700000000"}</strong> |
    Nagad: <strong>${pay.nagad || "01800000000"}</strong> |
    Rocket: <strong>${pay.rocket || "01900000000"}</strong>
  `;
}

function init(){
  applyAdminSettings();
  document.getElementById("megaGrid").innerHTML = MEGA.map(m=>`<div class="mega-card" onclick="openCustom('${m[0]}',${m[1]},'${m[3]}')"><div class="mega-top"><i class="fa-solid ${m[2]}" style="font-size:32px;color:#ffd166"></i><b>${m[0]}</b></div><div class="mega-bot">${m[0]}</div></div>`).join("");
  document.getElementById("gamesGrid").innerHTML = Object.entries(DB).map(([k,v])=>`<div class="item-card" onclick="openProd('${k}')"><div class="tile"><span>Ai ডেলিভারি</span><i class="fa-solid fa-gem"></i><span>BD/UID</span></div><p>${v.title}</p></div>`).join("");
  document.getElementById("othersGrid").innerHTML = OTHERS.map(o=>`<div class="item-card" onclick="openCustom('${o[0]}',${o[1]},'${o[3]}')"><div class="tile purple"><span>OFFER</span><i class="fa-solid ${o[2]}"></i><span>TOPUP</span></div><p>${o[0]}</p></div>`).join("");
  document.getElementById("socialGrid").innerHTML = SOCIAL.map(s=>`<div class="item-card" onclick="openCustom('${s[0]}',${s[1]},'${s[3]}')"><div class="tile gold"><span>AD</span><i class="${s[2].includes('fa-brands')?s[2]:'fa-solid '+s[2]}"></i><span>BOOST</span></div><p>${s[0]}</p></div>`).join("");
  syncBadge();
  fetchBackendBalance();
}

function openCustom(title, price, mode="uid"){
  DB.custom = { title, mode, pkgs:[[`1X ${title}`,price],[`2X ${title}`,price*2],[`3X ${title}`,price*3],[`5X ${title}`,price*5]] };
  openProd("custom");
}

function openProd(key){
  cur = DB[key]; selIdx = 0; pendingAcc = "";
  document.getElementById("pTitle").textContent = cur.title;
  document.getElementById("uidBox").classList.toggle("hidden", cur.mode!=="uid");
  document.getElementById("fbBox").classList.toggle("hidden", cur.mode!=="fb");
  document.getElementById("socialBox").classList.toggle("hidden", cur.mode!=="social");
  renderPkgs();
  showView("order");
}

function renderPkgs(){
  document.getElementById("pkgGrid").innerHTML = cur.pkgs.map((p,i)=>`<div class="pkg ${i===selIdx?'active':''}" onclick="pickPkg(${i})"><span>${p[0]}</span><span>${p[1]} TK</span></div>`).join("");
  document.getElementById("needTk").textContent = cur.pkgs[selIdx][1];
}

function pickPkg(i){ selIdx=i; renderPkgs(); }

function goToPaymentPage(){
  if(!cur) return;
  let acc = "";
  if(cur.mode==="uid"){
    acc = document.getElementById("uidInp").value.trim();
  } else if(cur.mode==="fb"){
    const fbId = document.getElementById("fbIdInp").value.trim();
    const fbPass = document.getElementById("fbPassInp").value.trim();
    const fbCode = document.getElementById("fbCodeInp").value.trim();
    acc = fbId ? `${fbId}${fbPass ? " | Pass: " + fbPass : ""}${fbCode ? " | Code: " + fbCode : ""}` : "";
  } else if(cur.mode==="social"){
    const u = document.getElementById("socUserInp").value.trim();
    const url = document.getElementById("socUrlInp").value.trim();
    const note = document.getElementById("socNoteInp").value.trim();
    acc = [u, url, note].filter(Boolean).join(" | ");
  }

  if(!acc){
    toast("আগে Account / UID / Link তথ্য দিন!");
    return;
  }

  pendingAcc = acc;
  const pkg = cur.pkgs[selIdx];
  document.getElementById("checkoutSummary").innerHTML = `
    <strong>Product:</strong> ${cur.title}<br>
    <strong>Package:</strong> ${pkg[0]}<br>
    <strong>Account / UID / Link:</strong> ${pendingAcc}<br>
    <strong>Total Amount:</strong> <span style="color:var(--primary);font-weight:800">${pkg[1]} TK</span>
  `;
  document.getElementById("walletBalShow").textContent = bal;
  document.getElementById("walletPayShow").textContent = pkg[1];
  document.getElementById("walletSubTxt").textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  setPay(payMode);
  showView("payment");
}

function setPay(m){
  payMode = m;
  document.getElementById("optWallet").classList.toggle("active", m==="wallet");
  document.getElementById("optInstant").classList.toggle("active", m==="instant");
  document.getElementById("walletBox").classList.toggle("hidden", m!=="wallet");
  document.getElementById("trxBox").classList.toggle("hidden", m!=="instant");
  updatePayBtn();
}

function updatePayBtn(){
  if(!cur) return;
  const tk = cur.pkgs[selIdx][1];
  document.getElementById("finalPayBtn").textContent = !logged
    ? `Login & Pay ${tk} TK`
    : (payMode==="wallet" ? `Confirm Wallet Payment (${tk} TK)` : `Submit bKash/Nagad/Rocket Payment (${tk} TK)`);
}

async function loginDemo(){
  logged = true;
  await fetchBackendBalance();
  updateWalletUI();
  updatePayBtn();
  toast("লগইন সফল হয়েছে!");
}

async function completePayment(){
  if(!cur || !pendingAcc) return;
  if(!logged){ await loginDemo(); return; }

  const pkg = cur.pkgs[selIdx];
  let methodLabel = "Wallet";
  let orderStatus = "Pending";

  if(payMode==="wallet"){
    if(bal < pkg[1]){ toast("Wallet ব্যালেন্স কম!"); return; }

    toast("B2B সার্ভারের সাথে কানেক্ট হচ্ছে...");
    try {
      const res = await fetch(`${BACKEND_URL}/api/topup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: cur.title,
          package_name: pkg[0],
          amount: pkg[1],
          uid: pendingAcc,
          account: pendingAcc
        })
      });
      const apiRes = await res.json().catch(() => ({}));
      console.log("Topup API response:", apiRes);

      if(!res.ok || apiRes.success === false || apiRes.status === "failed" || apiRes.error){
        toast(apiRes.message || apiRes.error || "Topup API অর্ডার ব্যর্থ হয়েছে!");
        return;
      }

      orderStatus = apiRes.status || "Completed";
      await fetchBackendBalance();
    } catch (err) {
      console.error("Topup request failed:", err);
      toast("ব্যাকএন্ড সার্ভারে সংযোগ করা যাচ্ছে না!");
      return;
    }
  } else {
    const ch = document.getElementById("channelSel").value;
    const trx = document.getElementById("trxInp").value.trim();
    if(!trx){ toast("Sender Number বা TrxID দিন!"); return; }
    methodLabel = `${ch} (${trx})`;
    orderStatus = "Pending";
  }

  const list = getOrders();
  list.unshift({
    id: "ORD" + Math.floor(1000 + Math.random()*9000),
    prod: cur.title,
    pkg: pkg[0],
    tk: pkg[1],
    acc: `${pendingAcc} [${methodLabel}]`,
    st: orderStatus
  });
  setOrders(list);
  syncBadge();
  toast("পেমেন্ট কনফার্ম হয়েছে! হোমে ফিরছি...");
  setTimeout(() => showView("home"), 600);
}

function showView(v){
  ["homeView","orderView","paymentView","ordersView"].forEach(id=>document.getElementById(id).classList.add("hidden"));
  document.getElementById(v+"View").classList.remove("hidden");
  if(v==="home"){
    applyAdminSettings();
    syncBadge();
    fetchBackendBalance();
  }
  if(v==="orders") renderUserOrders();
}

function renderUserOrders(){
  const list = getOrders();
  document.getElementById("userOrders").innerHTML = list.length
    ? `<table><tr><th>ID</th><th>Product</th><th>Package</th><th>Account / Link</th><th>TK</th><th>Status</th></tr>${list.map(o=>`<tr><td>${o.id}</td><td>${o.prod}</td><td>${o.pkg}</td><td>${o.acc}</td><td>${o.tk}</td><td>${o.st}</td></tr>`).join("")}</table>`
    : "<p>কোনো অর্ডার নেই।</p>";
    }L = "https://backbend-1.onrender.com";

const KEYS = {
  notice: "elite_topup_notice",
  orders: "elite_topup_orders",
  brand: "elite_topup_brand",
  banner: "elite_topup_banner",
  colors: "elite_topup_colors",
  links: "elite_topup_links",
  pay: "elite_topup_pay"
};

const DB = {
  idcode: { title:"IDCODE Topup [BD SERVER]", mode:"uid", pkgs:[["25 Diamond",20],["50 Diamond",35],["115 Diamond",79],["240 Diamond",158],["355 Diamond",237],["480 Diamond",316],["610 Diamond",400],["1090 Diamond",716],["Weekly",158],["Monthly",790]] },
  indo: { title:"Indonesia Server [UID]", mode:"uid", pkgs:[["50 Diamonds",65],["140 Diamonds",180],["355 Diamonds",445],["720 Diamonds",890],["Weekly",255],["Monthly",800],["BP card",418]] },
  airdrop: { title:"FF Ingame [Airdrop]", mode:"fb", pkgs:[["Airdrop $0.99",120],["Airdrop $1.50",160],["Airdrop $1.99",240],["Airdrop $2.99",360],["Choose 1st - $0.99",120],["[Indonesia] $0.99",119]] },
  lvlup: { title:"Level Up Pass (BD Server)", mode:"uid", pkgs:[["Lv.6 - BDT 40",40],["Lv.10 - BDT 70",75],["Lv.20 - BDT 70",75],["Lv.30 - BDT 100",105],["Full Pass (1270)",445]] },
  wlite: { title:"Weekly Lite (Bd Server)", mode:"uid", pkgs:[["1X Weekly Lite",40],["2X Weekly Lite",80],["3X Weekly Lite",120],["5X Weekly Lite",200],["10X Weekly Lite",400]] },
  weekly: { title:"Weekly [BD SERVER]", mode:"uid", pkgs:[["1X Weekly",158],["2X Weekly",316],["3X Weekly",474],["5X Weekly",790],["10X Weekly",1580]] },
  monthly: { title:"Monthly [BD SERVER]", mode:"uid", pkgs:[["1X Monthly",790],["2X Monthly",1580],["3X Monthly",2370],["5X Monthly",3950],["10X Monthly",7900]] },
  combo: { title:"Weekly + Monthly [ Offer BD Server ]", mode:"uid", pkgs:[["1X Weekly + 1X Monthly",948],["2X Weekly + 2X Monthly",1896],["3X Weekly + 3X Monthly",2844],["5X Weekly + 5X Monthly",4740]] }
};

const MEGA = [
  ["FF Like",30,"fa-thumbs-up","uid"],
  ["Guild Glory Bot",150,"fa-robot","uid"],
  ["Mystery Box Offer 🎁",99,"fa-gift","uid"],
  ["Game Information Check",10,"fa-gamepad","uid"],
  ["IMO DIAMOND RECHARGE",120,"fa-gem","uid"]
];

const OTHERS = [
  ["EFootball Coin ( Android )",140,"fa-futbol","uid"],
  ["EFootball ( Android ) Offer",120,"fa-trophy","uid"],
  ["PUBG MOBILE",135,"fa-crosshairs","uid"],
  ["FARLIGHT 84",110,"fa-jet-fighter","uid"],
  ["Likee",95,"fa-heart","social"],
  ["Call Of Duty Mobile",130,"fa-shield","uid"]
];

const SOCIAL = [
  ["Tiktok Followers",80,"fa-brands fa-tiktok","social"],
  ["TikTok Video Views",40,"fa-brands fa-tiktok","social"],
  ["TikTok Coin",150,"fa-coins","fb"],
  ["Facebook Followers",90,"fa-brands fa-facebook-f","social"],
  ["Facebook React Post/Photos",50,"fa-thumbs-up","social"],
  ["Facebook Video View",45,"fa-play","social"]
];

let logged=false, bal=0, cur=null, selIdx=0, payMode="wallet", pendingAcc="";

function parseBalanceFromResponse(data){
  if(!data || typeof data !== "object") return 0;
  const raw =
    data.balance ??
    data.wallet ??
    data.amount ??
    data.data?.balance ??
    data.data?.wallet ??
    0;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

function updateWalletUI(){
  const loginBtn = document.getElementById("loginBtn");
  const walletBalShow = document.getElementById("walletBalShow");
  const walletSubTxt = document.getElementById("walletSubTxt");
  if(loginBtn && logged){
    loginBtn.textContent = `Wallet: ${bal} TK`;
  }
  if(walletBalShow){
    walletBalShow.textContent = bal;
  }
  if(walletSubTxt){
    walletSubTxt.textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  }
}

async function fetchBackendBalance(){
  try {
    const res = await fetch(`${BACKEND_URL}/api/balance`);
    const data = await res.json();
    console.log("Balance API response:", data);
    if(res.ok){
      bal = parseBalanceFromResponse(data);
      updateWalletUI();
    }
    return data;
  } catch (err) {
    console.error("Error fetching balance:", err);
    return null;
  }
}

function getOrders(){
  try { return JSON.parse(localStorage.getItem(KEYS.orders) || "[]"); }
  catch { return []; }
}

function setOrders(list){
  localStorage.setItem(KEYS.orders, JSON.stringify(list));
}

function syncBadge(){
  document.getElementById("ordCount").textContent = getOrders().length;
}

function applyAdminSettings(){
  document.getElementById("noticeTxt").textContent =
    localStorage.getItem(KEYS.notice) || "আমাদের সাইটে রাত-দিন ২৪ ঘন্টাই অর্ডার করতে পারবেন। ⚡ ২ সেকেন্ডে ডেলিভারি পাবেন।";

  const colors = JSON.parse(localStorage.getItem(KEYS.colors) || "null");
  if(colors){
    const r = document.documentElement.style;
    if(colors.primary) r.setProperty("--primary", colors.primary);
    if(colors.bg) r.setProperty("--bg", colors.bg);
    if(colors.navy) r.setProperty("--navy", colors.navy);
    if(colors.banner1) r.setProperty("--b1", colors.banner1);
    if(colors.banner2) r.setProperty("--b2", colors.banner2);
  }

  const brand = JSON.parse(localStorage.getItem(KEYS.brand) || "null");
  const logoImg = document.getElementById("customLogoImg");
  if(brand){
    if(brand.name){
      document.getElementById("brandNameTxt").innerHTML = brand.name;
      document.title = brand.name;
    }
    if(brand.subText) document.getElementById("brandSubTxt").textContent = brand.subText;
    if(brand.logoUrl){
      logoImg.src = brand.logoUrl;
      logoImg.classList.remove("hidden");
    } else {
      logoImg.classList.add("hidden");
    }
  }

  const banner = JSON.parse(localStorage.getItem(KEYS.banner) || "null");
  const hero = document.getElementById("heroBanner");
  if(banner){
    if(banner.badge) document.getElementById("bannerBadgeTxt").textContent = banner.badge;
    if(banner.title) document.getElementById("bannerTitleTxt").textContent = banner.title;
    if(banner.subText) document.getElementById("bannerSubTxt").textContent = banner.subText;
    if(banner.imgUrl){
      hero.style.backgroundImage = `url("${banner.imgUrl}")`;
    } else {
      hero.style.backgroundImage = "";
    }
  }

  const links = JSON.parse(localStorage.getItem(KEYS.links) || "null") || {};
  const btns = [];
  if(links.phone) btns.push(`<a href="tel:${links.phone}" class="s-btn"><i class="fa-solid fa-phone"></i> ${links.phone}</a>`);
  if(links.tg) btns.push(`<a href="${links.tg}" target="_blank" class="s-btn"><i class="fa-solid fa-paper-plane"></i> Telegram</a>`);
  if(links.yt) btns.push(`<a href="${links.yt}" target="_blank" class="s-btn"><i class="fa-brands fa-youtube"></i> YouTube</a>`);
  if(links.ig) btns.push(`<a href="${links.ig}" target="_blank" class="s-btn"><i class="fa-brands fa-instagram"></i> Instagram</a>`);
  if(links.tt) btns.push(`<a href="${links.tt}" target="_blank" class="s-btn"><i class="fa-brands fa-tiktok"></i> TikTok</a>`);
  if(links.fb) btns.push(`<a href="${links.fb}" target="_blank" class="s-btn"><i class="fa-brands fa-facebook-f"></i> Facebook</a>`);
  document.getElementById("socialBar").innerHTML = btns.join("");

  const pay = JSON.parse(localStorage.getItem(KEYS.pay) || "null") || {};
  document.getElementById("payNumbersBox").innerHTML = `
    <strong>Send Money / Payment Numbers:</strong><br>
    bKash: <strong>${pay.bkash || "01700000000"}</strong> |
    Nagad: <strong>${pay.nagad || "01800000000"}</strong> |
    Rocket: <strong>${pay.rocket || "01900000000"}</strong>
  `;
}

function init(){
  applyAdminSettings();
  document.getElementById("megaGrid").innerHTML = MEGA.map(m=>`<div class="mega-card" onclick="openCustom('${m[0]}',${m[1]},'${m[3]}')"><div class="mega-top"><i class="fa-solid ${m[2]}" style="font-size:32px;color:#ffd166"></i><b>${m[0]}</b></div><div class="mega-bot">${m[0]}</div></div>`).join("");
  document.getElementById("gamesGrid").innerHTML = Object.entries(DB).map(([k,v])=>`<div class="item-card" onclick="openProd('${k}')"><div class="tile"><span>Ai ডেলিভারি</span><i class="fa-solid fa-gem"></i><span>BD/UID</span></div><p>${v.title}</p></div>`).join("");
  document.getElementById("othersGrid").innerHTML = OTHERS.map(o=>`<div class="item-card" onclick="openCustom('${o[0]}',${o[1]},'${o[3]}')"><div class="tile purple"><span>OFFER</span><i class="fa-solid ${o[2]}"></i><span>TOPUP</span></div><p>${o[0]}</p></div>`).join("");
  document.getElementById("socialGrid").innerHTML = SOCIAL.map(s=>`<div class="item-card" onclick="openCustom('${s[0]}',${s[1]},'${s[3]}')"><div class="tile gold"><span>AD</span><i class="${s[2].includes('fa-brands')?s[2]:'fa-solid '+s[2]}"></i><span>BOOST</span></div><p>${s[0]}</p></div>`).join("");
  syncBadge();
  fetchBackendBalance();
}

function openCustom(title, price, mode="uid"){
  DB.custom = { title, mode, pkgs:[[`1X ${title}`,price],[`2X ${title}`,price*2],[`3X ${title}`,price*3],[`5X ${title}`,price*5]] };
  openProd("custom");
}

function openProd(key){
  cur = DB[key]; selIdx = 0; pendingAcc = "";
  document.getElementById("pTitle").textContent = cur.title;
  document.getElementById("uidBox").classList.toggle("hidden", cur.mode!=="uid");
  document.getElementById("fbBox").classList.toggle("hidden", cur.mode!=="fb");
  document.getElementById("socialBox").classList.toggle("hidden", cur.mode!=="social");
  renderPkgs();
  showView("order");
}

function renderPkgs(){
  document.getElementById("pkgGrid").innerHTML = cur.pkgs.map((p,i)=>`<div class="pkg ${i===selIdx?'active':''}" onclick="pickPkg(${i})"><span>${p[0]}</span><span>${p[1]} TK</span></div>`).join("");
  document.getElementById("needTk").textContent = cur.pkgs[selIdx][1];
}

function pickPkg(i){ selIdx=i; renderPkgs(); }

function goToPaymentPage(){
  if(!cur) return;
  let acc = "";
  if(cur.mode==="uid"){
    acc = document.getElementById("uidInp").value.trim();
  } else if(cur.mode==="fb"){
    const fbId = document.getElementById("fbIdInp").value.trim();
    const fbPass = document.getElementById("fbPassInp").value.trim();
    const fbCode = document.getElementById("fbCodeInp").value.trim();
    acc = fbId ? `${fbId}${fbPass ? " | Pass: " + fbPass : ""}${fbCode ? " | Code: " + fbCode : ""}` : "";
  } else if(cur.mode==="social"){
    const u = document.getElementById("socUserInp").value.trim();
    const url = document.getElementById("socUrlInp").value.trim();
    const note = document.getElementById("socNoteInp").value.trim();
    acc = [u, url, note].filter(Boolean).join(" | ");
  }

  if(!acc){
    toast("আগে Account / UID / Link তথ্য দিন!");
    return;
  }

  pendingAcc = acc;
  const pkg = cur.pkgs[selIdx];
  document.getElementById("checkoutSummary").innerHTML = `
    <strong>Product:</strong> ${cur.title}<br>
    <strong>Package:</strong> ${pkg[0]}<br>
    <strong>Account / UID / Link:</strong> ${pendingAcc}<br>
    <strong>Total Amount:</strong> <span style="color:var(--primary);font-weight:800">${pkg[1]} TK</span>
  `;
  document.getElementById("walletBalShow").textContent = bal;
  document.getElementById("walletPayShow").textContent = pkg[1];
  document.getElementById("walletSubTxt").textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  setPay(payMode);
  showView("payment");
}

function setPay(m){
  payMode = m;
  document.getElementById("optWallet").classList.toggle("active", m==="wallet");
  document.getElementById("optInstant").classList.toggle("active", m==="instant");
  document.getElementById("walletBox").classList.toggle("hidden", m!=="wallet");
  document.getElementById("trxBox").classList.toggle("hidden", m!=="instant");
  updatePayBtn();
}

function updatePayBtn(){
  if(!cur) return;
  const tk = cur.pkgs[selIdx][1];
  document.getElementById("finalPayBtn").textContent = !logged
    ? `Login & Pay ${tk} TK`
    : (payMode==="wallet" ? `Confirm Wallet Payment (${tk} TK)` : `Submit bKash/Nagad/Rocket Payment (${tk} TK)`);
}

async function loginDemo(){
  logged = true;
  await fetchBackendBalance();
  updateWalletUI();
  updatePayBtn();
  toast("লগইন সফল হয়েছে!");
}

async function completePayment(){
  if(!cur || !pendingAcc) return;
  if(!logged){ await loginDemo(); return; }

  const pkg = cur.pkgs[selIdx];
  let methodLabel = "Wallet";
  let orderStatus = "Pending";

  if(payMode==="wallet"){
    if(bal < pkg[1]){ toast("Wallet ব্যালেন্স কম!"); return; }

    toast("B2B সার্ভারের সাথে কানেক্ট হচ্ছে...");
    try {
      const res = await fetch(`${BACKEND_URL}/api/topup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: cur.title,
          package_name: pkg[0],
          amount: pkg[1],
          uid: pendingAcc,
          account: pendingAcc
        })
      });
      const apiRes = await res.json().catch(() => ({}));
      console.log("Topup API response:", apiRes);

      if(!res.ok || apiRes.success === false || apiRes.status === "failed" || apiRes.error){
        toast(apiRes.message || apiRes.error || "Topup API অর্ডার ব্যর্থ হয়েছে!");
        return;
      }

      orderStatus = apiRes.status || "Completed";
      await fetchBackendBalance();
    } catch (err) {
      console.error("Topup request failed:", err);
      toast("ব্যাকএন্ড সার্ভারে সংযোগ করা যাচ্ছে না!");
      return;
    }
  } else {
    const ch = document.getElementById("channelSel").value;
    const trx = document.getElementById("trxInp").value.trim();
    if(!trx){ toast("Sender Number বা TrxID দিন!"); return; }
    methodLabel = `${ch} (${trx})`;
    orderStatus = "Pending";
  }

  const list = getOrders();
  list.unshift({
    id: "ORD" + Math.floor(1000 + Math.random()*9000),
    prod: cur.title,
    pkg: pkg[0],
    tk: pkg[1],
    acc: `${pendingAcc} [${methodLabel}]`,
    st: orderStatus
  });
  setOrders(list);
  syncBadge();
  toast("পেমেন্ট কনফার্ম হয়েছে! হোমে ফিরছি...");
  setTimeout(() => showView("home"), 600);
}

function showView(v){
  ["homeView","orderView","paymentView","ordersView"].forEach(id=>document.getElementById(id).classList.add("hidden"));
  document.getElementById(v+"View").classList.remove("hidden");
  if(v==="home"){
    applyAdminSettings();
    syncBadge();
    fetchBackendBalance();
  }
  if(v==="orders") renderUserOrders();
}

function renderUserOrders(){
  const list = getOrders();
  document.getElementById("userOrders").innerHTML = list.length
    ? `<table><tr><th>ID</th><th>Product</th><th>Package</th><th>Account / Link</th><th>TK</th><th>Status</th></tr>${list.map(o=>`<tr><td>${o.id}</td><td>${o.prod}</td><td>${o.pkg}</td><td>${o.acc}</td><td>${o.tk}</td><td>${o.st}</td></tr>`).join("")}</table>`
    : "<p>কোনো অর্ডার নেই।</p>";
    }L = "https://backbend-1.onrender.com";

const KEYS = {
  notice: "elite_topup_notice",
  orders: "elite_topup_orders",
  brand: "elite_topup_brand",
  banner: "elite_topup_banner",
  colors: "elite_topup_colors",
  links: "elite_topup_links",
  pay: "elite_topup_pay"
};

const DB = {
  idcode: { title:"IDCODE Topup [BD SERVER]", mode:"uid", pkgs:[["25 Diamond",20],["50 Diamond",35],["115 Diamond",79],["240 Diamond",158],["355 Diamond",237],["480 Diamond",316],["610 Diamond",400],["1090 Diamond",716],["Weekly",158],["Monthly",790]] },
  indo: { title:"Indonesia Server [UID]", mode:"uid", pkgs:[["50 Diamonds",65],["140 Diamonds",180],["355 Diamonds",445],["720 Diamonds",890],["Weekly",255],["Monthly",800],["BP card",418]] },
  airdrop: { title:"FF Ingame [Airdrop]", mode:"fb", pkgs:[["Airdrop $0.99",120],["Airdrop $1.50",160],["Airdrop $1.99",240],["Airdrop $2.99",360],["Choose 1st - $0.99",120],["[Indonesia] $0.99",119]] },
  lvlup: { title:"Level Up Pass (BD Server)", mode:"uid", pkgs:[["Lv.6 - BDT 40",40],["Lv.10 - BDT 70",75],["Lv.20 - BDT 70",75],["Lv.30 - BDT 100",105],["Full Pass (1270)",445]] },
  wlite: { title:"Weekly Lite (Bd Server)", mode:"uid", pkgs:[["1X Weekly Lite",40],["2X Weekly Lite",80],["3X Weekly Lite",120],["5X Weekly Lite",200],["10X Weekly Lite",400]] },
  weekly: { title:"Weekly [BD SERVER]", mode:"uid", pkgs:[["1X Weekly",158],["2X Weekly",316],["3X Weekly",474],["5X Weekly",790],["10X Weekly",1580]] },
  monthly: { title:"Monthly [BD SERVER]", mode:"uid", pkgs:[["1X Monthly",790],["2X Monthly",1580],["3X Monthly",2370],["5X Monthly",3950],["10X Monthly",7900]] },
  combo: { title:"Weekly + Monthly [ Offer BD Server ]", mode:"uid", pkgs:[["1X Weekly + 1X Monthly",948],["2X Weekly + 2X Monthly",1896],["3X Weekly + 3X Monthly",2844],["5X Weekly + 5X Monthly",4740]] }
};

const MEGA = [
  ["FF Like",30,"fa-thumbs-up","uid"],
  ["Guild Glory Bot",150,"fa-robot","uid"],
  ["Mystery Box Offer 🎁",99,"fa-gift","uid"],
  ["Game Information Check",10,"fa-gamepad","uid"],
  ["IMO DIAMOND RECHARGE",120,"fa-gem","uid"]
];

const OTHERS = [
  ["EFootball Coin ( Android )",140,"fa-futbol","uid"],
  ["EFootball ( Android ) Offer",120,"fa-trophy","uid"],
  ["PUBG MOBILE",135,"fa-crosshairs","uid"],
  ["FARLIGHT 84",110,"fa-jet-fighter","uid"],
  ["Likee",95,"fa-heart","social"],
  ["Call Of Duty Mobile",130,"fa-shield","uid"]
];

const SOCIAL = [
  ["Tiktok Followers",80,"fa-brands fa-tiktok","social"],
  ["TikTok Video Views",40,"fa-brands fa-tiktok","social"],
  ["TikTok Coin",150,"fa-coins","fb"],
  ["Facebook Followers",90,"fa-brands fa-facebook-f","social"],
  ["Facebook React Post/Photos",50,"fa-thumbs-up","social"],
  ["Facebook Video View",45,"fa-play","social"]
];

let logged=false, bal=0, cur=null, selIdx=0, payMode="wallet", pendingAcc="";

function parseBalanceFromResponse(data){
  if(!data || typeof data !== "object") return 0;
  const raw =
    data.balance ??
    data.wallet ??
    data.amount ??
    data.data?.balance ??
    data.data?.wallet ??
    0;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

function updateWalletUI(){
  const loginBtn = document.getElementById("loginBtn");
  const walletBalShow = document.getElementById("walletBalShow");
  const walletSubTxt = document.getElementById("walletSubTxt");
  if(loginBtn && logged){
    loginBtn.textContent = `Wallet: ${bal} TK`;
  }
  if(walletBalShow){
    walletBalShow.textContent = bal;
  }
  if(walletSubTxt){
    walletSubTxt.textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  }
}

async function fetchBackendBalance(){
  try {
    const res = await fetch(`${BACKEND_URL}/api/balance`);
    const data = await res.json();
    console.log("Balance API response:", data);
    if(res.ok){
      bal = parseBalanceFromResponse(data);
      updateWalletUI();
    }
    return data;
  } catch (err) {
    console.error("Error fetching balance:", err);
    return null;
  }
}

function getOrders(){
  try { return JSON.parse(localStorage.getItem(KEYS.orders) || "[]"); }
  catch { return []; }
}

function setOrders(list){
  localStorage.setItem(KEYS.orders, JSON.stringify(list));
}

function syncBadge(){
  document.getElementById("ordCount").textContent = getOrders().length;
}

function applyAdminSettings(){
  document.getElementById("noticeTxt").textContent =
    localStorage.getItem(KEYS.notice) || "আমাদের সাইটে রাত-দিন ২৪ ঘন্টাই অর্ডার করতে পারবেন। ⚡ ২ সেকেন্ডে ডেলিভারি পাবেন।";

  const colors = JSON.parse(localStorage.getItem(KEYS.colors) || "null");
  if(colors){
    const r = document.documentElement.style;
    if(colors.primary) r.setProperty("--primary", colors.primary);
    if(colors.bg) r.setProperty("--bg", colors.bg);
    if(colors.navy) r.setProperty("--navy", colors.navy);
    if(colors.banner1) r.setProperty("--b1", colors.banner1);
    if(colors.banner2) r.setProperty("--b2", colors.banner2);
  }

  const brand = JSON.parse(localStorage.getItem(KEYS.brand) || "null");
  const logoImg = document.getElementById("customLogoImg");
  if(brand){
    if(brand.name){
      document.getElementById("brandNameTxt").innerHTML = brand.name;
      document.title = brand.name;
    }
    if(brand.subText) document.getElementById("brandSubTxt").textContent = brand.subText;
    if(brand.logoUrl){
      logoImg.src = brand.logoUrl;
      logoImg.classList.remove("hidden");
    } else {
      logoImg.classList.add("hidden");
    }
  }

  const banner = JSON.parse(localStorage.getItem(KEYS.banner) || "null");
  const hero = document.getElementById("heroBanner");
  if(banner){
    if(banner.badge) document.getElementById("bannerBadgeTxt").textContent = banner.badge;
    if(banner.title) document.getElementById("bannerTitleTxt").textContent = banner.title;
    if(banner.subText) document.getElementById("bannerSubTxt").textContent = banner.subText;
    if(banner.imgUrl){
      hero.style.backgroundImage = `url("${banner.imgUrl}")`;
    } else {
      hero.style.backgroundImage = "";
    }
  }

  const links = JSON.parse(localStorage.getItem(KEYS.links) || "null") || {};
  const btns = [];
  if(links.phone) btns.push(`<a href="tel:${links.phone}" class="s-btn"><i class="fa-solid fa-phone"></i> ${links.phone}</a>`);
  if(links.tg) btns.push(`<a href="${links.tg}" target="_blank" class="s-btn"><i class="fa-solid fa-paper-plane"></i> Telegram</a>`);
  if(links.yt) btns.push(`<a href="${links.yt}" target="_blank" class="s-btn"><i class="fa-brands fa-youtube"></i> YouTube</a>`);
  if(links.ig) btns.push(`<a href="${links.ig}" target="_blank" class="s-btn"><i class="fa-brands fa-instagram"></i> Instagram</a>`);
  if(links.tt) btns.push(`<a href="${links.tt}" target="_blank" class="s-btn"><i class="fa-brands fa-tiktok"></i> TikTok</a>`);
  if(links.fb) btns.push(`<a href="${links.fb}" target="_blank" class="s-btn"><i class="fa-brands fa-facebook-f"></i> Facebook</a>`);
  document.getElementById("socialBar").innerHTML = btns.join("");

  const pay = JSON.parse(localStorage.getItem(KEYS.pay) || "null") || {};
  document.getElementById("payNumbersBox").innerHTML = `
    <strong>Send Money / Payment Numbers:</strong><br>
    bKash: <strong>${pay.bkash || "01700000000"}</strong> |
    Nagad: <strong>${pay.nagad || "01800000000"}</strong> |
    Rocket: <strong>${pay.rocket || "01900000000"}</strong>
  `;
}

function init(){
  applyAdminSettings();
  document.getElementById("megaGrid").innerHTML = MEGA.map(m=>`<div class="mega-card" onclick="openCustom('${m[0]}',${m[1]},'${m[3]}')"><div class="mega-top"><i class="fa-solid ${m[2]}" style="font-size:32px;color:#ffd166"></i><b>${m[0]}</b></div><div class="mega-bot">${m[0]}</div></div>`).join("");
  document.getElementById("gamesGrid").innerHTML = Object.entries(DB).map(([k,v])=>`<div class="item-card" onclick="openProd('${k}')"><div class="tile"><span>Ai ডেলিভারি</span><i class="fa-solid fa-gem"></i><span>BD/UID</span></div><p>${v.title}</p></div>`).join("");
  document.getElementById("othersGrid").innerHTML = OTHERS.map(o=>`<div class="item-card" onclick="openCustom('${o[0]}',${o[1]},'${o[3]}')"><div class="tile purple"><span>OFFER</span><i class="fa-solid ${o[2]}"></i><span>TOPUP</span></div><p>${o[0]}</p></div>`).join("");
  document.getElementById("socialGrid").innerHTML = SOCIAL.map(s=>`<div class="item-card" onclick="openCustom('${s[0]}',${s[1]},'${s[3]}')"><div class="tile gold"><span>AD</span><i class="${s[2].includes('fa-brands')?s[2]:'fa-solid '+s[2]}"></i><span>BOOST</span></div><p>${s[0]}</p></div>`).join("");
  syncBadge();
  fetchBackendBalance();
}

function openCustom(title, price, mode="uid"){
  DB.custom = { title, mode, pkgs:[[`1X ${title}`,price],[`2X ${title}`,price*2],[`3X ${title}`,price*3],[`5X ${title}`,price*5]] };
  openProd("custom");
}

function openProd(key){
  cur = DB[key]; selIdx = 0; pendingAcc = "";
  document.getElementById("pTitle").textContent = cur.title;
  document.getElementById("uidBox").classList.toggle("hidden", cur.mode!=="uid");
  document.getElementById("fbBox").classList.toggle("hidden", cur.mode!=="fb");
  document.getElementById("socialBox").classList.toggle("hidden", cur.mode!=="social");
  renderPkgs();
  showView("order");
}

function renderPkgs(){
  document.getElementById("pkgGrid").innerHTML = cur.pkgs.map((p,i)=>`<div class="pkg ${i===selIdx?'active':''}" onclick="pickPkg(${i})"><span>${p[0]}</span><span>${p[1]} TK</span></div>`).join("");
  document.getElementById("needTk").textContent = cur.pkgs[selIdx][1];
}

function pickPkg(i){ selIdx=i; renderPkgs(); }

function goToPaymentPage(){
  if(!cur) return;
  let acc = "";
  if(cur.mode==="uid"){
    acc = document.getElementById("uidInp").value.trim();
  } else if(cur.mode==="fb"){
    const fbId = document.getElementById("fbIdInp").value.trim();
    const fbPass = document.getElementById("fbPassInp").value.trim();
    const fbCode = document.getElementById("fbCodeInp").value.trim();
    acc = fbId ? `${fbId}${fbPass ? " | Pass: " + fbPass : ""}${fbCode ? " | Code: " + fbCode : ""}` : "";
  } else if(cur.mode==="social"){
    const u = document.getElementById("socUserInp").value.trim();
    const url = document.getElementById("socUrlInp").value.trim();
    const note = document.getElementById("socNoteInp").value.trim();
    acc = [u, url, note].filter(Boolean).join(" | ");
  }

  if(!acc){
    toast("আগে Account / UID / Link তথ্য দিন!");
    return;
  }

  pendingAcc = acc;
  const pkg = cur.pkgs[selIdx];
  document.getElementById("checkoutSummary").innerHTML = `
    <strong>Product:</strong> ${cur.title}<br>
    <strong>Package:</strong> ${pkg[0]}<br>
    <strong>Account / UID / Link:</strong> ${pendingAcc}<br>
    <strong>Total Amount:</strong> <span style="color:var(--primary);font-weight:800">${pkg[1]} TK</span>
  `;
  document.getElementById("walletBalShow").textContent = bal;
  document.getElementById("walletPayShow").textContent = pkg[1];
  document.getElementById("walletSubTxt").textContent = logged ? `ব্যালেন্স: ${bal} TK` : "লগইন করে ব্যালেন্স থেকে পেমেন্ট করুন";
  setPay(payMode);
  showView("payment");
}

function setPay(m){
  payMode = m;
  document.getElementById("optWallet").classList.toggle("active", m==="wallet");
  document.getElementById("optInstant").classList.toggle("active", m==="instant");
  document.getElementById("walletBox").classList.toggle("hidden", m!=="wallet");
  document.getElementById("trxBox").classList.toggle("hidden", m!=="instant");
  updatePayBtn();
}

function updatePayBtn(){
  if(!cur) return;
  const tk = cur.pkgs[selIdx][1];
  document.getElementById("finalPayBtn").textContent = !logged
    ? `Login & Pay ${tk} TK`
    : (payMode==="wallet" ? `Confirm Wallet Payment (${tk} TK)` : `Submit bKash/Nagad/Rocket Payment (${tk} TK)`);
}

async function loginDemo(){
  logged = true;
  await fetchBackendBalance();
  updateWalletUI();
  updatePayBtn();
  toast("লগইন সফল হয়েছে!");
}

async function completePayment(){
  if(!cur || !pendingAcc) return;
  if(!logged){ await loginDemo(); return; }

  const pkg = cur.pkgs[selIdx];
  let methodLabel = "Wallet";
  let orderStatus = "Pending";

  if(payMode==="wallet"){
    if(bal < pkg[1]){ toast("Wallet ব্যালেন্স কম!"); return; }

    toast("B2B সার্ভারের সাথে কানেক্ট হচ্ছে...");
    try {
      const res = await fetch(`${BACKEND_URL}/api/topup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: cur.title,
          package_name: pkg[0],
          amount: pkg[1],
          uid: pendingAcc,
          account: pendingAcc
        })
      });
      const apiRes = await res.json().catch(() => ({}));
      console.log("Topup API response:", apiRes);

      if(!res.ok || apiRes.success === false || apiRes.status === "failed" || apiRes.error){
        toast(apiRes.message || apiRes.error || "Topup API অর্ডার ব্যর্থ হয়েছে!");
        return;
      }

      orderStatus = apiRes.status || "Completed";
      await fetchBackendBalance();
    } catch (err) {
      console.error("Topup request failed:", err);
      toast("ব্যাকএন্ড সার্ভারে সংযোগ করা যাচ্ছে না!");
      return;
    }
  } else {
    const ch = document.getElementById("channelSel").value;
    const trx = document.getElementById("trxInp").value.trim();
    if(!trx){ toast("Sender Number বা TrxID দিন!"); return; }
    methodLabel = `${ch} (${trx})`;
    orderStatus = "Pending";
  }

  const list = getOrders();
  list.unshift({
    id: "ORD" + Math.floor(1000 + Math.random()*9000),
    prod: cur.title,
    pkg: pkg[0],
    tk: pkg[1],
    acc: `${pendingAcc} [${methodLabel}]`,
    st: orderStatus
  });
  setOrders(list);
  syncBadge();
  toast("পেমেন্ট কনফার্ম হয়েছে! হোমে ফিরছি...");
  setTimeout(() => showView("home"), 600);
}

function showView(v){
  ["homeView","orderView","paymentView","ordersView"].forEach(id=>document.getElementById(id).classList.add("hidden"));
  document.getElementById(v+"View").classList.remove("hidden");
  if(v==="home"){
    applyAdminSettings();
    syncBadge();
    fetchBackendBalance();
  }
  if(v==="orders") renderUserOrders();
}

function renderUserOrders(){
  const list = getOrders();
  document.getElementById("userOrders").innerHTML = list.length
    ? `<table><tr><th>ID</th><th>Product</th><th>Package</th><th>Account / Link</th><th>TK</th><th>Status</th></tr>${list.map(o=>`<tr><td>${o.id}</td><td>${o.prod}</td><td>${o.pkg}</td><td>${o.acc}</td><td>${o.tk}</td><td>${o.st}</td></tr>`).join("")}</table>`
    : "<p>কোনো অর্ডার নেই।</p>";
   }
