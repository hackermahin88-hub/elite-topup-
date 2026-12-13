<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ELITE TOPUP - Admin Panel</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <style>
    *{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}
    body{background:#f2f5fa;color:#0f2544;padding-bottom:65px}
    .top{background:#0f2544;color:#fff;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
    .top-actions{display:flex;gap:10px;flex-wrap:wrap}
    .top a,.top button{color:#fff;text-decoration:none;font-size:13px;font-weight:700;background:#ff3b4e;padding:8px 14px;border-radius:6px;border:none;cursor:pointer}
    .top button.reset-btn{background:#334155}
    .wrap{max-width:1180px;margin:20px auto;padding:0 14px}
    .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:18px}
    .stat{background:#fff;padding:16px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.05)}
    .stat small{color:#64748b;font-weight:700}
    .stat h2{font-size:24px;margin-top:6px;color:#ff3b4e}
    .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}
    .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
    .card{background:#fff;border-radius:8px;padding:18px;box-shadow:0 2px 8px rgba(0,0,0,.05);margin-bottom:18px}
    .card h3{margin-bottom:14px;font-size:17px;border-bottom:1px solid #f1f5f9;padding-bottom:8px;display:flex;align-items:center;gap:8px}
    label{display:block;font-size:12px;font-weight:700;margin-bottom:5px;color:#1e293b}
    .inp{width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:12px;font-size:13px}
    .color-inp{width:100%;height:42px;border:1px solid #cbd5e1;border-radius:6px;padding:3px;cursor:pointer;margin-bottom:12px;background:#fff}
    .btn{background:#ff3b4e;color:#fff;border:none;padding:10px 16px;border-radius:6px;font-weight:700;cursor:pointer;font-size:13px}
    .btn-green{background:#169c49}
    .btn-gray{background:#475569}
    .preview-box{background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:12px;margin-bottom:12px;text-align:center}
    .preview-box img{max-height:70px;max-width:100%;border-radius:6px;object-fit:contain}
    table{width:100%;border-collapse:collapse;font-size:13px;margin-top:10px}
    th,td{padding:10px;border-bottom:1px solid #e2e8f0;text-align:left}
    th{background:#f8fafc}
    .badge{padding:3px 9px;border-radius:14px;font-size:11px;font-weight:700}
    .ok{background:#dcfce7;color:#15803d}
    .wait{background:#fef3c7;color:#b45309}
    .cancel{background:#fee2e2;color:#b91c1c}
    .toast{position:fixed;bottom:20px;right:20px;background:#0f172a;color:#fff;padding:10px 16px;border-radius:8px;font-size:13px;z-index:50}
    @media(max-width:850px){.stats,.grid-2,.grid-3{grid-template-columns:1fr}}
  </style>
</head>
<body>
  <div class="top">
    <div><strong>ELITE TOPUP</strong> — Full Admin Panel</div>
    <div class="top-actions">
      <button class="reset-btn" onclick="resetAllSettings()"><i class="fa-solid fa-rotate-left"></i> Reset Default</button>
      <a href="index.html"><i class="fa-solid fa-store"></i> Back to Store</a>
    </div>
  </div>

  <div class="wrap">
    <div class="stats">
      <div class="stat"><small>TOTAL ORDERS</small><h2 id="stTotal">0</h2></div>
      <div class="stat"><small>COMPLETED ORDERS</small><h2 id="stDone">0</h2></div>
      <div class="stat"><small>TOTAL SALES (TK)</small><h2 id="stSales">0 TK</h2></div>
    </div>

    <div class="grid-2">
      <!-- Logo & Brand -->
      <div class="card">
        <h3><i class="fa-solid fa-gem"></i> Logo & Brand Settings</h3>

        <label>Brand Name</label>
        <input type="text" id="brandNameInp" class="inp" placeholder="ELITE TOPUP" />

        <label>Brand Tagline</label>
        <input type="text" id="brandSubInp" class="inp" placeholder="— 💎 ডায়মন্ড টপআপের বিশ্বস্ত ঠিকানা —" />

        <label>Logo Image URL</label>
        <input type="text" id="logoUrlInp" class="inp" placeholder="https://example.com/logo.png" oninput="previewLogo()" />

        <label>Upload Logo from PC</label>
        <input type="file" id="logoFileInp" class="inp" accept="image/*" onchange="handleFileUpload(event, 'logoUrlInp', previewLogo)" />

        <div class="preview-box" id="logoPreview"></div>

        <button class="btn" onclick="saveBranding()">Save Logo & Brand</button>
      </div>

      <!-- Hero Banner -->
      <div class="card">
        <h3><i class="fa-solid fa-image"></i> Hero Banner Settings</h3>

        <label>Banner Tag / Badge</label>
        <input type="text" id="bannerBadgeInp" class="inp" placeholder="UniPin®" />

        <label>Banner Title</label>
        <input type="text" id="bannerTitleInp" class="inp" placeholder="কিভাবে ১ সেকেন্ডে ইউনিপিন দিয়ে টপ আপ করবেন?" />

        <label>Banner Subtitle / Offer Text</label>
        <input type="text" id="bannerSubInp" class="inp" placeholder="২৪ ঘন্টা খোলা • ২ সেকেন্ডে ডেলিভারি • ১০০% নিশ্চিত টপ-আপ" />

        <label>Banner Image URL</label>
        <input type="text" id="bannerImgInp" class="inp" placeholder="https://example.com/banner.jpg" oninput="previewBanner()" />

        <label>Upload Banner Image from PC</label>
        <input type="file" id="bannerFileInp" class="inp" accept="image/*" onchange="handleFileUpload(event, 'bannerImgInp', previewBanner)" />

        <div class="preview-box" id="bannerPreview"></div>

        <button class="btn" onclick="saveBanner()">Save Banner</button>
      </div>
    </div>

    <div class="grid-2">
      <!-- Color Theme Settings -->
      <div class="card">
        <h3><i class="fa-solid fa-palette"></i> Colour & Theme Settings</h3>

        <div class="grid-3">
          <div>
            <label>Primary Button / Accent</label>
            <input type="color" id="primaryColorInp" class="color-inp" value="#ff3b4e" />
          </div>
          <div>
            <label>Page Background</label>
            <input type="color" id="bgColorInp" class="color-inp" value="#f2f5fa" />
          </div>
          <div>
            <label>Navbar / Text Navy</label>
            <input type="color" id="navyColorInp" class="color-inp" value="#0f2544" />
          </div>
        </div>

        <div class="grid-2">
          <div>
            <label>Banner Start Color</label>
            <input type="color" id="bannerColor1Inp" class="color-inp" value="#5a0714" />
          </div>
          <div>
            <label>Banner End Color</label>
            <input type="color" id="bannerColor2Inp" class="color-inp" value="#190206" />
          </div>
        </div>

        <button class="btn" onclick="saveColors()">Save Colours</button>
      </div>

      <!-- Payment Numbers & Notice -->
      <div class="card">
        <h3><i class="fa-solid fa-wallet"></i> bKash / Nagad / Rocket & Notice</h3>

        <div class="grid-3">
          <div>
            <label>bKash Number</label>
            <input type="text" id="bkashInp" class="inp" placeholder="017XXXXXXXX" />
          </div>
          <div>
            <label>Nagad Number</label>
            <input type="text" id="nagadInp" class="inp" placeholder="018XXXXXXXX" />
          </div>
          <div>
            <label>Rocket Number</label>
            <input type="text" id="rocketInp" class="inp" placeholder="019XXXXXXXX" />
          </div>
        </div>

        <label>Homepage Notice Text</label>
        <input type="text" id="noticeInp" class="inp" placeholder="নোটিশ মেসেজ লিখুন..." />

        <button class="btn" onclick="savePaymentAndNotice()">Save Payment & Notice</button>
      </div>
    </div>

    <!-- Social Links & Contact Numbers -->
    <div class="card">
      <h3><i class="fa-solid fa-share-nodes"></i> Phone Number, YouTube, Instagram, TikTok, Telegram & Facebook</h3>

      <div class="grid-3">
        <div>
          <label>Support / WhatsApp Phone Number</label>
          <input type="text" id="phoneInp" class="inp" placeholder="01700000000" />
        </div>
        <div>
          <label>YouTube Channel Link</label>
          <input type="text" id="ytInp" class="inp" placeholder="https://youtube.com/@yourchannel" />
        </div>
        <div>
          <label>Instagram Link</label>
          <input type="text" id="igInp" class="inp" placeholder="https://instagram.com/yourpage" />
        </div>
        <div>
          <label>TikTok Link</label>
          <input type="text" id="ttInp" class="inp" placeholder="https://tiktok.com/@yourpage" />
        </div>
        <div>
          <label>Telegram Link</label>
          <input type="text" id="tgInp" class="inp" placeholder="https://t.me/yourchannel" />
        </div>
        <div>
          <label>Facebook Link</label>
          <input type="text" id="fbInp" class="inp" placeholder="https://facebook.com/yourpage" />
        </div>
      </div>

      <button class="btn" onclick="saveLinks()">Save All Links & Numbers</button>
    </div>

    <!-- Orders Management -->
    <div class="card">
      <h3><i class="fa-solid fa-list-check"></i> Orders Management</h3>
      <div style="overflow-x:auto" id="ordersBox"></div>
    </div>
  </div>

  <div class="toast" id="toast" style="display:none"></div>

  <script>
    const KEYS = {
      notice: "elite_topup_notice",
      orders: "elite_topup_orders",
      brand: "elite_topup_brand",
      banner: "elite_topup_banner",
      colors: "elite_topup_colors",
      links: "elite_topup_links",
      pay: "elite_topup_pay"
    };

    const DEFAULTS = {
      notice: "আমাদের সাইটে রাত-দিন ২৪ ঘন্টাই অর্ডার করতে পারবেন। ⚡ ২ সেকেন্ডে ডেলিভারি পাবেন।",
      brand: {
        name: "ELITE TOPUP",
        logoUrl: "",
        subText: "— 💎 ডায়মন্ড টপআপের বিশ্বস্ত ঠিকানা —"
      },
      banner: {
        badge: "UniPin®",
        title: "কিভাবে ১ সেকেন্ডে ইউনিপিন দিয়ে টপ আপ করবেন?",
        subText: "২৪ ঘন্টা খোলা • ২ সেকেন্ডে ডেলিভারি • ১০০% নিশ্চিত টপ-আপ",
        imgUrl: ""
      },
      colors: {
        primary: "#ff3b4e",
        bg: "#f2f5fa",
        navy: "#0f2544",
        banner1: "#5a0714",
        banner2: "#190206"
      },
      links: {
        phone: "01700000000",
        yt: "https://youtube.com/",
        ig: "https://instagram.com/",
        tt: "https://tiktok.com/",
        tg: "https://t.me/",
        fb: "https://facebook.com/"
      },
      pay: {
        bkash: "01700000000",
        nagad: "01800000000",
        rocket: "01900000000"
      }
    };

    function loadAdmin(){
      document.getElementById("noticeInp").value = localStorage.getItem(KEYS.notice) || DEFAULTS.notice;

      const brand = JSON.parse(localStorage.getItem(KEYS.brand) || "null") || DEFAULTS.brand;
      document.getElementById("brandNameInp").value = brand.name || DEFAULTS.brand.name;
      document.getElementById("brandSubInp").value = brand.subText || DEFAULTS.brand.subText;
      document.getElementById("logoUrlInp").value = brand.logoUrl || "";
      previewLogo();

      const banner = JSON.parse(localStorage.getItem(KEYS.banner) || "null") || DEFAULTS.banner;
      document.getElementById("bannerBadgeInp").value = banner.badge || DEFAULTS.banner.badge;
      document.getElementById("bannerTitleInp").value = banner.title || DEFAULTS.banner.title;
      document.getElementById("bannerSubInp").value = banner.subText || DEFAULTS.banner.subText;
      document.getElementById("bannerImgInp").value = banner.imgUrl || "";
      previewBanner();

      const colors = JSON.parse(localStorage.getItem(KEYS.colors) || "null") || DEFAULTS.colors;
      document.getElementById("primaryColorInp").value = colors.primary || DEFAULTS.colors.primary;
      document.getElementById("bgColorInp").value = colors.bg || DEFAULTS.colors.bg;
      document.getElementById("navyColorInp").value = colors.navy || DEFAULTS.colors.navy;
      document.getElementById("bannerColor1Inp").value = colors.banner1 || DEFAULTS.colors.banner1;
      document.getElementById("bannerColor2Inp").value = colors.banner2 || DEFAULTS.colors.banner2;

      const links = JSON.parse(localStorage.getItem(KEYS.links) || "null") || DEFAULTS.links;
      document.getElementById("phoneInp").value = links.phone || "";
      document.getElementById("ytInp").value = links.yt || "";
      document.getElementById("igInp").value = links.ig || "";
      document.getElementById("ttInp").value = links.tt || "";
      document.getElementById("tgInp").value = links.tg || "";
      document.getElementById("fbInp").value = links.fb || "";

      const pay = JSON.parse(localStorage.getItem(KEYS.pay) || "null") || DEFAULTS.pay;
      document.getElementById("bkashInp").value = pay.bkash || "";
      document.getElementById("nagadInp").value = pay.nagad || "";
      document.getElementById("rocketInp").value = pay.rocket || "";

      renderOrders();
    }

    function handleFileUpload(e, targetInputId, cb){
      const file = e.target.files && e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById(targetInputId).value = reader.result;
        if(cb) cb();
      };
      reader.readAsDataURL(file);
    }

    function previewLogo(){
      const url = document.getElementById("logoUrlInp").value.trim();
      const box = document.getElementById("logoPreview");
      box.innerHTML = url
        ? `<img src="${url}" alt="Logo Preview" />`
        : `<span style="font-size:12px;color:#64748b">Default Text Logo Active</span>`;
    }

    function previewBanner(){
      const url = document.getElementById("bannerImgInp").value.trim();
      const box = document.getElementById("bannerPreview");
      box.innerHTML = url
        ? `<img src="${url}" alt="Banner Preview" />`
        : `<span style="font-size:12px;color:#64748b">Default Gradient Banner Active</span>`;
    }

    function saveBranding(){
      const data = {
        name: document.getElementById("brandNameInp").value.trim() || DEFAULTS.brand.name,
        subText: document.getElementById("brandSubInp").value.trim() || DEFAULTS.brand.subText,
        logoUrl: document.getElementById("logoUrlInp").value.trim()
      };
      localStorage.setItem(KEYS.brand, JSON.stringify(data));
      showToast("Logo & Brand সেভ হয়েছে!");
    }

    function saveBanner(){
      const data = {
        badge: document.getElementById("bannerBadgeInp").value.trim() || DEFAULTS.banner.badge,
        title: document.getElementById("bannerTitleInp").value.trim() || DEFAULTS.banner.title,
        subText: document.getElementById("bannerSubInp").value.trim() || DEFAULTS.banner.subText,
        imgUrl: document.getElementById("bannerImgInp").value.trim()
      };
      localStorage.setItem(KEYS.banner, JSON.stringify(data));
      showToast("Banner আপডেট হয়েছে!");
    }

    function saveColors(){
      const data = {
        primary: document.getElementById("primaryColorInp").value,
        bg: document.getElementById("bgColorInp").value,
        navy: document.getElementById("navyColorInp").value,
        banner1: document.getElementById("bannerColor1Inp").value,
        banner2: document.getElementById("bannerColor2Inp").value
      };
      localStorage.setItem(KEYS.colors, JSON.stringify(data));
      showToast("Colour Theme সেভ হয়েছে!");
    }

    function savePaymentAndNotice(){
      const payData = {
        bkash: document.getElementById("bkashInp").value.trim(),
        nagad: document.getElementById("nagadInp").value.trim(),
        rocket: document.getElementById("rocketInp").value.trim()
      };
      localStorage.setItem(KEYS.pay, JSON.stringify(payData));

      const noticeVal = document.getElementById("noticeInp").value.trim();
      if(noticeVal){
        localStorage.setItem(KEYS.notice, noticeVal);
      }
      showToast("Payment Numbers & Notice আপডেট হয়েছে!");
    }

    function saveLinks(){
      const data = {
        phone: document.getElementById("phoneInp").value.trim(),
        yt: document.getElementById("ytInp").value.trim(),
        ig: document.getElementById("igInp").value.trim(),
        tt: document.getElementById("ttInp").value.trim(),
        tg: document.getElementById("tgInp").value.trim(),
        fb: document.getElementById("fbInp").value.trim()
      };
      localStorage.setItem(KEYS.links, JSON.stringify(data));
      showToast("All Links & Numbers সেভ হয়েছে!");
    }

    function resetAllSettings(){
      Object.values(KEYS).forEach(k => {
        if(k !== KEYS.orders) localStorage.removeItem(k);
      });
      loadAdmin();
      showToast("Default সেটিংসে ফিরে গেছে!");
    }

    function getOrders(){
      try { return JSON.parse(localStorage.getItem(KEYS.orders) || "[]"); }
      catch { return []; }
    }

    function setOrders(list){
      localStorage.setItem(KEYS.orders, JSON.stringify(list));
    }

    function renderOrders(){
      const list = getOrders();
      document.getElementById("stTotal").textContent = list.length;
      document.getElementById("stDone").textContent = list.filter(x => x.st === "Completed").length;
      const sales = list.filter(x => x.st === "Completed").reduce((sum, x) => sum + Number(x.tk || 0), 0);
      document.getElementById("stSales").textContent = sales + " TK";

      const box = document.getElementById("ordersBox");
      if(!list.length){
        box.innerHTML = "<p style='color:#64748b;font-size:13px'>এখনো কোনো অর্ডার আসেনি।</p>";
        return;
      }

      box.innerHTML = `
        <table>
          <tr>
            <th>Order ID</th><th>Product</th><th>Package</th><th>Account</th><th>Price</th><th>Status</th><th>Action</th>
          </tr>
          ${list.map((o, i) => {
            const cls = o.st === "Completed" ? "ok" : (o.st === "Cancelled" ? "cancel" : "wait");
            return `
              <tr>
                <td><strong>${o.id}</strong></td>
                <td>${o.prod}</td>
                <td>${o.pkg}</td>
                <td>${o.acc}</td>
                <td><strong>${o.tk} TK</strong></td>
                <td><span class="badge ${cls}">${o.st}</span></td>
                <td>
                  <button class="btn btn-green" onclick="setStatus(${i},'Completed')">Approve</button>
                  <button class="btn btn-gray" onclick="setStatus(${i},'Cancelled')">Cancel</button>
                </td>
              </tr>
            `;
          }).join("")}
        </table>
      `;
    }

    function setStatus(i, status){
      const list = getOrders();
      if(!list[i]) return;
      list[i].st = status;
      setOrders(list);
      renderOrders();
      showToast(`অর্ডার ${list[i].id} -> ${status}`);
    }

    function showToast(msg){
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.style.display = "block";
      clearTimeout(window._t);
      window._t = setTimeout(() => { t.style.display = "none"; }, 2500);
    }

    loadAdmin();
  </script>
</body>
</html>
