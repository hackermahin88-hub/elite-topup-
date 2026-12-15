const BACKEND_URL = "https://backbend-1.onrender.com";

const PRODUCTS = {
  idcode_bd: {
    title: "IDCODE Topup [BD SERVER]",
    mode: "uid",
    icon: "fa-gem",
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
    icon: "fa-globe-asia",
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
    icon: "fa-calendar-week",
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
    icon: "fa-calendar-days",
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
    icon: "fa-layer-group",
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
    icon: "fa-trophy",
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
    icon: "fa-bolt",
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
    icon: "fa-parachute-box",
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

let currentProd = null;
let selectedPkgIdx = 0;
let payMethod = "wallet";
let isLoggedIn = false;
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
  } catch (e) {
    console.error("Admin config error:", e);
  }
}

function openAdminModal() {
  const saved = JSON.parse(localStorage.getItem("elite_admin_cfg") || "{}");
  document.getElementById("admBrandInp").value = saved.brand || document.getElementById("brandLogo").textContent.trim();
  document.getElementById("admNoticeInp").value = saved.notice || document.getElementById("noticeBar").textContent.trim();
  document.getElementById("admColorInp").value = saved.color || "#ef233c";
  document.getElementById("adminModal").classList.remove("hidden");
}

function closeAdminModal() {
  document.getElementById("adminModal").classList.add("hidden");
}

function saveAdminSettings() {
  const cfg = {
    brand: document.getElementById("admBrandInp").value.trim() || "ELITE TOPUP",
    notice: document.getElementById("admNoticeInp").value.trim(),
    color: document.getElementById("admColorInp").value.trim() || "#ef233c"
  };
  localStorage.setItem("elite_admin_cfg", JSON.stringify(cfg));
  applyAdminSettings();
  closeAdminModal();
  toast("অ্যাডমিন সেটিংস সেভ হয়েছে!");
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

async function loginDemo() {
  isLoggedIn = true;
  await fetchBalance();
  updateAuthUI();
  toast("লগইন সম্পন্ন হয়েছে!");
}

function renderHome() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = Object.entries(PRODUCTS).map(([key, p]) => `
    <div class="p-card" onclick="openProduct('${key}')">
      <div class="p-icon"><i class="fa-solid ${p.icon}"></i></div>
      <div class="p-name">${p.title}</div>
    </div>
  `).join("");
}

function openProduct(key) {
  currentProd = PRODUCTS[key];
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
    await loginDemo();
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
fetchBalance();
