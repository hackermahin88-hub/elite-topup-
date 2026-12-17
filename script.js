let BACKEND_URL = localStorage.getItem("elite_backend_url") || "https://backbend-1.onrender.com";

const FEATURED_GAMES = {
  idcode_bd: {
    title: "IDCODE Topup [BD SERVER]",
    mode: "uid",
    tag: "AI DELIVERY",
    sub: "BD / UID",
    icon: "fa-gem",
    red: true,
    rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["25 Diamond", 20], ["50 Diamond", 35],
      ["115 Diamond", 79], ["240 Diamond", 158],
      ["355 Diamond", 237], ["480 Diamond", 316],
      ["505 Diamond", 336], ["610 Diamond", 400],
      ["850 Diamond", 558], ["1090 Diamond", 716],
      ["1240 Diamond", 800], ["2530 Diamond", 1610],
      ["5060 Diamond", 3220], ["10120 Diamond", 6440],
      ["Weekly", 158], ["Monthly", 790]
    ]
  },
  indo_uid: {
    title: "Indonesia Server [UID]",
    mode: "uid",
    tag: "FAST TOPUP",
    sub: "INDO / UID",
    icon: "fa-globe-asia",
    red: false,
    rules: ["শুধুমাত্র Indonesia সার্ভারে UID দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["50 Diamonds", 65], ["70 Diamonds", 90],
      ["140 Diamonds", 180], ["355 Diamonds", 445],
      ["720 Diamonds", 890], ["2,000 Diamonds", 2700],
      ["7,290 Diamonds", 9977], ["Weekly", 255],
      ["Monthly", 800], ["BP card", 418],
      ["Level Up Pass [Lv.6 - BDT 50]", 50], ["Level Up Pass [Lv.10 - BDT 80]", 82],
      ["Level Up Pass [Lv.15 - BDT 80]", 82], ["Level Up Pass [Lv.20 - BDT 80]", 82],
      ["Level Up Pass [Lv.25 - BDT 80]", 82], ["Level Up Pass [Lv.30 - BDT 100]", 130]
    ]
  },
  weekly_bd: {
    title: "Weekly [BD SERVER]",
    mode: "uid",
    tag: "WEEKLY OFFER",
    sub: "BD SERVER",
    icon: "fa-calendar-week",
    red: false,
    rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["1X Weekly", 158], ["2X Weekly", 316],
      ["3X Weekly", 474], ["4X Weekly", 632],
      ["5X Weekly", 790], ["6X Weekly", 948],
      ["7X Weekly", 1106], ["8X Weekly", 1264],
      ["9X Weekly", 1422], ["10X Weekly", 1580],
      ["15X Weekly", 2370]
    ]
  },
  monthly_bd: {
    title: "Monthly [BD SERVER]",
    mode: "uid",
    tag: "AI DELIVERY",
    sub: "MONTHLY ID CODE",
    icon: "fa-calendar-days",
    red: false,
    rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["1X Monthly", 790], ["2X Monthly", 1580],
      ["3X Monthly", 2370], ["4X Monthly", 3160],
      ["5X Monthly", 3950], ["6X Monthly", 4740],
      ["7X Monthly", 5530], ["8X Monthly", 6320],
      ["9X Monthly", 7110], ["10X Monthly", 7900],
      ["15X Monthly", 11850]
    ]
  },
  combo_bd: {
    title: "Weekly + Monthly [ Offer BD Server ]",
    mode: "uid",
    tag: "AI DELIVERY",
    sub: "COMBO OFFER",
    icon: "fa-layer-group",
    red: false,
    rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["1X Weekly + 1X Monthly", 948], ["2X Weekly + 2X Monthly", 1896],
      ["3X Weekly + 3X Monthly", 2844], ["4X Weekly + 4X Monthly", 3792],
      ["5X Weekly + 5X Monthly", 4740], ["6X Weekly + 6X Monthly", 5688],
      ["7X Weekly + 7X Monthly", 6636], ["8X Weekly + 8X Monthly", 7584]
    ]
  },
  level_up_bd: {
    title: "Level Up Pass (BD Server)",
    mode: "uid",
    tag: "LEVEL PASS",
    sub: "BD SERVER",
    icon: "fa-trophy",
    red: false,
    rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["Level Up Pass [Lv.6 - BDT 40]", 40], ["Level Up Pass [Lv.10 - BDT 70]", 75],
      ["Level Up Pass [Lv.15 - BDT 70]", 75], ["Level Up Pass [Lv.20 - BDT 70]", 75],
      ["Level Up Pass [Lv.25 - BDT 70]", 75], ["Level Up Pass [Lv.30 - BDT 100]", 105],
      ["Full Level Up Pass (1270 Diamond)", 445]
    ]
  },
  weekly_lite_bd: {
    title: "Weekly Lite (Bd Server)",
    mode: "uid",
    tag: "LITE OFFER",
    sub: "BD SERVER",
    icon: "fa-bolt",
    red: false,
    rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে।"],
    pkgs: [
      ["1X Weekly Lite", 40], ["2X Weekly Lite", 80],
      ["3X Weekly Lite", 120], ["4X Weekly Lite", 160],
      ["5X Weekly Lite", 200], ["6X Weekly Lite", 240],
      ["7X Weekly Lite", 280], ["8X Weekly Lite", 320],
      ["9X Weekly Lite", 360], ["10X Weekly Lite", 400],
      ["12X Weekly Lite", 480], ["15X Weekly Lite", 600]
    ]
  },
  airdrop_ingame: {
    title: "FF Ingame [Airdrop]",
    mode: "fb",
    tag: "INGAME LOGIN",
    sub: "AIRDROP",
    icon: "fa-parachute-box",
    red: false,
    rules: [
      "অর্ডার করার আগে আইডি পাসওয়ার্ড নিজে একবার চেক করে নিবেন।",
      "পর পর ২ বার ভুল পাসওয়ার্ড / ভুল ব্যাকআপ কোড দিলে অর্ডার ক্যান্সেল হওয়ার সাথে সাথে Wallet থেকে ৫ টাকা কেটে নেওয়া হবে।",
      "2 step অন করে ৮ ডিজিট এর ২টি ব্যাকআপ কোড দিন! অন্যথায় অর্ডার ক্যান্সেল হয়ে যাবে।",
      "ডেলিভারি টাইম: সাধারণত ৩০ মিনিট থেকে ৬ ঘন্টার মধ্যে ডেলিভারি দেওয়া হয়।"
    ],
    pkgs: [
      ["Airdrop $0.99 [BDT 90]", 120], ["Airdrop $1.50", 160],
      ["Airdrop $1.99", 240], ["Airdrop $2.99", 360],
      ["Airdrop $3.99", 400], ["Airdrop $4.99", 500],
      ["Choose 1st - Airdrop $0.99 [BDT 90]", 120], ["Choose 2nd - Airdrop $0.99 [BDT 90]", 120],
      ["Choose 3rd - Airdrop $0.99 [BDT 90]", 120], ["[Indonesia] Airdrop $0.99", 119],
      ["[Indonesia] Airdrop $1.50", 160], ["[Indonesia] Airdrop $1.99", 240],
      ["[Indonesia] Airdrop $2.99", 360], ["[Indonesia] Airdrop $3.99", 410],
      ["[Indonesia] Airdrop $4.99", 510]
    ]
  }
};

