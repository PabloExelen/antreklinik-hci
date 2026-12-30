/* ==========================================================
   AntreKlinik — Full Client-Side Web Application
   Pure HTML + CSS + JavaScript • Persisted via localStorage
   ========================================================== */

(function () {
  const D = window.AK_DATA;
  const STORE_KEY = "antreklinik_app_v1";

  const ICO = {
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z"/><circle cx="7" cy="7" r="1.5"/></svg>',
    cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    chat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    qr: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    filter: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 6h16M7 12h10M10 18h4"/></svg>'
  };

  document.getElementById("tb-search-ico").innerHTML = ICO.search;
  document.getElementById("tb-bell-ico").innerHTML = ICO.bell;
  document.getElementById("mnav-home").innerHTML = ICO.home;
  document.getElementById("mnav-explore").innerHTML = ICO.search;
  document.getElementById("mnav-promos").innerHTML = ICO.tag;
  document.getElementById("mnav-bookings").innerHTML = ICO.cal;
  document.getElementById("mnav-profile").innerHTML = ICO.user;

  const todayISO = () => new Date().toISOString().slice(0, 10);
  const rp = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");
  const fmtDate = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso + "T00:00:00");
    const m = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${d.getDate()} ${m[d.getMonth()]} ${d.getFullYear()}`;
  };
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function loadStore() {
    try { const r = localStorage.getItem(STORE_KEY); return r ? JSON.parse(r) : null; } catch { return null; }
  }
  const saved = loadStore();

  const state = {
    route: "home",
    user: saved?.user || { ...D.defaultUser },
    isLoggedIn: saved ? !!saved.isLoggedIn : false,
    usersDb: saved?.usersDb || [{ ...D.defaultUser, password: "password123" }],
    favorites: saved?.favorites || ["d1", "d2"],
    bookings: saved?.bookings || [
      {
        id: "AK-2026-014", queueNo: "A-014", mentorId: "d1", mentorName: "dr. Arif Hidayat",
        subject: "Poli Umum", mode: "Offline", packLabel: "Konsultasi",
        date: todayISO(), slots: ["10.30"], total: 48000, paymentMethod: "QRIS",
        status: "aktif", reviewed: false, customerName: "Muhammad Yusuf"
      },
      {
        id: "AK-2026-009", queueNo: "G-009", mentorId: "d2", mentorName: "drg. Maya Safitri",
        subject: "Poli Gigi", mode: "Offline", packLabel: "Konsultasi",
        date: "2026-12-20", slots: ["14.00"], total: 78000, paymentMethod: "Saldo Sehat",
        status: "selesai", reviewed: false, customerName: "Muhammad Yusuf"
      }
    ],
    walletTx: saved?.walletTx || [
      { id: "TX-201", date: "20 Des 2026", label: "Booking drg. Maya Safitri", amount: -78000 },
      { id: "TX-200", date: "15 Des 2026", label: "Top Up Saldo Sehat", amount: 250000 }
    ],
    notifications: saved?.notifications || [
      { id: "n1", title: "Antrean A-014 Terkonfirmasi", body: "dr. Arif Hidayat • Hari ini pukul 10.30.", time: "15 mnt lalu", unread: true },
      { id: "n2", title: "Promo Sehat 20%", body: "Pakai kode SEHAT20 untuk kunjungan berikutnya.", time: "2 jam lalu", unread: true }
    ],
    mentorReviews: saved?.mentorReviews || {},
    chats: saved?.chats || {},
    search: "",
    fSubjects: [],
    fMode: "Semua",
    fCity: "Semua Lokasi",
    fMaxPrice: 95000,
    fTodayOnly: false,
    sortBy: "rating",
    viewMode: "list",
    travelMode: "motor",
    mapMentorId: "d1",
    promoSlide: 0,
    mentorId: "d1",
    packId: 1,
    bookMode: "Offline",
    bookDate: todayISO(),
    calOffset: 0,
    selectedSlots: ["09.30"],
    promoCode: "",
    payMethod: "QRIS",
    ckName: "",
    ckPhone: "",
    ckNotes: "",
    ckError: "",
    pendingPayment: null,
    lastBooking: null,
    bookingTab: "aktif"
  };

  let payTimer = null;

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        user: state.user, isLoggedIn: state.isLoggedIn, usersDb: state.usersDb,
        favorites: state.favorites, bookings: state.bookings, walletTx: state.walletTx,
        notifications: state.notifications, mentorReviews: state.mentorReviews, chats: state.chats
      }));
    } catch {}
  }

  function chime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f;
        g.gain.setValueAtTime(0.07, ctx.currentTime + i * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.3);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + i * 0.1); o.stop(ctx.currentTime + i * 0.1 + 0.32);
      });
    } catch {}
  }

  const mainEl = document.getElementById("app-main");
  const backdrop = document.getElementById("backdrop");
  const modalRoot = document.getElementById("modal-root");
  const drawerRoot = document.getElementById("drawer-root");
  const toastRoot = document.getElementById("toast-root");

  function toast(msg, type = "info") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = msg;
    toastRoot.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.2s"; setTimeout(() => el.remove(), 200); }, 2800);
  }

  function copyText(text, label = "Kode") {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(`${label} <b>${esc(text)}</b> disalin.`, "success")).catch(() => fallbackCopy(text, label));
    } else fallbackCopy(text, label);
  }
  function fallbackCopy(text, label) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      toast(`${label} <b>${esc(text)}</b> disalin.`, "success");
    } catch { toast(`Salin manual: <b>${esc(text)}</b>`); }
  }

  function closeOverlays() {
    backdrop.classList.add("hidden");
    modalRoot.classList.add("hidden");
    drawerRoot.classList.add("hidden");
  }
  function openModal(html) { closeOverlays(); backdrop.classList.remove("hidden"); modalRoot.innerHTML = html; modalRoot.classList.remove("hidden"); }
  function openDrawer(html) { closeOverlays(); backdrop.classList.remove("hidden"); drawerRoot.innerHTML = html; drawerRoot.classList.remove("hidden"); }
  backdrop.addEventListener("click", closeOverlays);

  const getMentor = (id) => D.mentors.find((m) => m.id === id) || D.mentors[0];
  const getMentorReviews = (m) => [...(state.mentorReviews[m.id] || []), ...m.reviews];

  function getLockedSlots(m, dateIso) {
    const locked = new Set(m.bookedSlots);
    state.bookings.forEach((b) => {
      if (b.mentorId === m.id && b.date === dateIso && b.status === "aktif") b.slots.forEach((s) => locked.add(s));
    });
    return locked;
  }

  function getFilteredMentors() {
    let list = D.mentors.slice();
    const q = state.search.trim().toLowerCase();
    if (q) list = list.filter((m) => m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q) || m.city.toLowerCase().includes(q) || m.subjects.some((s) => s.toLowerCase().includes(q)));
    if (state.fSubjects.length) list = list.filter((m) => m.subjects.some((s) => state.fSubjects.includes(s)));
    if (state.fMode !== "Semua") list = list.filter((m) => m.modes.includes(state.fMode));
    if (state.fCity !== "Semua Lokasi") list = list.filter((m) => m.city === state.fCity);
    list = list.filter((m) => m.pricePerHour <= state.fMaxPrice);
    if (state.fTodayOnly) list = list.filter((m) => m.availableToday);
    if (state.sortBy === "price-asc") list.sort((a, b) => a.pricePerHour - b.pricePerHour);
    else if (state.sortBy === "distance") list.sort((a, b) => a.distanceKm - b.distanceKm);
    else list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    return list;
  }

  function calcPricing(m) {
    const pack = D.packages.find((p) => p.id === state.packId) || D.packages[0];
    const base = m.pricePerHour * pack.mult;
    const packDiscount = Math.round((base * pack.discountPct) / 100);
    const afterPack = base - packDiscount;
    let promoDiscount = 0, promoApplied = "";
    const code = state.promoCode.trim().toUpperCase();
    const promo = D.promos.find((p) => p.code === code);
    if (promo && pack.mult >= promo.minHours && (!promo.modeOnly || promo.modeOnly === state.bookMode)) {
      promoDiscount = Math.min(Math.round((afterPack * promo.discountPercent) / 100), promo.maxDiscount);
      promoApplied = promo.code;
    } else if (state.isLoggedIn && !code) {
      promoDiscount = Math.min(Math.round(afterPack * 0.1), 20000);
      promoApplied = "MEMBER10";
    }
    const fee = 3000;
    const total = Math.max(0, afterPack - promoDiscount + fee);
    return { pack, base, packDiscount, promoDiscount, promoApplied, fee, total };
  }

  function go(route, opts = {}) {
    if (payTimer) { clearInterval(payTimer); payTimer = null; }
    closeOverlays();
    state.route = route;
    if (opts.mentorId) {
      state.mentorId = opts.mentorId;
      const m = getMentor(opts.mentorId);
      state.bookMode = m.modes[0];
      const locked = getLockedSlots(m, state.bookDate);
      const firstOpen = D.timeSlots.find((s) => !locked.has(s));
      state.selectedSlots = firstOpen ? [firstOpen] : [];
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    render();
  }

  function updateChrome() {
    const activeCount = state.bookings.filter((b) => b.status === "aktif").length;
    const unread = state.notifications.filter((n) => n.unread).length;
    document.querySelectorAll("[data-route]").forEach((btn) => {
      const r = btn.dataset.route;
      btn.classList.toggle("active", r === state.route || (r === "explore" && state.route === "detail"));
    });
    const tbCnt = document.getElementById("tb-booking-count");
    const mbCnt = document.getElementById("mnav-booking-badge");
    tbCnt.textContent = activeCount; mbCnt.textContent = activeCount;
    tbCnt.classList.toggle("hidden", activeCount === 0);
    mbCnt.classList.toggle("hidden", activeCount === 0);
    document.getElementById("tb-notif-dot").classList.toggle("hidden", unread === 0);
    document.getElementById("tb-wallet-text").textContent = state.isLoggedIn ? rp(state.user.balance) : "Saldo";
    document.getElementById("tb-user-label").textContent = state.isLoggedIn ? state.user.name.split(" ")[0] : "Masuk";
    document.getElementById("tb-user-avatar").textContent = state.isLoggedIn ? state.user.name.slice(0, 2).toUpperCase() : "AK";
    document.getElementById("global-search").value = state.search;
  }

  function doctorCardHTML(m) {
    const isFav = state.favorites.includes(m.id);
    const revCount = m.reviewsCount + (state.mentorReviews[m.id] || []).length;
    return `
      <article class="mentor-card" data-open-mentor="${m.id}">
        <div class="mc-top">
          <div class="avatar" style="background:${m.bg};color:${m.color};">
            ${m.initials}
            ${m.verified ? `<span class="verified-pip" title="Dokter Terverifikasi">✓</span>` : ""}
          </div>
          <div class="mc-head-info">
            <h3 class="mc-name">${esc(m.name)}</h3>
            <p class="mc-role">${esc(m.role)}</p>
            <div class="mc-meta">
              <span class="mc-star">★ ${m.rating.toFixed(1)}</span>
              <span>(${revCount})</span>
              <span>• ${m.city === "Telemedisin" ? "Online" : m.distanceKm + " km"}</span>
            </div>
          </div>
          <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-fav="${m.id}" title="Simpan">${isFav ? "♥" : "♡"}</button>
        </div>
        <div class="tags">
          ${m.subjects.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
          ${m.availableToday ? `<span class="badge badge-primary">Buka Hari Ini</span>` : `<span class="badge badge-gray">Penuh Hari Ini</span>`}
        </div>
        <p class="mc-bio">${esc(m.bio)}</p>
        <div class="mc-foot">
          <span class="price">${rp(m.pricePerHour)}<small>/sesi</small></span>
          <button type="button" class="btn btn-primary btn-sm" data-open-mentor="${m.id}">Ambil Antrean</button>
        </div>
      </article>
    `;
  }

  function bindCardEvents(root = mainEl) {
    root.querySelectorAll("[data-open-mentor]").forEach((el) => {
      el.onclick = (e) => { if (e.target.closest("[data-fav]")) return; go("detail", { mentorId: el.dataset.openMentor }); };
    });
    root.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.dataset.fav;
        if (state.favorites.includes(id)) { state.favorites = state.favorites.filter((x) => x !== id); toast("Dihapus dari favorit."); }
        else { state.favorites.push(id); toast("Dokter disimpan ke favorit.", "success"); }
        persist(); render();
      };
    });
  }

  function viewHome() {
    const p = D.promos[state.promoSlide % D.promos.length];
    mainEl.innerHTML = `
      <div class="container">
        <section class="hero-grid">
          <div class="hero-card">
            <div>
              <span class="hero-badge">Layanan Antrean Klinik & Telemedisin</span>
              <h1 class="hero-title">Ambil Nomor Antrean Klinik,<br>Datang Tepat Saat Giliranmu</h1>
              <p class="hero-sub">Cek jadwal praktik dokter real-time, pilih poli sesuai kebutuhan, dan bayar non-tunai tanpa antre panjang di ruang tunggu.</p>
              <form class="hero-search" id="hero-search-form">
                <input type="text" id="hero-search-input" placeholder="Cari dokter, poli gigi, anak, atau klinik..." value="${esc(state.search)}" />
                <button type="submit" class="btn btn-primary">Cari Dokter</button>
              </form>
            </div>
            <div class="hero-stats">
              <span><strong>${D.mentors.length}</strong> Dokter Aktif</span>
              <span><strong>4.9★</strong> Kepuasan Pasien</span>
              <span><strong>3.800+</strong> Antrean Selesai</span>
            </div>
          </div>

          <div class="promo-side" style="background:${p.gradient};">
            <div>
              <span class="promo-side-badge">${p.badge}</span>
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
            </div>
            <div>
              <div class="promo-code-row">
                <span>${p.code}</span>
                <button class="btn btn-sm" style="background:#fff;color:#0f172a;padding:4px 10px;" id="hero-copy-promo">Salin</button>
              </div>
              <div class="carousel-dots">
                ${D.promos.slice(0, 4).map((_, i) => `<button class="carousel-dot ${i === state.promoSlide ? "active" : ""}" data-pslide="${i}"></button>`).join("")}
              </div>
            </div>
          </div>
        </section>

        <section class="sec">
          <div class="cat-grid">
            ${D.categories.map((c, i) => `
              <button class="cat-item" data-cat="${i}">
                <span class="cat-ico" style="background:${c.bg};color:${c.fg};">${c.ico}</span>
                <span class="cat-label">${c.label}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="sec">
          <div class="sec-head">
            <div>
              <h2 class="sec-title">Dokter & Klinik Populer</h2>
              <p class="sec-sub">Tersedia layanan tatap muka di klinik dan konsultasi online</p>
            </div>
            <button class="link-btn" id="home-see-all">Lihat Semua (${D.mentors.length}) →</button>
          </div>
          <div class="mentor-grid">${D.mentors.slice(0, 6).map(doctorCardHTML).join("")}</div>
        </section>

        <section class="sec">
          <div class="sec-head">
            <div>
              <h2 class="sec-title">Pengalaman Pasien</h2>
              <p class="sec-sub">Lebih nyaman mengatur waktu kunjungan klinik</p>
            </div>
          </div>
          <div class="review-grid">
            ${D.testimonials.map((t) => `
              <div class="card review-card">
                <span class="mc-star">★★★★★</span>
                <p>“${esc(t.text)}”</p>
                <div class="review-author">${esc(t.name)}<small>${esc(t.role)}</small></div>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
    document.getElementById("hero-search-form").onsubmit = (e) => { e.preventDefault(); state.search = document.getElementById("hero-search-input").value; go("explore"); };
    document.getElementById("hero-copy-promo").onclick = () => { state.promoCode = p.code; copyText(p.code, "Kode promo"); };
    mainEl.querySelectorAll("[data-pslide]").forEach((dot) => { dot.onclick = () => { state.promoSlide = Number(dot.dataset.pslide); viewHome(); }; });
    mainEl.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.onclick = () => {
        const c = D.categories[Number(btn.dataset.cat)];
        if (c.route) go(c.route);
        else if (c.subject) { state.fSubjects = [c.subject]; state.fMode = "Semua"; go("explore"); }
        else if (c.mode) { state.fMode = c.mode; state.fSubjects = []; go("explore"); }
      };
    });
    document.getElementById("home-see-all").onclick = () => { state.fSubjects = []; go("explore"); };
    bindCardEvents();
  }

  function filterFormHTML() {
    return `
      <div class="filter-group">
        <h4>Poli / Spesialisasi</h4>
        ${D.subjects.map((s) => `<label class="check-row"><input type="checkbox" class="flt-sub" value="${s}" ${state.fSubjects.includes(s) ? "checked" : ""} /><span>${s}</span></label>`).join("")}
      </div>
      <div class="filter-group">
        <h4>Layanan</h4>
        <select class="select" style="width:100%;" id="flt-mode">
          ${["Semua", "Offline", "Online"].map((m) => `<option value="${m}" ${state.fMode === m ? "selected" : ""}>${m === "Offline" ? "Kunjungan Klinik" : m === "Online" ? "Telemedisin Online" : "Semua"}</option>`).join("")}
        </select>
      </div>
      <div class="filter-group">
        <h4>Kota / Area</h4>
        <select class="select" style="width:100%;" id="flt-city">${D.cities.map((c) => `<option value="${c}" ${state.fCity === c ? "selected" : ""}>${c}</option>`).join("")}</select>
      </div>
      <div class="filter-group">
        <h4>Biaya Maksimal: <span style="color:var(--primary-dark);" id="flt-price-lbl">${rp(state.fMaxPrice)}</span></h4>
        <input type="range" id="flt-price" min="35000" max="95000" step="5000" value="${state.fMaxPrice}" style="width:100%;accent-color:var(--primary);" />
      </div>
      <div class="filter-group">
        <label class="check-row"><input type="checkbox" id="flt-today" ${state.fTodayOnly ? "checked" : ""} /><span><b>Buka Hari Ini</b></span></label>
      </div>
      <button class="btn btn-outline btn-full btn-sm" id="flt-reset">Reset Filter</button>
    `;
  }

  function bindFilterInputs(scope) {
    scope.querySelectorAll(".flt-sub").forEach((ch) => { ch.onchange = () => { state.fSubjects = Array.from(scope.querySelectorAll(".flt-sub:checked")).map((i) => i.value); render(); }; });
    const mode = scope.querySelector("#flt-mode"); if (mode) mode.onchange = () => { state.fMode = mode.value; render(); };
    const city = scope.querySelector("#flt-city"); if (city) city.onchange = () => { state.fCity = city.value; render(); };
    const price = scope.querySelector("#flt-price");
    if (price) {
      price.oninput = () => { state.fMaxPrice = Number(price.value); const lbl = scope.querySelector("#flt-price-lbl"); if (lbl) lbl.textContent = rp(state.fMaxPrice); };
      price.onchange = () => render();
    }
    const today = scope.querySelector("#flt-today"); if (today) today.onchange = () => { state.fTodayOnly = today.checked; render(); };
    const rst = scope.querySelector("#flt-reset");
    if (rst) rst.onclick = () => { state.search = ""; state.fSubjects = []; state.fMode = "Semua"; state.fCity = "Semua Lokasi"; state.fMaxPrice = 95000; state.fTodayOnly = false; closeOverlays(); render(); };
  }

  function viewExplore() {
    const list = getFilteredMentors();
    mainEl.innerHTML = `
      <div class="container">
        <div class="breadcrumbs"><button id="bc-home">Beranda</button> <span>/</span> <span>Cari Dokter</span></div>
        <div class="explore-layout">
          <aside class="filter-sidebar" id="desktop-filters"><h3 style="margin:0 0 12px;font-size:15px;">Filter Pencarian</h3>${filterFormHTML()}</aside>
          <div>
            <div class="toolbar">
              <div>
                <h1 class="sec-title">Daftar Dokter & Klinik (${list.length})</h1>
                <p class="sec-sub">${state.search ? `Hasil untuk “${esc(state.search)}”` : "Pilih poli, lokasi klinik, dan jam praktik"}</p>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm mobile-filter-btn" id="btn-mob-filter">${ICO.filter} Filter</button>
                <div class="segmented">
                  <button class="seg-btn ${state.viewMode === "list" ? "active" : ""}" data-vm="list">Daftar</button>
                  <button class="seg-btn ${state.viewMode === "map" ? "active" : ""}" data-vm="map">Peta Klinik</button>
                </div>
                <select class="select" id="exp-sort">
                  <option value="rating" ${state.sortBy === "rating" ? "selected" : ""}>Rating Tertinggi</option>
                  <option value="price-asc" ${state.sortBy === "price-asc" ? "selected" : ""}>Biaya Termurah</option>
                  <option value="distance" ${state.sortBy === "distance" ? "selected" : ""}>Jarak Terdekat</option>
                </select>
              </div>
            </div>
            ${state.viewMode === "list" ? (
              list.length === 0 ? `<div class="empty-state"><div style="font-size:32px;">🩺</div><p>Tidak ada dokter yang sesuai filter.</p><button class="btn btn-green btn-sm" id="empty-reset">Reset Filter</button></div>`
              : `<div class="mentor-grid" style="grid-template-columns:repeat(auto-fill,minmax(265px,1fr));">${list.map(doctorCardHTML).join("")}</div>`
            ) : renderMapHTML(list)}
          </div>
        </div>
      </div>
    `;
    document.getElementById("bc-home").onclick = () => go("home");
    bindFilterInputs(document.getElementById("desktop-filters"));
    document.getElementById("exp-sort").onchange = (e) => { state.sortBy = e.target.value; viewExplore(); };
    mainEl.querySelectorAll("[data-vm]").forEach((b) => { b.onclick = () => { state.viewMode = b.dataset.vm; viewExplore(); }; });
    const mf = document.getElementById("btn-mob-filter");
    if (mf) mf.onclick = () => { openDrawer(`<div class="ov-head"><h3>Filter Dokter</h3><button class="close-btn" id="cl-flt">×</button></div>${filterFormHTML()}`); drawerRoot.querySelector("#cl-flt").onclick = closeOverlays; bindFilterInputs(drawerRoot); };
    const er = document.getElementById("empty-reset");
    if (er) er.onclick = () => { state.search = ""; state.fSubjects = []; state.fMode = "Semua"; state.fCity = "Semua Lokasi"; state.fMaxPrice = 95000; state.fTodayOnly = false; viewExplore(); };
    if (state.viewMode === "map") bindMapEvents();
    bindCardEvents();
  }

  function renderMapHTML(list) {
    const sel = list.find((m) => m.id === state.mapMentorId) || list[0] || D.mentors[0];
    const ux = 16, uy = 50;
    const speed = { motor: 28, mobil: 22, jalan: 5 }[state.travelMode];
    const eta = sel.city === "Telemedisin" ? 0 : Math.max(4, Math.round((sel.distanceKm / speed) * 60));
    return `
      <div class="map-wrap">
        <svg viewBox="0 0 100 60" width="100%" height="320" style="display:block;background:#e6f4f0;">
          <path d="M0 18 L100 14 M0 42 L100 38 M24 0 L28 60 M56 0 L52 60 M82 0 L78 60" stroke="#fff" stroke-width="2.6" fill="none"/>
          <line x1="${ux}" y1="${uy}" x2="${sel.mapX}" y2="${Math.min(54, sel.mapY * 0.8)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="2.5 2"/>
          <circle cx="${ux}" cy="${uy}" r="4.5" fill="rgba(5,150,105,0.2)"><animate attributeName="r" values="3;7;3" dur="2s" repeatCount="indefinite"/></circle>
          <circle cx="${ux}" cy="${uy}" r="2.2" fill="#059669" stroke="#fff" stroke-width="0.9"/>
          <text x="${ux}" y="${uy + 6.5}" font-size="2.8" text-anchor="middle" fill="#047857" font-weight="700">Lokasi Anda</text>
          ${list.map((m) => {
            const my = Math.min(54, m.mapY * 0.8), act = m.id === sel.id;
            return `<g data-pin="${m.id}" style="cursor:pointer;"><circle cx="${m.mapX}" cy="${my}" r="${act ? 4.4 : 3.2}" fill="${act ? "#0284c7" : "#0f172a"}" stroke="#fff" stroke-width="1"/><text x="${m.mapX}" y="${my + 1.1}" font-size="2.4" text-anchor="middle" fill="#fff" font-weight="800">${m.initials}</text></g>`;
          }).join("")}
        </svg>
        <div class="map-detail-bar">
          <div><strong>${esc(sel.name)}</strong><div style="font-size:12px;color:var(--muted);">${esc(sel.locationDetail)} • ${sel.city === "Telemedisin" ? "Online" : sel.distanceKm + " km"}</div></div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="segmented">${[["motor", "Motor"], ["mobil", "Mobil"], ["jalan", "Jalan"]].map(([k, l]) => `<button class="seg-btn ${state.travelMode === k ? "active" : ""}" data-tr="${k}">${l}</button>`).join("")}</div>
            <span class="badge badge-primary">${eta === 0 ? "Online Instan" : `±${eta} mnt`}</span>
            <button class="btn btn-primary btn-sm" data-open-mentor="${sel.id}">Lihat Jadwal</button>
          </div>
        </div>
      </div>
    `;
  }
  function bindMapEvents() {
    mainEl.querySelectorAll("[data-pin]").forEach((g) => { g.onclick = () => { state.mapMentorId = g.dataset.pin; viewExplore(); }; });
    mainEl.querySelectorAll("[data-tr]").forEach((b) => { b.onclick = () => { state.travelMode = b.dataset.tr; viewExplore(); }; });
  }

  function viewPromos() {
    mainEl.innerHTML = `
      <div class="container">
        <div class="sec-head"><div><h1 class="sec-title">Promo & Voucher Kesehatan</h1><p class="sec-sub">Gunakan kode voucher saat memesan nomor antrean</p></div></div>
        <div class="promo-grid">
          ${D.promos.map((p) => `
            <div class="card" style="padding:0;overflow:hidden;display:flex;flex-direction:column;">
              <div style="background:${p.gradient};color:#fff;padding:16px;">
                <span class="promo-side-badge">${p.badge}</span>
                <h3 style="margin:8px 0 4px;font-size:17px;">${p.title}</h3>
                <p style="margin:0;font-size:12px;opacity:0.92;">${p.desc}</p>
              </div>
              <div style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;">
                <div><div style="font-size:10.5px;color:var(--muted);">Berlaku s.d. ${p.validUntil}</div><strong style="font-size:13.5px;color:var(--primary-dark);">${p.code}</strong></div>
                <button class="btn btn-soft btn-sm" data-use-promo="${p.code}">Pakai</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    mainEl.querySelectorAll("[data-use-promo]").forEach((b) => { b.onclick = () => { state.promoCode = b.dataset.usePromo; copyText(b.dataset.usePromo, "Voucher"); }; });
  }

  function buildCalendarHTML() {
    const now = new Date();
    const vd = new Date(now.getFullYear(), now.getMonth() + state.calOffset, 1);
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const first = (vd.getDay() + 6) % 7;
    const days = new Date(vd.getFullYear(), vd.getMonth() + 1, 0).getDate();
    const td = todayISO();
    let html = "";
    for (let i = 0; i < first; i++) html += `<div class="cal-day empty"></div>`;
    for (let d = 1; d <= days; d++) {
      const iso = `${vd.getFullYear()}-${String(vd.getMonth() + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const past = iso < td;
      html += `<button type="button" class="cal-day ${past ? "past" : ""} ${iso === state.bookDate ? "selected" : ""}" ${past ? "disabled" : ""} data-bdate="${iso}">${d}</button>`;
    }
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="cal-p">‹</button>
        <strong style="font-size:13px;">${months[vd.getMonth()]} ${vd.getFullYear()}</strong>
        <button type="button" class="btn btn-outline btn-sm" id="cal-n">›</button>
      </div>
      <div class="cal-grid">${["Se", "Se", "Ra", "Ka", "Ju", "Sa", "Mi"].map((h) => `<div class="cal-head">${h}</div>`).join("")}${html}</div>
    `;
  }

  function viewDetail() {
    const m = getMentor(state.mentorId);
    const locked = getLockedSlots(m, state.bookDate);
    state.selectedSlots = state.selectedSlots.filter((s) => !locked.has(s));
    const p = calcPricing(m);
    const reviews = getMentorReviews(m);
    const isFav = state.favorites.includes(m.id);

    mainEl.innerHTML = `
      <div class="container">
        <div class="breadcrumbs"><button id="bc-home">Beranda</button> <span>/</span><button id="bc-exp">Cari Dokter</button> <span>/</span><span>${esc(m.name)}</span></div>
        <div class="detail-layout">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
                <div class="avatar lg" style="background:${m.bg};color:${m.color};">${m.initials}${m.verified ? `<span class="verified-pip">✓</span>` : ""}</div>
                <div style="flex:1;min-width:180px;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><h1 style="margin:0;font-size:21px;">${esc(m.name)}</h1><span class="badge badge-primary">STR Terverifikasi</span></div>
                  <div style="font-size:13px;color:var(--text-2);margin:3px 0;">${esc(m.role)}</div>
                  <div style="font-size:12px;color:var(--muted);">${esc(m.university)} • ${esc(m.locationDetail)}</div>
                </div>
                <div style="display:flex;gap:8px;">
                  <button class="btn btn-outline btn-sm" id="dt-fav">${isFav ? "♥ Tersimpan" : "♡ Simpan"}</button>
                  <button class="btn btn-soft btn-sm" id="dt-chat">${ICO.chat} Tanya</button>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px;">
                <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:10px;text-align:center;"><strong style="font-size:17px;color:var(--primary-dark);">★ ${m.rating.toFixed(1)}</strong><div style="font-size:11px;color:var(--muted);">${m.reviewsCount + (state.mentorReviews[m.id] || []).length} ulasan</div></div>
                <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:10px;text-align:center;"><strong style="font-size:17px;color:var(--primary-dark);">${m.sessionsDone}+</strong><div style="font-size:11px;color:var(--muted);">Pasien dilayani</div></div>
                <div style="background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:10px;text-align:center;"><strong style="font-size:17px;color:var(--primary-dark);">${m.city === "Telemedisin" ? "Online" : m.distanceKm + " km"}</strong><div style="font-size:11px;color:var(--muted);">Lokasi klinik</div></div>
              </div>
            </div>
            <div class="card">
              <h2 class="sec-title" style="margin-bottom:8px;">Profil & Fasilitas Klinik</h2>
              <p style="margin:0 0 10px;font-size:13px;color:var(--text-2);line-height:1.6;">${esc(m.bio)} ${esc(m.experience)}.</p>
              <div class="tags">${m.subjects.map((s) => `<span class="badge badge-primary">${esc(s)}</span>`).join("")}${m.facilities.map((f) => `<span class="tag">✓ ${esc(f)}</span>`).join("")}</div>
            </div>
            <div class="card">
              <h2 class="sec-title" style="margin-bottom:10px;">Ulasan Pasien (${reviews.length})</h2>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${reviews.map((r) => `<div style="padding:11px;background:#f8fafc;border:1px solid var(--border);border-radius:11px;"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><strong style="font-size:12.5px;">${esc(r.author)} <span style="font-weight:500;color:var(--muted);">• ${esc(r.campus)}</span></strong><span class="mc-star">${"★".repeat(r.rating)}</span></div><p style="margin:0;font-size:12.5px;color:var(--text-2);">${esc(r.comment)}</p><div style="font-size:10.5px;color:var(--muted);margin-top:4px;">${esc(r.date)}</div></div>`).join("")}
              </div>
            </div>
          </div>

          <aside class="booking-panel">
            <h2 class="sec-title" style="margin-bottom:4px;">Ambil Nomor Antrean</h2>
            <p class="sec-sub" style="margin-bottom:12px;">${rp(m.pricePerHour)} / kunjungan • Jadwal real-time</p>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Jenis Layanan</div>
            <div class="pack-grid">${D.packages.map((pk) => `<button type="button" class="pack-btn ${state.packId === pk.id ? "active" : ""}" data-pack="${pk.id}"><strong>${pk.label}</strong><span>${pk.sub}</span></button>`).join("")}</div>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Mode Konsultasi</div>
            <div class="segmented" style="width:100%;margin-bottom:12px;">${m.modes.map((md) => `<button type="button" class="seg-btn ${state.bookMode === md ? "active" : ""}" style="flex:1;" data-bmode="${md}">${md === "Offline" ? "Klinik" : "Online"}</button>`).join("")}</div>
            <div style="margin-bottom:12px;">${buildCalendarHTML()}</div>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-2);">Pilih Jam Kedatangan (${fmtDate(state.bookDate)})</div>
            <div class="legend-row"><span><i class="legend-dot" style="background:#fff;"></i>Kosong</span><span><i class="legend-dot" style="background:#0284c7;border-color:#0284c7;"></i>Dipilih</span><span><i class="legend-dot" style="background:#ffe4e6;border-color:#fecdd3;"></i>Penuh</span></div>
            <div class="slot-grid">${D.timeSlots.map((s) => `<button type="button" class="slot-btn ${locked.has(s) ? "booked" : ""} ${state.selectedSlots.includes(s) ? "selected" : ""}" ${locked.has(s) ? "disabled" : ""} data-slot="${s}">${s}</button>`).join("")}</div>
            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);">
              <div class="summary-row"><span>Biaya Layanan</span><b>${rp(p.base - p.packDiscount)}</b></div>
              <button class="btn btn-primary btn-full" style="margin-top:6px;" id="dt-book">Lanjutkan Pendaftaran</button>
            </div>
          </aside>
        </div>
      </div>
    `;
    document.getElementById("bc-home").onclick = () => go("home");
    document.getElementById("bc-exp").onclick = () => go("explore");
    document.getElementById("dt-fav").onclick = () => { if (state.favorites.includes(m.id)) state.favorites = state.favorites.filter((x) => x !== m.id); else state.favorites.push(m.id); persist(); viewDetail(); };
    document.getElementById("dt-chat").onclick = () => openChatModal(m);
    mainEl.querySelectorAll("[data-pack]").forEach((b) => { b.onclick = () => { state.packId = Number(b.dataset.pack); viewDetail(); }; });
    mainEl.querySelectorAll("[data-bmode]").forEach((b) => { b.onclick = () => { state.bookMode = b.dataset.bmode; viewDetail(); }; });
    document.getElementById("cal-p").onclick = () => { state.calOffset = Math.max(0, state.calOffset - 1); viewDetail(); };
    document.getElementById("cal-n").onclick = () => { state.calOffset += 1; viewDetail(); };
    mainEl.querySelectorAll("[data-bdate]").forEach((b) => { b.onclick = () => { state.bookDate = b.dataset.bdate; viewDetail(); }; });
    mainEl.querySelectorAll("[data-slot]").forEach((b) => { b.onclick = () => { state.selectedSlots = [b.dataset.slot]; viewDetail(); }; });
    document.getElementById("dt-book").onclick = () => {
      if (!state.selectedSlots.length) { toast("Pilih jam kedatangan terlebih dahulu.", "error"); return; }
      if (state.isLoggedIn && !state.ckName) { state.ckName = state.user.name; state.ckPhone = state.user.phone; }
      state.ckError = ""; go("checkout");
    };
  }

  function viewCheckout() {
    const m = getMentor(state.mentorId);
    const p = calcPricing(m);
    const methods = [
      { id: "QRIS", ico: "▦", label: "QRIS Instan" },
      { id: "Saldo Sehat", ico: "💰", label: `Saldo (${rp(state.user.balance)})` },
      { id: "GoPay", ico: "💳", label: "GoPay" },
      { id: "Transfer Bank", ico: "🏦", label: "Transfer VA" }
    ];
    mainEl.innerHTML = `
      <div class="container">
        <div class="breadcrumbs"><button id="ck-back">← Kembali</button> <span>/</span> <span>Konfirmasi Antrean</span></div>
        <h1 class="sec-title" style="margin-bottom:14px;">Konfirmasi & Pembayaran</h1>
        <div class="checkout-layout">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <h2 class="sec-title" style="font-size:15px;">Data Pasien</h2>
                ${state.isLoggedIn ? `<span class="badge badge-primary">Autofill Akun</span>` : `<button class="link-btn" id="ck-login-btn">Masuk / Daftar</button>`}
              </div>
              ${state.ckError ? `<div class="alert-err">${esc(state.ckError)}</div>` : ""}
              <div class="field"><label>Nama Lengkap Pasien</label><input class="input" id="ck-name" value="${esc(state.ckName)}" placeholder="Masukkan nama lengkap" /></div>
              <div class="field"><label>Nomor WhatsApp</label><input class="input" id="ck-phone" value="${esc(state.ckPhone)}" placeholder="0812xxxxxxxx" /></div>
              <div class="field" style="margin-bottom:0;"><label>Keluhan Singkat (Opsional)</label><input class="input" id="ck-notes" value="${esc(state.ckNotes)}" placeholder="Contoh: Demam sejak kemarin malam" /></div>
            </div>
            <div class="card">
              <h2 class="sec-title" style="font-size:15px;margin-bottom:10px;">Metode Pembayaran</h2>
              <div class="pay-grid">${methods.map((mt) => `<button type="button" class="pay-opt ${state.payMethod === mt.id ? "active" : ""}" data-pm="${mt.id}"><span>${mt.ico}</span><span>${mt.label}</span></button>`).join("")}</div>
            </div>
          </div>
          <aside class="card" style="position:sticky;top:82px;">
            <h2 class="sec-title" style="font-size:15px;margin-bottom:10px;">Ringkasan Antrean</h2>
            <div style="padding:10px;background:#f8fafc;border-radius:10px;margin-bottom:12px;font-size:12.5px;">
              <strong>${esc(m.name)}</strong>
              <div style="color:var(--muted);">${esc(m.subjects[0])} • ${state.bookMode} • ${p.pack.label}</div>
              <div style="margin-top:4px;">📅 <b>${fmtDate(state.bookDate)}</b> &nbsp;•&nbsp; ⏰ <b>${state.selectedSlots.join(", ")}</b></div>
            </div>
            <div style="display:flex;gap:8px;margin-bottom:10px;">
              <input class="input" id="ck-promo" placeholder="Kode promo (SEHAT20)" value="${esc(state.promoCode)}" />
              <button class="btn btn-green btn-sm" id="ck-apply">Pakai</button>
            </div>
            ${p.promoApplied ? `<div style="font-size:11.5px;color:var(--primary-dark);font-weight:600;margin-bottom:8px;">✓ Voucher ${p.promoApplied} aktif</div>` : ""}
            <div class="summary-row"><span>Biaya Konsultasi</span><span>${rp(p.base)}</span></div>
            ${p.packDiscount > 0 ? `<div class="summary-row" style="color:var(--primary-dark);"><span>Hemat Paket</span><span>- ${rp(p.packDiscount)}</span></div>` : ""}
            ${p.promoDiscount > 0 ? `<div class="summary-row" style="color:var(--primary-dark);"><span>Diskon Voucher</span><span>- ${rp(p.promoDiscount)}</span></div>` : ""}
            <div class="summary-row"><span>Biaya Administrasi</span><span>${rp(p.fee)}</span></div>
            <div class="summary-row total"><span>Total Bayar</span><span>${rp(p.total)}</span></div>
            <button class="btn btn-primary btn-full" style="margin-top:10px;" id="ck-pay">Lanjutkan Pembayaran</button>
          </aside>
        </div>
      </div>
    `;
    document.getElementById("ck-back").onclick = () => go("detail");
    const lb = document.getElementById("ck-login-btn"); if (lb) lb.onclick = () => openAuthModal("login", () => { state.ckName = state.user.name; state.ckPhone = state.user.phone; viewCheckout(); });
    document.getElementById("ck-name").oninput = (e) => state.ckName = e.target.value;
    document.getElementById("ck-phone").oninput = (e) => state.ckPhone = e.target.value;
    document.getElementById("ck-notes").oninput = (e) => state.ckNotes = e.target.value;
    document.getElementById("ck-apply").onclick = () => { state.promoCode = document.getElementById("ck-promo").value.trim().toUpperCase(); viewCheckout(); };
    mainEl.querySelectorAll("[data-pm]").forEach((b) => { b.onclick = () => { state.payMethod = b.dataset.pm; viewCheckout(); }; });
    document.getElementById("ck-pay").onclick = () => {
      if (state.ckName.trim().length < 3) { state.ckError = "Nama lengkap minimal 3 karakter."; viewCheckout(); return; }
      if (!/^[0-9+\-\s]{8,15}$/.test(state.ckPhone.trim())) { state.ckError = "Nomor WhatsApp harus 8–15 digit angka."; viewCheckout(); return; }
      if (state.payMethod === "Saldo Sehat" && state.user.balance < p.total) { state.ckError = "Saldo Sehat belum cukup. Silakan Top Up atau pilih QRIS."; viewCheckout(); return; }
      const qNo = `${m.subjects[0].slice(5, 6).toUpperCase() || "A"}-${String(Math.floor(15 + Math.random() * 80)).padStart(3, "0")}`;
      const bk = {
        id: "AK-2026-" + qNo.slice(-3), queueNo: qNo, mentorId: m.id, mentorName: m.name,
        subject: m.subjects[0], mode: state.bookMode, packLabel: p.pack.label,
        date: state.bookDate, slots: state.selectedSlots.slice(), total: p.total,
        paymentMethod: state.payMethod, status: "aktif", reviewed: false,
        customerName: state.ckName.trim(), notes: state.ckNotes.trim()
      };
      if (state.payMethod === "Saldo Sehat") finalizeBooking(bk, true);
      else { state.pendingPayment = bk; go("payment"); }
    };
  }

  function finalizeBooking(bk, deduct = false) {
    if (deduct) {
      state.user.balance -= bk.total;
      state.walletTx.unshift({ id: "TX-" + Date.now(), date: fmtDate(todayISO()), label: `Booking ${bk.mentorName}`, amount: -bk.total });
    }
    state.bookings.unshift(bk);
    state.lastBooking = bk;
    state.notifications.unshift({ id: "n-" + Date.now(), title: `Nomor Antrean ${bk.queueNo} Terbit!`, body: `${bk.mentorName} • ${fmtDate(bk.date)} (${bk.slots.join(", ")})`, time: "Baru saja", unread: true });
    state.pendingPayment = null;
    persist(); chime();
    toast(`Antrean <b>${bk.queueNo}</b> berhasil dikonfirmasi!`, "success");
    go("success");
  }

  function viewPayment() {
    const b = state.pendingPayment;
    if (!b) { go("explore"); return; }
    let secs = 14 * 60 + 59;
    mainEl.innerHTML = `
      <div class="container" style="max-width:520px;">
        <div class="card" style="text-align:center;padding:24px;">
          <span class="badge badge-amber" style="margin-bottom:8px;">MENUNGGU PEMBAYARAN</span>
          <h1 style="margin:0 0 4px;font-size:20px;">Pembayaran ${esc(b.paymentMethod)}</h1>
          <p style="margin:0 0 14px;font-size:12.5px;color:var(--muted);">Selesaikan dalam <strong id="pay-timer" style="color:var(--coral);">14:59</strong></p>
          <div style="background:#f8fafc;border:1px solid var(--border);border-radius:14px;padding:16px;margin-bottom:14px;">
            ${b.paymentMethod === "Transfer Bank" ? `
              <div style="font-size:11.5px;color:var(--muted);">Virtual Account (Simulasi)</div>
              <div style="font-size:22px;font-weight:800;letter-spacing:0.06em;margin:6px 0;color:var(--primary-dark);">7701 ${b.id.slice(-3)} 5260</div>
              <button class="btn btn-soft btn-sm" id="btn-copy-va">${ICO.copy} Salin No. VA</button>
            ` : `${qrSVG(168)}<div style="font-size:11.5px;color:var(--muted);margin-top:6px;">Scan QRIS dengan e-wallet / m-banking</div>`}
            <div style="font-size:20px;font-weight:800;margin-top:10px;">${rp(b.total)}</div>
          </div>
          <button class="btn btn-primary btn-full" id="btn-sim-paid">Konfirmasi Pembayaran Lunas</button>
          <button class="btn btn-outline btn-full" style="margin-top:8px;" id="btn-cancel-pay">Kembali ke Checkout</button>
        </div>
      </div>
    `;
    payTimer = setInterval(() => {
      secs = Math.max(0, secs - 1);
      const el = document.getElementById("pay-timer");
      if (el) el.textContent = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
    }, 1000);
    const va = document.getElementById("btn-copy-va"); if (va) va.onclick = () => copyText(`7701${b.id.slice(-3)}5260`, "Virtual Account");
    document.getElementById("btn-sim-paid").onclick = () => finalizeBooking(b, false);
    document.getElementById("btn-cancel-pay").onclick = () => go("checkout");
  }

  function qrSVG(size = 150) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:8px;">
      <rect x="6" y="6" width="32" height="32" fill="#0f172a"/><rect x="12" y="12" width="20" height="20" fill="#fff"/><rect x="16" y="16" width="12" height="12" fill="#0f172a"/>
      <rect x="82" y="6" width="32" height="32" fill="#0f172a"/><rect x="88" y="12" width="20" height="20" fill="#fff"/><rect x="92" y="16" width="12" height="12" fill="#0f172a"/>
      <rect x="6" y="82" width="32" height="32" fill="#0f172a"/><rect x="12" y="88" width="20" height="20" fill="#fff"/><rect x="16" y="92" width="12" height="12" fill="#0f172a"/>
      <rect x="46" y="10" width="8" height="8" fill="#0f172a"/><rect x="62" y="10" width="8" height="16" fill="#0f172a"/>
      <rect x="46" y="30" width="16" height="8" fill="#0f172a"/><rect x="46" y="46" width="28" height="8" fill="#059669"/>
      <rect x="10" y="50" width="16" height="8" fill="#0f172a"/><rect x="30" y="60" width="14" height="14" fill="#0f172a"/>
      <rect x="54" y="62" width="12" height="12" fill="#0f172a"/><rect x="82" y="50" width="12" height="20" fill="#0f172a"/>
      <rect x="98" y="62" width="14" height="14" fill="#0f172a"/><rect x="50" y="84" width="14" height="26" fill="#0f172a"/>
      <rect x="70" y="84" width="20" height="10" fill="#0f172a"/><rect x="94" y="94" width="18" height="18" fill="#0f172a"/>
    </svg>`;
  }

  function viewSuccess() {
    const b = state.lastBooking || state.bookings[0];
    mainEl.innerHTML = `
      <div class="container" style="max-width:560px;">
        <div class="card" style="text-align:center;padding:28px 24px;">
          <div style="width:68px;height:68px;border-radius:50%;background:var(--primary-soft);color:var(--primary-dark);font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;">✓</div>
          <h1 style="margin:0 0 4px;font-size:22px;">Nomor Antrean Berhasil Terbit!</h1>
          <div style="font-size:32px;font-weight:800;color:var(--primary-dark);margin:8px 0;">${b.queueNo}</div>
          <p style="margin:0 0 18px;font-size:13px;color:var(--muted);">Tunjukkan E-Tiket QR ini saat tiba di klinik.</p>
          <div style="background:#f8fafc;border:1px solid var(--border);border-radius:14px;padding:16px;text-align:left;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span class="badge badge-primary">LUNAS</span><strong>${b.id}</strong></div>
            <div class="summary-row"><span>Dokter</span><b>${esc(b.mentorName)}</b></div>
            <div class="summary-row"><span>Poli</span><b>${esc(b.subject)} (${b.mode})</b></div>
            <div class="summary-row"><span>Jadwal</span><b>${fmtDate(b.date)} (${b.slots.join(", ")})</b></div>
            <div class="summary-row total"><span>Total Dibayar</span><span>${rp(b.total)}</span></div>
          </div>
          <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-green" style="flex:1;" id="sc-ticket">${ICO.qr} E-Tiket QR</button>
            <button class="btn btn-outline" style="flex:1;" id="sc-print">Cetak Tiket</button>
            <button class="btn btn-primary btn-full" id="sc-bookings">Lihat Antrean Saya</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("sc-ticket").onclick = () => openTicketModal(b);
    document.getElementById("sc-print").onclick = () => window.print();
    document.getElementById("sc-bookings").onclick = () => go("bookings");
  }

  function viewBookings() {
    const filtered = state.bookings.filter((b) => b.status === state.bookingTab);
    mainEl.innerHTML = `
      <div class="container" style="max-width:860px;">
        <div class="toolbar">
          <div><h1 class="sec-title">Antrean & Riwayat Kunjungan</h1><p class="sec-sub">Pantau nomor antrean, E-Tiket QR, reschedule, dan ulasan</p></div>
          <div class="segmented">${[["aktif", "Aktif"], ["selesai", "Selesai"], ["dibatalkan", "Dibatalkan"]].map(([k, l]) => `<button class="seg-btn ${state.bookingTab === k ? "active" : ""}" data-btab="${k}">${l}</button>`).join("")}</div>
        </div>
        ${filtered.length === 0 ? `<div class="empty-state"><div style="font-size:32px;">📅</div><p>Belum ada antrean pada tab ini.</p><button class="btn btn-primary btn-sm" id="bk-find">Ambil Antrean</button></div>`
        : `<div class="booking-list">${filtered.map((b) => `
          <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span class="badge badge-accent">No. ${b.queueNo}</span><strong style="font-size:15px;">${esc(b.mentorName)}</strong><span class="badge ${b.status === "aktif" ? "badge-primary" : "badge-gray"}">${b.status.toUpperCase()}</span></div>
              <div style="font-size:12.5px;color:var(--text-2);">${esc(b.subject)} • ${b.mode} • ${b.packLabel}</div>
              <div style="font-size:12.5px;color:var(--muted);margin-top:3px;">📅 ${fmtDate(b.date)} &nbsp;•&nbsp; ⏰ ${b.slots.join(", ")} &nbsp;•&nbsp; <b style="color:var(--primary-dark);">${rp(b.total)}</b></div>
            </div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              ${b.status === "aktif" ? `<button class="btn btn-soft btn-sm" data-tk="${b.id}">${ICO.qr} Tiket</button><button class="btn btn-outline btn-sm" data-resched="${b.id}">Reschedule</button><button class="btn btn-green btn-sm" data-done="${b.id}">Selesai</button><button class="btn btn-danger btn-sm" data-cancel="${b.id}">Batal</button>`
              : b.status === "selesai" ? `${!b.reviewed ? `<button class="btn btn-primary btn-sm" data-review="${b.id}">Beri Ulasan</button>` : `<span class="badge badge-primary">✓ Diulas</span>`}<button class="btn btn-outline btn-sm" data-rebook="${b.mentorId}">Daftar Lagi</button>`
              : `<button class="btn btn-outline btn-sm" data-rebook="${b.mentorId}">Daftar Lagi</button>`}
            </div>
          </div>
        `).join("")}</div>`}
      </div>
    `;
    mainEl.querySelectorAll("[data-btab]").forEach((b) => { b.onclick = () => { state.bookingTab = b.dataset.btab; viewBookings(); }; });
    const bf = document.getElementById("bk-find"); if (bf) bf.onclick = () => go("explore");
    mainEl.querySelectorAll("[data-tk]").forEach((b) => { b.onclick = () => openTicketModal(state.bookings.find((x) => x.id === b.dataset.tk)); });
    mainEl.querySelectorAll("[data-resched]").forEach((b) => { b.onclick = () => openRescheduleModal(state.bookings.find((x) => x.id === b.dataset.resched)); });
    mainEl.querySelectorAll("[data-done]").forEach((b) => { b.onclick = () => { const bk = state.bookings.find((x) => x.id === b.dataset.done); if (bk) { bk.status = "selesai"; persist(); toast("Kunjungan selesai! Yuk beri ulasan dokter.", "success"); state.bookingTab = "selesai"; viewBookings(); } }; });
    mainEl.querySelectorAll("[data-cancel]").forEach((b) => {
      b.onclick = () => {
        const bk = state.bookings.find((x) => x.id === b.dataset.cancel);
        openModal(`<div class="ov-head"><h3>Batalkan Antrean?</h3><button class="close-btn" id="cl-c">×</button></div><p style="font-size:13px;color:var(--text-2);margin:0 0 16px;">Batalkan nomor antrean <b>${bk.queueNo}</b> bersama <b>${esc(bk.mentorName)}</b>?</p><div style="display:flex;gap:8px;"><button class="btn btn-outline" style="flex:1;" id="no-c">Tidak</button><button class="btn btn-danger" style="flex:1;" id="yes-c">Ya, Batalkan</button></div>`);
        modalRoot.querySelector("#cl-c").onclick = closeOverlays;
        modalRoot.querySelector("#no-c").onclick = closeOverlays;
        modalRoot.querySelector("#yes-c").onclick = () => { bk.status = "dibatalkan"; persist(); closeOverlays(); toast(`Antrean ${bk.queueNo} dibatalkan.`); viewBookings(); };
      };
    });
    mainEl.querySelectorAll("[data-review]").forEach((b) => { b.onclick = () => openReviewModal(state.bookings.find((x) => x.id === b.dataset.review)); });
    mainEl.querySelectorAll("[data-rebook]").forEach((b) => { b.onclick = () => go("detail", { mentorId: b.dataset.rebook }); });
  }

  function viewProfile() {
    mainEl.innerHTML = `
      <div class="container">
        <div class="profile-layout">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card" style="text-align:center;">
              <div class="avatar lg" style="background:var(--primary-soft);color:var(--primary-dark);margin:0 auto 10px;">${state.isLoggedIn ? esc(state.user.name.slice(0, 2).toUpperCase()) : "AK"}</div>
              <h2 style="margin:0 0 2px;font-size:18px;">${state.isLoggedIn ? esc(state.user.name) : "Belum Masuk Akun"}</h2>
              <p style="margin:0 0 12px;font-size:12px;color:var(--muted);">${state.isLoggedIn ? `${esc(state.user.email)}<br>${esc(state.user.campus)}` : "Masuk untuk diskon member & riwayat tersimpan."}</p>
              ${state.isLoggedIn ? `<div style="display:flex;gap:8px;"><button class="btn btn-soft btn-sm" style="flex:1;" id="pf-edit">Edit Profil</button><button class="btn btn-outline btn-sm" style="flex:1;" id="pf-logout">Keluar</button></div>`
              : `<button class="btn btn-primary btn-full" id="pf-login">Masuk / Daftar Akun</button>`}
            </div>
            <div class="card">
              <div style="font-size:12px;color:var(--muted);">Saldo Sehat</div>
              <div style="font-size:24px;font-weight:800;color:var(--primary-dark);margin:2px 0 12px;">${rp(state.user.balance)}</div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
                <button class="btn btn-soft btn-sm" data-topup="50000">+50rb</button>
                <button class="btn btn-soft btn-sm" data-topup="100000">+100rb</button>
                <button class="btn btn-green btn-sm" data-topup="200000">+200rb</button>
              </div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <h2 class="sec-title" style="margin-bottom:10px;">Dokter Favorit (${state.favorites.length})</h2>
              ${state.favorites.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;">${state.favorites.map((id) => { const m = getMentor(id); return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px;border:1px solid var(--border);border-radius:11px;"><div><strong style="font-size:13px;display:block;">${esc(m.name)}</strong><span style="font-size:11px;color:var(--muted);">${rp(m.pricePerHour)}/sesi</span></div><button class="btn btn-soft btn-sm" data-open-mentor="${m.id}">Buka</button></div>`; }).join("")}</div>` : `<p style="font-size:12.5px;color:var(--muted);margin:0;">Belum ada dokter favorit.</p>`}
            </div>
            <div class="card">
              <h2 class="sec-title" style="margin-bottom:10px;">Riwayat Mutasi Saldo Sehat</h2>
              <table class="tx-table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th style="text-align:right;">Nominal</th></tr></thead><tbody>${state.walletTx.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.label)}</td><td style="text-align:right;font-weight:700;color:${t.amount >= 0 ? "var(--primary-dark)" : "var(--coral)"};">${t.amount >= 0 ? "+" : ""}${rp(t.amount)}</td></tr>`).join("")}</tbody></table>
            </div>
          </div>
        </div>
      </div>
    `;
    const li = document.getElementById("pf-login"); if (li) li.onclick = () => openAuthModal("login");
    const lo = document.getElementById("pf-logout"); if (lo) lo.onclick = () => { state.isLoggedIn = false; persist(); toast("Berhasil keluar dari akun."); render(); };
    const ed = document.getElementById("pf-edit");
    if (ed) ed.onclick = () => {
      openModal(`<div class="ov-head"><h3>Edit Profil</h3><button class="close-btn" id="cl-ed">×</button></div><div class="field"><label>Nama Lengkap</label><input class="input" id="ed-name" value="${esc(state.user.name)}" /></div><div class="field"><label>WhatsApp</label><input class="input" id="ed-phone" value="${esc(state.user.phone)}" /></div><button class="btn btn-primary btn-full" id="ed-save">Simpan</button>`);
      modalRoot.querySelector("#cl-ed").onclick = closeOverlays;
      modalRoot.querySelector("#ed-save").onclick = () => { state.user.name = modalRoot.querySelector("#ed-name").value.trim() || state.user.name; state.user.phone = modalRoot.querySelector("#ed-phone").value.trim() || state.user.phone; persist(); closeOverlays(); toast("Profil diperbarui!", "success"); render(); };
    };
    mainEl.querySelectorAll("[data-topup]").forEach((b) => { b.onclick = () => { const amt = Number(b.dataset.topup); state.user.balance += amt; state.walletTx.unshift({ id: "TX-" + Date.now(), date: fmtDate(todayISO()), label: "Top Up Saldo Sehat", amount: amt }); persist(); toast(`Top up <b>${rp(amt)}</b> berhasil!`, "success"); render(); }; });
    bindCardEvents();
  }

  function openAuthModal(tab = "login", onSuccess) {
    openModal(`
      <div class="ov-head"><h3>${tab === "login" ? "Masuk ke AntreKlinik" : "Daftar Pasien Baru"}</h3><button class="close-btn" id="cl-au">×</button></div>
      <div class="segmented" style="width:100%;margin-bottom:14px;"><button class="seg-btn ${tab === "login" ? "active" : ""}" style="flex:1;" id="au-l">Masuk</button><button class="seg-btn ${tab === "register" ? "active" : ""}" style="flex:1;" id="au-r">Daftar</button></div>
      <div id="au-err"></div>
      ${tab === "register" ? `<div class="field"><label>Nama Lengkap</label><input class="input" id="au-name" placeholder="Nama lengkap" /></div>` : ""}
      <div class="field"><label>Email</label><input class="input" id="au-email" type="email" value="${tab === "login" ? esc(D.defaultUser.email) : ""}" /></div>
      <div class="field"><label>Password</label><input class="input" id="au-pass" type="password" value="${tab === "login" ? "password123" : ""}" /></div>
      <button class="btn btn-primary btn-full" id="au-sub">${tab === "login" ? "Masuk" : "Daftar & Masuk"}</button>
      ${tab === "login" ? `<p style="font-size:11px;color:var(--muted);text-align:center;margin:10px 0 0;">Akun demo: <b>${D.defaultUser.email}</b> / <b>password123</b></p>` : ""}
    `);
    modalRoot.querySelector("#cl-au").onclick = closeOverlays;
    modalRoot.querySelector("#au-l").onclick = () => openAuthModal("login", onSuccess);
    modalRoot.querySelector("#au-r").onclick = () => openAuthModal("register", onSuccess);
    modalRoot.querySelector("#au-sub").onclick = () => {
      const email = modalRoot.querySelector("#au-email").value.trim().toLowerCase();
      const pass = modalRoot.querySelector("#au-pass").value;
      const err = modalRoot.querySelector("#au-err");
      if (!email.includes("@") || pass.length < 6) { err.innerHTML = `<div class="alert-err">Email harus valid dan password min. 6 karakter.</div>`; return; }
      if (tab === "register") {
        const name = modalRoot.querySelector("#au-name").value.trim();
        if (name.length < 3) { err.innerHTML = `<div class="alert-err">Nama minimal 3 karakter.</div>`; return; }
        const u = { name, email, phone: "081200000000", campus: "Pasien Terdaftar", balance: 100000, password: pass };
        state.usersDb.push(u); state.user = { name, email, phone: u.phone, campus: u.campus, balance: u.balance };
      } else {
        const found = state.usersDb.find((u) => u.email.toLowerCase() === email && u.password === pass);
        if (!found) { err.innerHTML = `<div class="alert-err">Email atau password salah.</div>`; return; }
        state.user = { name: found.name, email: found.email, phone: found.phone, campus: found.campus, balance: found.balance };
      }
      state.isLoggedIn = true; persist(); closeOverlays(); toast(`Selamat datang, <b>${esc(state.user.name)}</b>!`, "success");
      if (onSuccess) onSuccess(); else render();
    };
  }

  function openTicketModal(b) {
    openModal(`<div class="ov-head"><h3>E-Tiket Antrean QR</h3><button class="close-btn" id="cl-tk">×</button></div><div style="text-align:center;">${qrSVG(164)}<div style="font-size:24px;font-weight:800;color:var(--primary-dark);margin-top:6px;">${esc(b.queueNo)}</div><div style="font-size:13px;font-weight:700;">${esc(b.mentorName)} • ${esc(b.mode)}</div><div style="font-size:12px;color:var(--muted);margin:3px 0 14px;">${fmtDate(b.date)} (${b.slots.join(", ")}) • ${b.id}</div><div style="display:flex;gap:8px;"><button class="btn btn-outline" style="flex:1;" id="tk-cp">${ICO.copy} Salin</button><button class="btn btn-green" style="flex:1;" id="tk-pr">Cetak</button></div></div>`);
    modalRoot.querySelector("#cl-tk").onclick = closeOverlays;
    modalRoot.querySelector("#tk-cp").onclick = () => copyText(b.queueNo, "No. antrean");
    modalRoot.querySelector("#tk-pr").onclick = () => window.print();
  }

  function openRescheduleModal(b) {
    openModal(`<div class="ov-head"><h3>Reschedule Antrean</h3><button class="close-btn" id="cl-rs">×</button></div><div class="field"><label>Tanggal Baru</label><input class="input" type="date" id="rs-date" min="${todayISO()}" value="${b.date}" /></div><div class="field"><label>Jam Kedatangan</label><select class="select" style="width:100%;" id="rs-slot">${D.timeSlots.map((s) => `<option value="${s}" ${b.slots[0] === s ? "selected" : ""}>${s}</option>`).join("")}</select></div><button class="btn btn-primary btn-full" id="rs-save">Simpan Jadwal Baru</button>`);
    modalRoot.querySelector("#cl-rs").onclick = closeOverlays;
    modalRoot.querySelector("#rs-save").onclick = () => { b.date = modalRoot.querySelector("#rs-date").value || b.date; b.slots = [modalRoot.querySelector("#rs-slot").value]; persist(); closeOverlays(); toast(`Antrean ${b.queueNo} dipindahkan ke ${fmtDate(b.date)} (${b.slots[0]}).`, "success"); viewBookings(); };
  }

  function openReviewModal(b) {
    let stars = 5;
    const draw = () => {
      openModal(`<div class="ov-head"><h3>Beri Ulasan Dokter</h3><button class="close-btn" id="cl-rv">×</button></div><p style="font-size:12.5px;color:var(--muted);margin:0 0 10px;">Bagaimana pelayanan <b>${esc(b.mentorName)}</b>?</p><div style="text-align:center;font-size:28px;margin-bottom:10px;cursor:pointer;">${[1, 2, 3, 4, 5].map((i) => `<span data-st="${i}" style="color:${i <= stars ? "#f59e0b" : "#cbd5e1"};">★</span>`).join("")}</div><div class="field"><textarea class="textarea" rows="3" id="rv-text" placeholder="Tulis pengalaman Anda..."></textarea></div><button class="btn btn-primary btn-full" id="rv-send">Kirim Ulasan</button>`);
      modalRoot.querySelector("#cl-rv").onclick = closeOverlays;
      modalRoot.querySelectorAll("[data-st]").forEach((s) => { s.onclick = () => { stars = Number(s.dataset.st); draw(); }; });
      modalRoot.querySelector("#rv-send").onclick = () => {
        const txt = modalRoot.querySelector("#rv-text").value.trim() || "Pelayanan sangat ramah dan tepat waktu!";
        if (!state.mentorReviews[b.mentorId]) state.mentorReviews[b.mentorId] = [];
        state.mentorReviews[b.mentorId].unshift({ author: state.isLoggedIn ? state.user.name : b.customerName, campus: "Pasien Terverifikasi", rating: stars, date: fmtDate(todayISO()), comment: txt });
        b.reviewed = true; persist(); closeOverlays(); toast("Terima kasih atas ulasannya!", "success"); viewBookings();
      };
    };
    draw();
  }

  function openChatModal(m) {
    if (!state.chats[m.id]) state.chats[m.id] = [{ from: "mentor", text: `Halo! Saya ${m.name}. Silakan tanya jadwal praktik atau keluhan singkat sebelum berkunjung.` }];
    const msgs = state.chats[m.id];
    openModal(`<div class="ov-head"><h3>Tanya ${esc(m.name)}</h3><button class="close-btn" id="cl-ch">×</button></div><div class="chat-box" id="ch-box">${msgs.map((msg) => `<div class="bubble ${msg.from}">${esc(msg.text)}</div>`).join("")}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">${["Apakah praktik hari ini?", "Bisa telemedisin?", "Estimasi biaya?"].map((q) => `<button class="btn btn-outline btn-sm" style="font-size:11px;padding:4px 9px;" data-qr="${q}">${q}</button>`).join("")}</div><div style="display:flex;gap:8px;"><input class="input" id="ch-in" placeholder="Tulis pesan..." /><button class="btn btn-green btn-sm" id="ch-send">Kirim</button></div>`);
    const box = modalRoot.querySelector("#ch-box"); box.scrollTop = box.scrollHeight;
    modalRoot.querySelector("#cl-ch").onclick = closeOverlays;
    const send = (text) => {
      const val = (text ?? modalRoot.querySelector("#ch-in").value).trim();
      if (!val) return;
      msgs.push({ from: "user", text: val });
      const low = val.toLowerCase();
      let reply = "Baik, silakan pilih jam kedatangan yang tersedia agar nomor antrean langsung terkunci.";
      if (low.includes("telemedisin") || low.includes("online")) reply = "Bisa, silakan pilih mode Online saat mengambil nomor antrean.";
      else if (low.includes("biaya") || low.includes("harga")) reply = `Biaya konsultasi mulai ${rp(m.pricePerHour)} per kunjungan.`;
      persist();
      setTimeout(() => { msgs.push({ from: "mentor", text: reply }); persist(); if (!modalRoot.classList.contains("hidden")) openChatModal(m); }, 380);
      openChatModal(m);
    };
    modalRoot.querySelector("#ch-send").onclick = () => send();
    modalRoot.querySelector("#ch-in").onkeydown = (e) => { if (e.key === "Enter") send(); };
    modalRoot.querySelectorAll("[data-qr]").forEach((b) => { b.onclick = () => send(b.dataset.qr); });
  }

  function openNotifDrawer() {
    state.notifications.forEach((n) => (n.unread = false)); persist(); updateChrome();
    openDrawer(`<div class="ov-head"><h3>Notifikasi</h3><button class="close-btn" id="cl-nf">×</button></div><div style="display:flex;flex-direction:column;gap:10px;">${state.notifications.map((n) => `<div style="padding:12px;border:1px solid var(--border);border-radius:12px;background:#f8fafc;"><strong style="font-size:13px;">${esc(n.title)}</strong><p style="margin:4px 0 3px;font-size:12px;color:var(--text-2);">${esc(n.body)}</p><span style="font-size:10.5px;color:var(--muted);">${esc(n.time)}</span></div>`).join("")}</div>`);
    drawerRoot.querySelector("#cl-nf").onclick = closeOverlays;
  }

  document.getElementById("nav-brand").onclick = () => go("home");
  document.querySelectorAll("[data-route]").forEach((btn) => { btn.onclick = () => go(btn.dataset.route); });
  document.getElementById("tb-notif-btn").onclick = openNotifDrawer;
  document.getElementById("tb-wallet-btn").onclick = () => go("profile");
  document.getElementById("tb-user-btn").onclick = () => (state.isLoggedIn ? go("profile") : openAuthModal("login"));
  document.getElementById("footer-auth-btn").onclick = () => (state.isLoggedIn ? go("profile") : openAuthModal("login"));
  document.getElementById("global-search").addEventListener("keydown", (e) => { if (e.key === "Enter") { state.search = e.target.value; go("explore"); } });

  function render() {
    updateChrome();
    if (state.route === "home") viewHome();
    else if (state.route === "explore") viewExplore();
    else if (state.route === "promos") viewPromos();
    else if (state.route === "detail") viewDetail();
    else if (state.route === "checkout") viewCheckout();
    else if (state.route === "payment") viewPayment();
    else if (state.route === "success") viewSuccess();
    else if (state.route === "bookings") viewBookings();
    else if (state.route === "profile") viewProfile();
    else viewHome();
  }

  render();
})();
