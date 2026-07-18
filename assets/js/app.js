/* app.js — рендер каталога, фильтры, FAQ, форма, чат-демо (бета) */

let activeType = "all";
let onlyNow = false;

function fmtAvail(car) {
  if (car.available === "now") return { key: "badge.now", cls: "badge-now" };
  return { key: "badge.soon", cls: "badge-soon" };
}

function fmtAvailDate(car) {
  if (car.available === "now") return "";
  const [y, m] = car.available.split("-");
  const monthsDe = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
  const monthsRu = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const arr = LANG === "ru" ? monthsRu : monthsDe;
  return `${arr[parseInt(m, 10) - 1]} ${y}`;
}

function renderCars() {
  const grid = document.getElementById("carsGrid");
  if (!grid) return;
  const list = CARS.filter(c =>
    (activeType === "all" || c.type === activeType) &&
    (!onlyNow || c.available === "now")
  );
  grid.innerHTML = list.map(c => {
    const badge = c.deal ? { key: "badge.deal", cls: "badge-deal" } : fmtAvail(c);
    const date = fmtAvailDate(c);
    return `
    <a class="car-card" href="fahrzeug.html?id=${c.id}">
      <div class="car-media">
        <span class="badge ${badge.cls}">${t(badge.key)}${date && badge.cls === "badge-soon" ? " · " + date : ""}</span>
        ${carSilhouette(c.palette[0])}
      </div>
      <div class="car-body">
        <div class="chips-mini">
          <span>${c.power} ${t("spec.power")}</span>
          <span>${c.accel}</span>
          <span>${c.fuel[LANG]}</span>
        </div>
        <div class="car-name">${c.name[LANG]}</div>
        <div class="car-sub">${c.subtitle[LANG]}</div>
        <div class="car-price-row">
          <div class="car-price">${t("cars.from")} ${c.price.toLocaleString(LANG === "ru" ? "ru-RU" : "de-DE")} <small>${t("cars.month")}</small></div>
          <div class="car-deposit">${t("cars.deposit")}: ${c.deposit.toLocaleString("de-DE")} €</div>
        </div>
      </div>
    </a>`;
  }).join("");
}

function renderStage() {
  const el = document.getElementById("stageCar");
  if (el) el.innerHTML = carSilhouette(CARS[0].palette[0]);
}

function fillCarSelect() {
  const sel = document.getElementById("formCar");
  if (!sel) return;
  const current = sel.value;
  sel.innerHTML = `<option value="">${t("form.car.any")}</option>` +
    CARS.map(c => `<option value="${c.id}">${c.name[LANG]}</option>`).join("");
  if (current) sel.value = current;
}

function initChips() {
  document.querySelectorAll(".chip[data-type]").forEach(ch => {
    ch.addEventListener("click", () => {
      activeType = ch.dataset.type;
      document.querySelectorAll(".chip[data-type]").forEach(x => x.classList.toggle("active", x === ch));
      renderCars();
    });
  });
  const now = document.getElementById("chipNow");
  if (now) now.addEventListener("click", () => {
    onlyNow = !onlyNow;
    now.classList.toggle("active", onlyNow);
    renderCars();
  });
}

function initFaq() {
  document.querySelectorAll(".faq-item").forEach(item => {
    item.querySelector(".faq-q").addEventListener("click", () => item.classList.toggle("open"));
  });
}

function initForm() {
  const form = document.getElementById("leadForm");
  if (!form) return;
  form.querySelectorAll(".seg button").forEach(b => {
    b.addEventListener("click", e => {
      e.preventDefault();
      form.querySelectorAll(".seg button").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
    });
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    form.style.display = "none";
    document.getElementById("formSuccess").classList.add("show");
  });
}

function initChat() {
  const fab = document.getElementById("chatFab");
  const panel = document.getElementById("chatPanel");
  if (!fab || !panel) return;
  fab.addEventListener("click", () => panel.classList.toggle("open"));
  const input = document.getElementById("chatInput");
  const send = document.getElementById("chatSend");
  const body = document.getElementById("chatBody");
  function push() {
    const v = input.value.trim();
    if (!v) return;
    body.insertAdjacentHTML("beforeend", `<div class="msg msg-user"></div>`);
    body.lastElementChild.textContent = v;
    input.value = "";
    setTimeout(() => {
      body.insertAdjacentHTML("beforeend", `<div class="msg msg-bot">${t("chat.demo")}</div>`);
      body.scrollTop = body.scrollHeight;
    }, 700);
    body.scrollTop = body.scrollHeight;
  }
  send.addEventListener("click", push);
  input.addEventListener("keydown", e => { if (e.key === "Enter") push(); });
}