const OTHERS_GAMES = {
  efootball_android_coin: {
    title: "eFootball Coin ( Android )",
    mode: "uid",
    tag: "ANDROID",
    sub: "EFOOTBALL COIN",
    icon: "fa-futbol",
    red: false,
    rules: ["শুধুমাত্র Android অ্যাকাউন্টের সঠিক তথ্য দিন।"],
    pkgs: [["130 Coins", 140], ["300 Coins", 310], ["550 Coins", 550], ["1040 Coins", 1020]]
  },
  efootball_android_bonus: {
    title: "eFootball ( Android ) Bonus Offer",
    mode: "uid",
    tag: "BONUS OFFER",
    sub: "ANDROID",
    icon: "fa-trophy",
    red: false,
    rules: ["অফার চলাকালীন নির্ধারিত সময়ের মধ্যে ডেলিভারি দেওয়া হয়।"],
    pkgs: [["Special Bonus Pack 1", 120], ["Special Bonus Pack 2", 240], ["Special Bonus Pack 3", 470]]
  },
  efootball_android_offer: {
    title: "eFootball ( Android ) Offer",
    mode: "uid",
    tag: "OFFER",
    sub: "ANDROID",
    icon: "fa-gamepad",
    red: false,
    rules: ["সঠিক অ্যাকাউন্ট তথ্য দিয়ে অর্ডার করুন।"],
    pkgs: [["Android Pack 1", 120], ["Android Pack 2", 235], ["Android Pack 3", 460]]
  },
  efootball_iphone_coin: {
    title: "eFootball Coin ( i-Phone )",
    mode: "uid",
    tag: "I-PHONE",
    sub: "EFOOTBALL COIN",
    icon: "fa-mobile",
    red: false,
    rules: ["শুধুমাত্র iOS / iPhone অ্যাকাউন্টের জন্য প্রযোজ্য।"],
    pkgs: [["130 Coins (iOS)", 145], ["300 Coins (iOS)", 320], ["550 Coins (iOS)", 565]]
  },
  efootball_iphone_bonus: {
    title: "eFootball ( i-Phone ) Bonus Offer",
    mode: "uid",
    tag: "BONUS OFFER",
    sub: "I-PHONE",
    icon: "fa-crown",
    red: false,
    rules: ["সঠিক iOS তথ্য দিয়ে অর্ডার সম্পন্ন করুন।"],
    pkgs: [["iOS Bonus 1", 130], ["iOS Bonus 2", 250], ["iOS Bonus 3", 480]]
  },
  pubg_mobile: {
    title: "PUBG MOBILE",
    mode: "uid",
    tag: "UC TOPUP",
    sub: "PUBG MOBILE",
    icon: "fa-crosshairs",
    red: false,
    rules: ["সঠিক Character ID / UID দিন।"],
    pkgs: [["60 UC", 135], ["180 UC", 390], ["325 UC", 675], ["660 UC", 1320]]
  },
  farlight_84: {
    title: "FARLIGHT 84",
    mode: "uid",
    tag: "DIAMONDS",
    sub: "FARLIGHT 84",
    icon: "fa-jet-fighter",
    red: false,
    rules: ["সঠিক Player ID দিয়ে টপআপ করুন।"],
    pkgs: [["100 Diamonds", 110], ["350 Diamonds", 365], ["800 Diamonds", 790]]
  },
  cod_mobile: {
    title: "Call Of Duty Mobile",
    mode: "uid",
    tag: "CP TOPUP",
    sub: "COD MOBILE",
    icon: "fa-shield",
    red: false,
    rules: ["সঠিক Player ID দিন।"],
    pkgs: [["80 CP", 130], ["240 CP", 370], ["420 CP", 640]]
  }
};

