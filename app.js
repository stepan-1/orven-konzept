const cartKey = "orven-cart-count";

const readCart = () => Number(localStorage.getItem(cartKey) || "0");

const paintCart = () => {
  const count = readCart();
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = String(count);
    node.hidden = count === 0;
  });
};

const showToast = (text) => {
  const toast = document.querySelector("[data-toast]");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
};

document.querySelectorAll("[data-menu]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("[data-mobile-nav]")?.classList.toggle("open");
  });
});

document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("[data-modal]")?.classList.add("open");
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("[data-modal]")?.classList.remove("open");
  });
});

const enquiry = document.querySelector("[data-enquiry]");
if (enquiry) {
  enquiry.addEventListener("submit", (event) => {
    event.preventDefault();
    enquiry.reset();
    document.querySelector("[data-modal]")?.classList.remove("open");
    showToast("Anfrage gesendet. Im Konzept ist das eine Demo ohne Versand.");
  });
}

const stage = document.querySelector("[data-stage]");
document.querySelectorAll("[data-thumb]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!stage) return;
    stage.src = button.dataset.thumb;
    stage.alt = button.dataset.alt || stage.alt;
    document.querySelectorAll("[data-thumb]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

const unitPrice = document.querySelector("[data-unit-price]");
const grossPrice = document.querySelector("[data-gross-price]");
const qtyInput = document.querySelector("[data-qty]");
const tiers = [
  { min: 1, max: 9, net: 89 },
  { min: 10, max: 29, net: 82 },
  { min: 30, max: 999, net: 76 }
];

const formatEuro = (value) =>
  value.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const paintPrice = () => {
  if (!qtyInput || !unitPrice) return;
  const qty = Math.max(1, Number(qtyInput.value) || 1);
  qtyInput.value = String(qty);
  const tier = tiers.find((item) => qty >= item.min && qty <= item.max) || tiers[0];
  unitPrice.textContent = `${formatEuro(tier.net)} €`;
  if (grossPrice) grossPrice.textContent = `${formatEuro(tier.net * 1.19)} € inkl. 19 % MwSt.`;
  document.querySelectorAll("[data-tier]").forEach((row) => {
    row.classList.toggle("active", Number(row.dataset.tier) === tier.net);
  });
};

document.querySelectorAll("[data-qty-step]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!qtyInput) return;
    const next = Math.max(1, (Number(qtyInput.value) || 1) + Number(button.dataset.qtyStep));
    qtyInput.value = String(next);
    paintPrice();
  });
});
qtyInput?.addEventListener("input", paintPrice);

const colorName = document.querySelector("[data-color-name]");
document.querySelectorAll("[data-color]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-color]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    if (colorName) colorName.textContent = button.dataset.color;
  });
});

document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-tab]").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll("[data-panel]").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`[data-panel="${button.dataset.tab}"]`)?.classList.add("active");
  });
});

document.querySelector("[data-add]")?.addEventListener("click", () => {
  const qty = Math.max(1, Number(qtyInput?.value) || 1);
  const color = colorName?.textContent || "";
  localStorage.setItem(cartKey, String(readCart() + qty));
  paintCart();
  showToast(`${qty} × LINEA 210, ${color}, liegt im Warenkorb. Demo, ohne Kasse.`);
});

document.querySelector("[data-sample]")?.addEventListener("click", () => {
  showToast("Musteranfrage vorgemerkt. Im echten Shop geht das an den Vertrieb.");
});

const shopLangKey = "orven-shop-lang";
const shopCurrencyKey = "orven-shop-currency";

const langLabels = { de: "Deutsch", en: "English", fr: "Français", nl: "Nederlands" };

const syncShopSelects = (attr, value) => {
  document.querySelectorAll(`[${attr}]`).forEach((select) => {
    if (select.value !== value) select.value = value;
  });
};

document.querySelectorAll("[data-shop-lang]").forEach((select) => {
  const saved = localStorage.getItem(shopLangKey);
  if (saved) select.value = saved;
  select.addEventListener("change", () => {
    syncShopSelects("data-shop-lang", select.value);
    localStorage.setItem(shopLangKey, select.value);
    showToast(`Sprache: ${langLabels[select.value] || select.value.toUpperCase()}. Konzept ohne echte Übersetzung.`);
  });
});

document.querySelectorAll("[data-shop-currency]").forEach((select) => {
  const saved = localStorage.getItem(shopCurrencyKey);
  if (saved) select.value = saved;
  select.addEventListener("change", () => {
    syncShopSelects("data-shop-currency", select.value);
    localStorage.setItem(shopCurrencyKey, select.value);
    showToast(`Währung: ${select.value}. Konzept ohne Umrechnung.`);
  });
});

paintCart();
paintPrice();