function initBurger() {
  const b = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (b && nav) b.addEventListener("click", () => nav.classList.toggle("open"));
}

/* ---------- страница авто ---------- */
function renderDetail() {
  const wrap = document.getElementById("detail");
  if (!wrap) return;
  const id = new URLSearchParams(location.search).get("id") || CARS[0].id;
  const c = CARS.find(x => x.id === id) || CARS[0];
  const isNow = c.available === "now";
  const availText = isNow ? t("detail.avail.now") : `${t("detail.avail.soon")} ${fmtAvailDate(c)}`;
  const inc = v => v === "included"
    ? `<span class="included">${t("bd.included")}</span>`
    : `${v.toLocaleString("de-DE")} €`;

  wrap.innerHTML = `
    <div class="crumbs"><a href="index.html#cars">${t("detail.back")}</a></div>
    <div class="detail-grid">
      <div>
        <div class="detail-media">
          <div class="ghost">${c.name[LANG].split(" ")[0].toUpperCase()}</div>
          ${carSilhouette(c.palette[0])}
        </div>
        <div class="specs-grid">
          <div class="spec-box"><b>${c.power}</b><span>${t("spec.power")}</span></div>
          <div class="spec-box"><b>${c.accel}</b><span>${t("spec.accel")}</span></div>
          <div class="spec-box"><b>${c.fuel[LANG]}</b><span>${t("spec.fuel")}</span></div>
        </div>
      </div>
      <div class="detail-panel">
        <h1>${c.name[LANG]}</h1>
        <div class="detail-sub">${c.subtitle[LANG]}</div>
        <div class="price-big">${c.price.toLocaleString("de-DE")} <small>${t("cars.month")}</small></div>
        <div class="avail-line"><span class="fact-dot"></span>${availText}</div>

        <div class="breakdown">
          <div class="breakdown-row"><span>${t("bd.rate")}</span><span class="val">${c.price.toLocaleString("de-DE")} €</span></div>
          <div class="breakdown-row"><span>${t("bd.deposit")}</span><span class="val">${c.deposit.toLocaleString("de-DE")} €</span></div>
          <div class="breakdown-row"><span>${t("bd.delivery")}</span><span class="val">${c.breakdown.delivery === 0 ? t("bd.included") : inc(c.breakdown.delivery)}</span></div>
          <div class="breakdown-row"><span>${t("bd.insurance")}</span><span class="val">${inc(c.breakdown.insurance)}</span></div>
          <div class="breakdown-row"><span>${t("bd.tires")}</span><span class="val">${inc(c.breakdown.tires)}</span></div>
          <div class="breakdown-row"><span>${t("bd.service")}</span><span class="val">${inc(c.breakdown.service)}</span></div>
          <div class="breakdown-row"><span>${t("bd.other")}</span><span class="val">${t("bd.none")}</span></div>
          <div class="breakdown-row total"><span>${t("bd.total")}</span><span class="val">${c.price.toLocaleString("de-DE")} €</span></div>
        </div>

        <p class="mini-note">${t("detail.buyout")}</p>
        <p class="mini-note">${t("detail.return")} <a href="index.html#return">${t("detail.details")}</a></p>

        <div style="margin-top:22px">
          <a href="#lead" class="btn btn-primary" style="width:100%">${t("form.title")}</a>
        </div>
      </div>
    </div>`;

  const sel = document.getElementById("formCar");
  if (sel) sel.value = c.id;
}

function onLangChange() {
  renderCars();
  fillCarSelect();
  renderDetail();
}

document.addEventListener("DOMContentLoaded", () => {
  applyI18n();
  renderStage();
  renderCars();
  fillCarSelect();
  renderDetail();
  initChips();
  initFaq();
  initForm();
  initChat();
  initBurger();
});