const ALL_GAMES = { ...FEATURED_GAMES, ...OTHERS_GAMES };

let currentProd = null;
let selectedPkgIdx = 0;
let payMethod = "wallet";
let isLoggedIn = localStorage.getItem("elite_logged_in") === "1";
let loggedUser = localStorage.getItem("elite_logged_user") || "";
let walletBalance = 0;

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2500);
}

function getOrders() {
  try { return JSON.parse(localStorage.getItem("elite_orders_v2") || "[]"); }
  catch { return []; }
}

function saveOrders(list) {
  localStorage.setItem("elite_orders_v2", JSON.stringify(list));
  const badge = document.getElementById("ordCount");
  if (badge) badge.textContent = list.length;
}

function applyAdminSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("elite_admin_cfg") || "{}");
    if (saved.brand) {
      document.getElementById("brandLogo").textContent = saved.brand;
      document.title = saved.brand;
    }
    if (saved.notice) {
      document.getElementById("noticeBar").textContent = saved.notice;
    }
    if (saved.color) {
      document.documentElement.style.setProperty("--primary", saved.color);
    }
    if (saved.backend) {
      BACKEND_URL = saved.backend;
      localStorage.setItem("elite_backend_url", saved.backend);
    }
  } catch (e) {
    console.error("Admin config error:", e);
  }
}

