const BACKEND_URL = "https://backbend-c2pe.onrender.com";

let currentUser = null;
let pendingAcc = "";
let payMode = "wallet";

const STORAGE_KEYS = {
  orders: "elite_topup_orders_v1",
  user: "elite_topup_user_v1"
};

function getOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.orders);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function setOrders(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(list));
  } catch (e) {}
}

function loadSavedUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.user);
    if (raw) {
      currentUser = JSON.parse(raw);
    }
  } catch (e) {}
}

function saveUser(userObj) {
  currentUser = userObj;
  try {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(userObj));
  } catch (e) {}
}

function syncBadge() {
  const orders = getOrders();
  const badge =
    document.getElementById("orderCount") ||
    document.querySelector(".order-count") ||
    document.querySelector("[data-order-count]");
  if (badge) {
    badge.textContent = String(orders.length);
  }
}

function syncLoginUI() {
  const loginBtn =
    document.getElementById("loginBtn") ||
    document.querySelector("[data-login-btn]") ||
    document.querySelector("button[onclick*='loginDemo']");
  if (!loginBtn) return;

  if (currentUser) {
    const bal = typeof currentUser.balance === "number" ? currentUser.balance : 500;
    loginBtn.textContent = `${currentUser.name || "Demo User"} (৳${bal})`;
  } else {
    loginBtn.textContent = "Login";
  }
}

function toast(msg) {
  const existing = document.getElementById("elite-toast");
  if (existing) existing.remove();

  const el = document.createElement("div");
  el.id = "elite-toast";
  el.textContent = msg;
  el.style.cssText = [
    "position:fixed",
    "bottom:20px",
    "right:20px",
    "background:#111827",
    "color:#ffffff",
    "padding:12px 18px",
    "border-radius:10px",
    "font-size:14px",
    "font-weight:600",
    "z-index:99999",
    "box-shadow:0 8px 24px rgba(0,0,0,0.25)"
  ].join(";");
  document.body.appendChild(el);

  setTimeout(() => {
    if (el && el.parentNode) el.remove();
  }, 2400);
}

function showView(viewName) {
  const target = viewName || "home";
  const sections = document.querySelectorAll("[data-view], .view-section, .page-view");

  if (sections.length > 0) {
    let matched = false;
    sections.forEach((sec) => {
      const secName = sec.getAttribute("data-view") || sec.id || "";
      const isMatch =
        secName === target ||
        secName === `${target}-view` ||
        secName === `view-${target}`;
      if (isMatch) {
        sec.style.display = "block";
        sec.classList.remove("hidden");
        matched = true;
      } else {
        sec.style.display = "none";
      }
    });
    if (!matched && sections[0]) {
      sections[0].style.display = "block";
    }
  }

  const navLinks = document.querySelectorAll("[data-nav]");
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-nav") === target);
  });

  if (target === "orders") {
    renderOrdersList();
  }
}

function loginDemo() {
  const user = currentUser || {
    name: "Demo Player",
    uid: "100000001",
    balance: 500
  };
  saveUser(user);
  syncLoginUI();
  toast(`লগইন সফল! ব্যালেন্স: ৳${user.balance}`);
}

function setPayMode(mode) {
  payMode = mode === "gateway" ? "gateway" : "wallet";
  toast(payMode === "wallet" ? "ওয়ালেট পেমেন্ট সিলেক্ট করা হয়েছে" : "গেটওয়ে পেমেন্ট সিলেক্ট করা হয়েছে");
}

function renderOrdersList() {
  const container =
    document.getElementById("ordersList") ||
    document.getElementById("orders-container") ||
    document.querySelector("[data-orders-list]");
  if (!container) return;

  const orders = getOrders();
  if (orders.length === 0) {
    container.innerHTML = "<p>এখনো কোনো অর্ডার নেই।</p>";
    return;
  }

  container.innerHTML = orders
    .map(
      (item) =>
        `<div style="padding:10px;border:1px solid #e5e7eb;border-radius:8px;margin-bottom:8px;">
          <strong>#${item.id}</strong> — ${item.acc} | ৳${item.tk} | <span>${item.st}</span>
        </div>`
    )
    .join("");
}

function sendOrderToBackend(newOrder) {
  const payload = {
    orderId: newOrder.id,
    id: newOrder.id,
    uid: pendingAcc,
    packageId: newOrder.pkg,
    pkg: newOrder.pkg,
    amount: newOrder.tk,
    tk: newOrder.tk,
    accountInfo: newOrder.acc,
    acc: newOrder.acc,
    status: newOrder.st,
    st: newOrder.st
  };

  fetch(`${BACKEND_URL}/api/topup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  })
    .then(async (res) => {
      const text = await res.text();
      try {
        return { ok: res.ok, status: res.status, data: JSON.parse(text) };
      } catch (e) {
        return { ok: res.ok, status: res.status, data: text };
      }
    })
    .then((result) => {
      console.log("Backend response:", result);
    })
    .catch((err) => {
      console.error("Backend error:", err);
    });
}

function completePayment(pkgData, accInfo) {
  const pkg = Array.isArray(pkgData)
    ? pkgData
    : [
        (pkgData && (pkgData.pkg || pkgData.packageId || pkgData.name)) || "Package",
        Number((pkgData && (pkgData.tk || pkgData.amount || pkgData.price)) || 0)
      ];

  const finalAcc = accInfo || pendingAcc || (currentUser && currentUser.uid) ||
