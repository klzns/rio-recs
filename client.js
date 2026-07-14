const DATA = JSON.parse(document.getElementById("data").textContent);
const TRANSLATIONS = JSON.parse(document.getElementById("translations").textContent);
const CATEGORY_LABELS = JSON.parse(document.getElementById("category-labels").textContent);

const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS).filter((c) => DATA.some((d) => d.category === c));

const state = {
  query: "",
  category: "all",
  favOnly: false,
  lang: (navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en",
};

function normalize(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

const ICONS = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-7.4 7-12.5A7 7 0 1 0 5 9.5C5 14.6 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.4"/></svg>',
  star: '<svg class="star" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.7 1.5 6.8L12 17.6 5.9 21l1.5-6.8L2.2 9.5l6.9-.7z"/></svg>',
};

function igHandle(url) {
  try {
    const u = new URL(url);
    return "@" + u.pathname.replace(/\//g, "");
  } catch {
    return "instagram";
  }
}

function t(key) {
  return TRANSLATIONS[state.lang][key];
}
function field(item, base) {
  return item[`${base}_${state.lang}`];
}

function cardHTML(item) {
  const type = field(item, "type");
  const vibe = field(item, "vibe");
  const sub = field(item, "subcategory");
  const notes = field(item, "notes");

  const badges = [];
  if (item.neighborhood) badges.push(`<span class="badge hood">${item.neighborhood}</span>`);
  if (type) badges.push(`<span class="badge">${type}</span>`);
  if (vibe && vibe.toLowerCase() !== type.toLowerCase()) badges.push(`<span class="badge">${vibe}</span>`);
  if (item.reservation) badges.push(`<span class="badge res">${t("reservation")}</span>`);

  return `
    <article class="card">
      ${sub ? `<div class="eyebrow-sub">${sub}</div>` : ""}
      <div class="card-title">
        <h3>${item.name}</h3>
        ${item.starred ? ICONS.star : ""}
      </div>
      ${badges.length ? `<div class="badges">${badges.join("")}</div>` : ""}
      ${notes ? `<p class="notes">${notes}</p>` : ""}
      <div class="links">
        ${item.instagram ? `<a href="${item.instagram}" target="_blank" rel="noopener">${igHandle(item.instagram)}</a>` : ""}
        ${item.maps ? `<a href="${item.maps}" target="_blank" rel="noopener">${ICONS.pin}${t("maps")}</a>` : ""}
      </div>
    </article>
  `;
}

function matches(item) {
  if (state.favOnly && !item.starred) return false;
  if (state.category !== "all" && item.category !== state.category) return false;
  if (state.query) {
    const hay = normalize(
      [
        item.name,
        item.neighborhood,
        item.type_en,
        item.type_pt,
        item.vibe_en,
        item.vibe_pt,
        item.notes_en,
        item.notes_pt,
        item.subcategory_en,
        item.subcategory_pt,
      ].join(" ")
    );
    if (!hay.includes(normalize(state.query))) return false;
  }
  return true;
}

function render() {
  const main = document.getElementById("main");
  const filtered = DATA.filter(matches);

  if (!filtered.length) {
    main.innerHTML = `<div class="empty">${t("empty")}</div>`;
    return;
  }

  let html = "";
  for (const cat of CATEGORY_ORDER) {
    const items = filtered.filter((d) => d.category === cat);
    if (!items.length) continue;
    const label = CATEGORY_LABELS[cat] || {};
    const otherLang = state.lang === "pt" ? "en" : "pt";
    html += `
      <section class="section">
        <div class="section-head">
          <h2>${label[state.lang] || cat}</h2>
          ${label[otherLang] ? `<span class="gloss">${label[otherLang]}</span>` : ""}
          <span class="count">${items.length}</span>
        </div>
        <div class="grid">${items.map(cardHTML).join("")}</div>
      </section>
    `;
  }
  main.innerHTML = html;
}

function renderChips() {
  const row = document.getElementById("chipRow");
  const chips = [`<button class="chip${state.category === "all" ? " active" : ""}" data-cat="all">${t("all")}</button>`];
  for (const cat of CATEGORY_ORDER) {
    const label = CATEGORY_LABELS[cat] || {};
    chips.push(`<button class="chip${state.category === cat ? " active" : ""}" data-cat="${cat}">${label[state.lang] || cat}</button>`);
  }
  row.innerHTML = chips.join("");

  row.querySelectorAll(".chip[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      row.querySelectorAll(".chip[data-cat]").forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  });
}

function renderFav() {
  const favChip = document.getElementById("favChip");
  favChip.innerHTML = `${ICONS.star}${t("favorites")}`;
  favChip.classList.toggle("active", state.favOnly);
}

function renderStats() {
  const total = DATA.length;
  const cats = CATEGORY_ORDER.length;
  const hoods = new Set(DATA.map((d) => d.neighborhood).filter(Boolean)).size;
  const stats = document.getElementById("heroStats");
  stats.innerHTML = `
    <div class="stat"><b>${total}</b><span>${t("statSpots")}</span></div>
    <div class="stat"><b>${cats}</b><span>${t("statCategories")}</span></div>
    <div class="stat"><b>${hoods}</b><span>${t("statNeighborhoods")}</span></div>
  `;
}

function renderStatic() {
  document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
  document.getElementById("eyebrow").textContent = t("eyebrow");
  document.getElementById("heroTitle").innerHTML = t("heroTitle");
  document.getElementById("heroLede").innerHTML = t("heroLede");
  document.querySelector("#sidewalkNote p").textContent = t("sidewalkNote");
  document.getElementById("searchInput").placeholder = t("searchPlaceholder");
  document.getElementById("footerNote").textContent = t("footer");
  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });
}

function renderAll() {
  renderStatic();
  renderFav();
  renderChips();
  renderStats();
  render();
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

document.getElementById("favChip").addEventListener("click", (e) => {
  state.favOnly = !state.favOnly;
  e.currentTarget.classList.toggle("active", state.favOnly);
  render();
});

document.getElementById("langToggle").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-lang]");
  if (!btn || btn.dataset.lang === state.lang) return;
  state.lang = btn.dataset.lang;
  localStorage.setItem("rio-lang", state.lang);
  renderAll();
});

const queryLang = new URLSearchParams(window.location.search).get("lang");
if (queryLang === "pt" || queryLang === "en") {
  state.lang = queryLang;
} else {
  const savedLang = localStorage.getItem("rio-lang");
  if (savedLang === "pt" || savedLang === "en") state.lang = savedLang;
}

renderAll();