function openLoginModal() {
  if (isLoggedIn) {
    const ok = confirm(`লগইন করা আছে (${loggedUser || "User"})। লগআউট করতে চান?`);
    if (ok) {
      isLoggedIn = false;
      loggedUser = "";
      localStorage.removeItem("elite_logged_in");
      localStorage.removeItem("elite_logged_user");
      updateAuthUI();
      toast("লগআউট সম্পন্ন হয়েছে!");
    }
    return;
  }
  document.getElementById("loginUserInp").value = loggedUser;
  document.getElementById("loginPassInp").value = "";
  document.getElementById("loginModal").classList.remove("hidden");
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.add("hidden");
}

async function confirmLogin() {
  const u = document.getElementById("loginUserInp").value.trim();
  const p = document.getElementById("loginPassInp").value.trim();
  if (!u || !p) {
    toast("Email/Phone এবং Password দিন!");
    return;
  }
  isLoggedIn = true;
  loggedUser = u;
  localStorage.setItem("elite_logged_in", "1");
  localStorage.setItem("elite_logged_user", u);
  closeLoginModal();
  await fetchBalance();
  updateAuthUI();
  toast("লগইন সফল হয়েছে!");
}

function openAdminModal() {
  const saved = JSON.parse(localStorage.getItem("elite_admin_cfg") || "{}");
  document.getElementById("admBrandInp").value = saved.brand || document.getElementById("brandLogo").textContent.trim();
  document.getElementById("admNoticeInp").value = saved.notice || document.getElementById("noticeBar").textContent.trim();
  document.getElementById("admColorInp").value = saved.color || "#ef233c";
  document.getElementById("admBackendInp").value = BACKEND_URL;

  document.getElementById("admTotalOrders").textContent = getOrders().length;
  document.getElementById("admWalletVal").textContent = `${walletBalance} TK`;
  document.getElementById("admGameCount").textContent = Object.keys(ALL_GAMES).length;

  renderAdminOrders();
  switchAdminTab("general");
  document.getElementById("adminModal").classList.remove("hidden");
}

function closeAdminModal() {
  document.getElementById("adminModal").classList.add("hidden");
}

function switchAdminTab(tab) {
  const isGen = tab === "general";
  document.getElementById("tabGeneral").classList.toggle("active", isGen);
  document.getElementById("tabOrders").classList.toggle("active", !isGen);
  document.getElementById("admGeneralPane").classList.toggle("hidden", !isGen);
  document.getElementById("admOrdersPane").classList.toggle("hidden", isGen);
  if (!isGen) renderAdminOrders();
}

async function saveAdminSettings() {
  const cfg = {
    brand: document.getElementById("admBrandInp").value.trim() || "ELITE TOPUP",
    notice: document.getElementById("admNoticeInp").value.trim(),
    color: document.getElementById("admColorInp").value.trim() || "#ef233c",
    backend: document.getElementById("admBackendInp").value.trim() || "https://backbend-1.onrender.com"
  };
  localStorage.setItem("elite_admin_cfg", JSON.stringify(cfg));
  applyAdminSettings();
  await fetchBalance();
  document.getElementById("admWalletVal").textContent = `${walletBalance} TK`;
  closeAdminModal();
  toast("অ্যাডমিন সেটিংস সেভ হয়েছে!");
}

function updateOrderStatus(orderId, newStatus) {
  const list = getOrders().map(o => o.id === orderId ? { ...o, st: newStatus } : o);
  saveOrders(list);
  renderAdminOrders();
  if (!document.getElementById("ordersView").classList.contains("hidden")) {
    renderOrders();
  }
  toast(`${orderId} স্ট্যাটাস আপডেট হয়েছে: ${newStatus}`);
}

