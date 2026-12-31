/**
 * Central list of published apps shown on the main page.
 * To add a new app:
 * 1. Add its icon under assets/icons/
 * 2. Create its detail page (e.g. apps/my-app/index.html) and privacy policy (apps/my-app/privacy/index.html)
 * 3. Add a new object to window.APPS_CATALOG below.
 */
window.APPS_CATALOG = [
  {
    id: "cardtrack",
    name: "CardTrack",
    category: "Finance · Android",
    status: "Android App",
    icon: "assets/icons/cardtrack_app_logo.png",
    oneLiner:
      "Privacy-first, on-device card expense tracker with SMS/MMS & Gmail parsing, pure-Kotlin ML categorization, and simultaneous support for all currencies and time zones.",
    keywords: [
      "expense",
      "card",
      "credit card",
      "debit card",
      "sms",
      "mms",
      "gmail",
      "imap",
      "finance",
      "money",
      "budget",
      "tracker",
      "kotlin",
      "ml",
      "currency",
      "currencies",
      "multi-currency",
      "timezone",
      "time zone",
      "time zones"
    ],
    url: "apps/cardtrack/",
    privacyUrl: "apps/cardtrack/privacy/"
  }
];

(function initAppDirectory() {
  const listEl = document.getElementById("apps-list");
  const emptyEl = document.getElementById("empty-state");
  const metaEl = document.getElementById("results-meta");
  const formEl = document.getElementById("app-search-form");
  const inputEl = document.getElementById("app-search-input");
  const clearEl = document.getElementById("clear-search");

  if (!listEl || !formEl || !inputEl) return;

  function renderApps(query) {
    const normalized = query.trim().toLowerCase();
    const apps = window.APPS_CATALOG.filter((app) => {
      if (!normalized) return true;
      const haystack = [
        app.name,
        app.category,
        app.oneLiner,
        ...(app.keywords || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });

    listEl.innerHTML = "";

    if (apps.length === 0) {
      emptyEl.hidden = false;
      metaEl.textContent = `0 apps matching "${query.trim()}"`;
      return;
    }

    emptyEl.hidden = true;
    metaEl.textContent = normalized
      ? `${apps.length} ${apps.length === 1 ? "app" : "apps"} matching "${query.trim()}"`
      : `${apps.length} ${apps.length === 1 ? "app" : "apps"} available`;

    apps.forEach((app) => {
      const card = document.createElement("a");
      card.className = "app-card";
      card.href = app.url;

      const icon = document.createElement("img");
      icon.className = "app-icon";
      icon.src = app.icon;
      icon.alt = `${app.name} icon`;
      icon.width = 64;
      icon.height = 64;

      const body = document.createElement("div");
      body.className = "app-card-body";

      const top = document.createElement("div");
      top.className = "app-card-top";

      const title = document.createElement("h3");
      title.className = "app-name";
      title.textContent = app.name;

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = app.category;

      top.appendChild(title);
      top.appendChild(badge);

      const oneLiner = document.createElement("p");
      oneLiner.className = "app-oneliner";
      oneLiner.textContent = app.oneLiner;

      body.appendChild(top);
      body.appendChild(oneLiner);

      const arrow = document.createElement("span");
      arrow.className = "app-card-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";

      card.appendChild(icon);
      card.appendChild(body);
      card.appendChild(arrow);
      listEl.appendChild(card);
    });
  }

  function updateClearButton() {
    if (!clearEl) return;
    clearEl.classList.toggle("visible", inputEl.value.length > 0);
  }

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    renderApps(inputEl.value);
  });

  inputEl.addEventListener("input", () => {
    updateClearButton();
    renderApps(inputEl.value);
  });

  if (clearEl) {
    clearEl.addEventListener("click", () => {
      inputEl.value = "";
      updateClearButton();
      renderApps("");
      inputEl.focus();
    });
  }

  const resetBtn = document.getElementById("reset-empty-search");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      inputEl.value = "";
      updateClearButton();
      renderApps("");
      inputEl.focus();
    });
  }

  updateClearButton();
  renderApps("");
})();