function renderAdminOrders() {
  const list = getOrders();
  const box = document.getElementById("adminOrdersBox");
  if (!box) return;
  if (!list.length) {
    box.innerHTML = "<p style='font-size:13px;color:#667085;'>এখনো কোনো অর্ডার আসেনি।</p>";
    return;
  }
  box.innerHTML = `<table>
    <tr><th>ID</th><th>Game</th><th>Package</th><th>TK</th><th>Status</th><th>Action</th></tr>
    ${list.map(o => `
      <tr>
        <td>${o.id}</td>
        <td>${o.prod}</td>
        <td>${o.pkg}</td>
        <td>${o.tk}</td>
        <td><strong>${o.st}</strong></td>
        <td>
          <button class="sec-action-btn" onclick="updateOrderStatus('${o.id}','Completed')">Approve</button>
          <button class="sec-action-btn" onclick="updateOrderStatus('${o.id}','Cancelled')">Cancel</button>
        </td>
      </tr>
    `).join("")}
  </table>`;
}

function parseBalance(data) {
  if (!data || typeof data !== "object") return 0;
  const val = data.balance ?? data.wallet ?? data.amount ?? data.data?.balance ?? 0;
  const num = Number(val);
  return Number.isFinite(num) ? num : 0;
}

async function fetchBalance() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/balance`);
    const data = await res.json();
    console.log("Balance API response:", data);
    if (res.ok) {
      walletBalance = parseBalance(data);
      updateAuthUI();
    }
    return data;
  } catch (e) {
    console.error("Balance fetch error:", e);
    return null;
  }
}

function updateAuthUI() {
  const tk = currentProd ? currentProd.pkgs[selectedPkgIdx][1] : 0;
  const needEl = document.getElementById("needTk");
  const balEl = document.getElementById("walletBalTxt");
  const loginBtn = document.getElementById("loginBtn");
  const warnEl = document.getElementById("loginWarn");
  const actionBtn = document.getElementById("mainActionBtn");

  if (needEl) needEl.textContent = tk;
  if (balEl) balEl.textContent = walletBalance;
  if (loginBtn) loginBtn.textContent = isLoggedIn ? `Wallet: ${walletBalance} TK` : "Login";
  if (warnEl) warnEl.classList.toggle("hidden", isLoggedIn);
  if (actionBtn) {
    actionBtn.textContent = !isLoggedIn
      ? "Login"
      : (payMethod === "wallet" ? `Confirm Wallet Payment (${tk} TK)` : `Submit Payment (${tk} TK)`);
  }
}

function buildGameCardHtml(key, g) {
  return `
    <div class="game-card" onclick="openProduct('${key}')">
      <div class="game-banner ${g.red ? "red-theme" : ""}">
        <span class="game-tag">${g.tag}</span>
        <i class="fa-solid ${g.icon}"></i>
        <span class="game-banner-sub">${g.sub}</span>
      </div>
      <div class="game-title">${g.title}</div>
    </div>
  `;
}

function renderHome() {
  const featGrid = document.getElementById("featuredGrid");
  const othGrid = document.getElementById("othersGameGrid");
  if (featGrid) {
    featGrid.innerHTML = Object.entries(FEATURED_GAMES).map(([k, g]) => buildGameCardHtml(k, g)).join("");
  }
  if (othGrid) {
    othGrid.innerHTML = Object.entries(OTHERS_GAMES).map(([k, g]) => buildGameCardHtml(k, g)).join("");
  }
}

function openProduct(key) {
  currentProd = ALL_GAMES[key];
  if (!currentProd) return;
  selectedPkgIdx = 0;
  payMethod = "wallet";

  document.getElementById("pTitle").textContent = currentProd.title;
  document.getElementById("uidBox").classList.toggle("hidden", currentProd.mode !== "uid");
  document.getElementById("fbBox").classList.toggle("hidden", currentProd.mode !== "fb");
  document.getElementById("rulesList").innerHTML = currentProd.rules.map(r => `<li>${r}</li>`).join("");

  setPay("wallet");
  renderPackages();
  updateAuthUI();
  showView("order");
}

function renderPackages() {
  document.getElementById("pkgGrid").innerHTML = currentProd.pkgs.map((pkg, idx) => `
    <div class="pkg-item ${idx === selectedPkgIdx ? "active" : ""}" onclick="selectPkg(${idx})">
      <div class="pkg-left">
        <span class="radio-dot"></span>
        <span>${pkg[0]}</span>
      </div>
      <span class="pkg-price">${pkg[1]} TK</span>
    </div>
  `).join("");
  updateAuthUI();
}

function selectPkg(idx) {
  selectedPkgIdx = idx;
  renderPackages();
}

function setPay(mode) {
  payMethod = mode;
  document.getElementById("optWallet").classList.toggle("active", mode === "wallet");
  document.getElementById("optInstant").classList.toggle("active", mode === "instant");
  document.getElementById("instantFields").classList.toggle("hidden", mode !== "instant");
  updateAuthUI();
}

function collectAccountInfo() {
  if (currentProd.mode === "uid") {
    return document.getElementById("uidInp").value.trim();
  }
  const type = document.getElementById("accTypeSel").value;
  const fbId = document.getElementById("fbIdInp").value.trim();
  const pass = document.getElementById("fbPassInp").value.trim();
  const code = document.getElementById("fbCodeInp").value.trim();
  if (!fbId) return "";
  return `[${type}] ${fbId}${pass ? " | Pass: " + pass : ""}${code ? " | Code/WA: " + code : ""}`;
}

async function submitOrder() {
  if (!currentProd) return;
  if (!isLoggedIn) {
    openLoginModal();
    return;
  }

  const accInfo = collectAccountInfo();
  if (!accInfo) {
    toast("আগে Account / UID তথ্য দিন!");
    return;
  }

  const [pkgName, price] = currentProd.pkgs[selectedPkgIdx];
  let status = "Pending";
  let payLabel = "Wallet";

  if (payMethod === "wallet") {
    if (walletBalance < price) {
      toast("ওয়ালেট ব্যালেন্স পর্যাপ্ত নয়!");
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/api/topup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: currentProd.title,
          package_name: pkgName,
          amount: price,
          uid: accInfo,
          account: accInfo
        })
      });
      const data = await res.json().catch(() => ({}));
      console.log("Topup API response:", data);
      if (!res.ok || data.success === false || data.error) {
        toast(data.message || data.error || "অর্ডার ব্যর্থ হয়েছে!");
        return;
      }
      status = data.status || "Completed";
      await fetchBalance();
    } catch (err) {
      console.error("Topup error:", err);
      toast("ব্যাকএন্ড সার্ভারের সাথে সংযোগ করা যাচ্ছে না!");
      return;
    }
  } else {
    const ch = document.getElementById("channelSel").value;
    const trx = document.getElementById("trxInp").value.trim();
    if (!trx) {
      toast("Sender Number বা TrxID দিন!");
      return;
    }
    payLabel = `${ch} (${trx})`;
  }

  const orders = getOrders();
  orders.unshift({
    id: "ORD" + Math.floor(1000 + Math.random() * 9000),
    prod: currentProd.title,
    pkg: pkgName,
    acc: `${accInfo} [${payLabel}]`,
    tk: price,
    st: status
  });
  saveOrders(orders);
  toast("অর্ডার সফলভাবে জমা হয়েছে!");
  showView("orders");
}

function renderOrders() {
  const list = getOrders();
  document.getElementById("userOrders").innerHTML = list.length
    ? `<table>
        <tr><th>ID</th><th>Product</th><th>Package</th><th>Account</th><th>TK</th><th>Status</th></tr>
        ${list.map(o => `<tr><td>${o.id}</td><td>${o.prod}</td><td>${o.pkg}</td><td>${o.acc}</td><td>${o.tk}</td><td>${o.st}</td></tr>`).join("")}
       </table>`
    : "<p>কোনো অর্ডার পাওয়া যায়নি।</p>";
}

function showView(view) {
  ["homeView", "orderView", "ordersView"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
  const target = document.getElementById(view + "View");
  if (target) target.classList.remove("hidden");
  if (view === "orders") renderOrders();
  if (view === "home") fetchBalance();
}

applyAdminSettings();
renderHome();
saveOrders(getOrders());
updateAuthUI();
fetchBalance();
