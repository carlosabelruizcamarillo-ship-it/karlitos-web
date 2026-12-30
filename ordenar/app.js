const isDelivery = document.body.dataset.delivery === "true";
const DELIVERY_ZONES = {
  zone1: { minimum: 100, fee: 50 },
  zone1_55: { minimum: 100, fee: 55 },
  zone1_60: { minimum: 100, fee: 60 },
  zone1_65: { minimum: 100, fee: 65 },
  zone1_75: { minimum: 100, fee: 75 },
  zone1_85: { minimum: 100, fee: 85 },
  zone2: { minimum: 300, fee: 100 },
  zone2_120: { minimum: 300, fee: 120 },
  pending75: { minimum: null, fee: 75 },
  pending85: { minimum: null, fee: 85 },
  pending95: { minimum: null, fee: 95 },
  pending100: { minimum: null, fee: 100 },
  pending110: { minimum: null, fee: 110 },
  pending120: { minimum: null, fee: 120 },
  pending130: { minimum: null, fee: 130 },
  pending135: { minimum: null, fee: 135 },
  pending140: { minimum: null, fee: 140 },
  pending145: { minimum: null, fee: 145 },
  pending150: { minimum: null, fee: 150 },
  pending155: { minimum: null, fee: 155 },
  pending160: { minimum: null, fee: 160 },
  pending170: { minimum: null, fee: 170 },
};
// Tabulador completo autorizado el 2026-10-20. null significa mínimo por confirmar.
// Los mínimos históricos se conservan; las variantes se resuelven por nombre completo.
const DELIVERY_COLONIES = {
  "Veredas": "zone1",
  "Buenos Aires": "zone1",
  "San Carlos": "zone1_55",
  "Villa Bonita": "zone1_60",
  "San Bernabé": "zone1_65",
  "Costa Dorada": "zone1_65",
  "Santa Catarina": "pending75",
  "San José Viejo": "zone1_75",
  "La Ballena": "pending85",
  "Santa Anita": "zone1_85",
  "La Ballena — segunda etapa": "pending95",
  "Puerto Nuevo": "pending95",
  "Monte Bello": "pending100",
  "Zacatal": "zone2",
  "Ampliación de Zacatal": "pending100",
  "INVI": "pending100",
  "Meza": "pending110",
  "Vista Hermosa": "pending120",
  "Santa Rosa": "zone2_120",
  "Ampliación de Santa Rosa": "pending130",
  "Vado de Santa Rosa": "pending130",
  "Villas de Cortez": "pending135",
  "Guaymitas": "pending140",
  "Desarrollo San Jorge": "pending140",
  "Monte Real — primer OXXO": "pending145",
  "Monte Real — segundo OXXO": "pending150",
  "Colinas": "pending150",
  "Chamizal": "pending150",
  "Monte Real — tercer OXXO": "pending155",
  "Colinas Plus": "pending155",
  "Centro": "pending160",
  "Magisterial": "pending170",
  "Viva Veredas": "zone1",
};
const DELIVERY_ALIASES = { "Las Veredas": "Veredas" };
const deliveryNameKey = (value) => typeof value === "string"
  ? value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/\s+/g, " ") : "";
const resolveDeliveryColony = (coverage) => {
  const key = deliveryNameKey(coverage);
  const colony = Object.keys(DELIVERY_COLONIES).find(name => deliveryNameKey(name) === key);
  const alias = Object.keys(DELIVERY_ALIASES).find(name => deliveryNameKey(name) === key);
  return colony || (alias ? DELIVERY_ALIASES[alias] : null);
};
const deliveryDetails = (subtotal, coverage) => {
  const colony = resolveDeliveryColony(coverage);
  const zone = colony ? DELIVERY_ZONES[DELIVERY_COLONIES[colony]] : undefined;
  const minimumPending = Boolean(zone && zone.minimum === null);
  const selected = Boolean(zone) || coverage === "unsure";
  const shortage = zone && !minimumPending ? Math.max(0, zone.minimum - subtotal) : 0;
  return { zone, coverage: colony || "", minimumPending, selected, shortage, subtotal, fee: zone ? zone.fee : null,
    total: zone ? subtotal + zone.fee : null, canContinue: selected && shortage === 0 };
};
let deliveryLocation = "";
let locationRequest = 0;
const WHATSAPP_NUMBER = "526242112620";
const STORAGE_KEY = "karlitos_order_v1";
const STORAGE_TTL_MS = 6 * 60 * 60 * 1000;
const SAUCE_PRICE = 20;
const BURGER_PROMO_ID = "promo-hamburguesas-mv";
const BURGER_EXTRA_ID = "promo-hamburguesas-extra";

const conTodoIngredients = [
  "tomate",
  "lechuga",
  "crema/mayonesa",
  "mostaza",
  "catsup",
  "salsa",
];

const sauceOptions = [
  "Tamarindo",
  "Buffalo",
  "BBQ",
  "BBQ picante",
  "Mango habanero",
  "Piña Hot",
];

const friesToppings = ["Crema", "Cátsup", "Mostaza", "Queso amarillo", "Chipotle"];
const friesMeats = ["Asada", "Adobada", "Deshebrada"];

const categories = [
  { id: "promos", label: "Promos" },
  { id: "hot-dogs", label: "Hot Dogs" },
  { id: "hamburguesas", label: "Hamburguesas" },
  { id: "boneless-alitas", label: "Boneless/Alitas" },
  { id: "burros", label: "Burros" },
  { id: "tortitas", label: "Tortitas", note: "2 panes de hot dog dorados con mantequilla a la plancha." },
  { id: "papas", label: "Papas" },
  { id: "bebidas", label: "Bebidas" },
];

const categoryLabels = {
  promos: "🔥 Promos",
  "hot-dogs": "🌭 Hot Dogs",
  hamburguesas: "🍔 Hamburguesas",
  "boneless-alitas": "🍗 Boneless",
  burros: "🌯 Burros",
  tortitas: "🥪 Tortitas",
  papas: "🍟 Papas",
  bebidas: "🥤 Bebidas",
};

const MEATS = ["Asada", "Adobada", "Deshebrada"];
// Productos que llevan carne a elegir. "optional" permite "Sin preferencia".
const MEAT_PRODUCTS = {
  "super-burro": {}, "quesaburro": {}, "super-burro-papas": {}, "quesaburro-papas": {},
  "carnipapas": { optional: true }, "papas-especiales": { optional: true },
};
// Fotos reales por producto: agrega aquí el id y su archivo de /ordenar/fotos/ y aparece "Ver foto".
const PRODUCT_PHOTOS = {
  "hotdog-super-especial": "/ordenar/fotos/hotdog-super-especial.webp",
};
const PROMO_DAYS = {
  "promo-hotdogs-martes": [2], "promo-tortitas-jueves": [4], "promo-hamburguesas-mv": [3, 5], "combo-familiar-domingo": [0],
};
const PROMO_DAY_LABELS = {
  "promo-hotdogs-martes": "Martes", "promo-tortitas-jueves": "Jueves", "promo-hamburguesas-mv": "Miércoles y viernes", "combo-familiar-domingo": "Domingo",
};
// Hora de Los Cabos. Antes de las 4 AM sigue contando la noche anterior.
const localClock = () => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Mazatlan", weekday: "short", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date()).map((part) => [part.type, part.value]));
  const hour = Number(parts.hour);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  return hour < 4 ? { day: (day + 6) % 7, hour: hour + 24 } : { day, hour };
};
const promoDayNote = (id) => PROMO_DAY_LABELS[id]
  ? [`Día de la promo: ${PROMO_DAY_LABELS[id].toLowerCase()}${promoIsToday(id) ? " (hoy)" : " (hoy no es ese día)"}`] : [];
const promoIsToday = (id) => !PROMO_DAYS[id] || PROMO_DAYS[id].includes(localClock().day);

const products = [
  { id: "promo-hotdogs-martes", category: "promos", name: "Promo Martes · 3 Hot Dogs + papas", price: 150, type: "promo", food: true, customizable: true, pieces: 3, pieceLabel: "Hot Dog", promo: true },
  { id: "promo-tortitas-jueves", category: "promos", name: "Promo Jueves · 3 Tortitas", price: 180, type: "promo", food: true, customizable: true, pieces: 3, pieceLabel: "Tortita", promo: true },
  { id: "promo-hamburguesas-mv", category: "promos", name: "Promo Miércoles/Viernes · 3 Hamburguesas", price: 160, type: "promo", food: true, customizable: true, pieces: 3, pieceLabel: "Hamburguesa", promo: true },
  { id: "promo-hamburguesas-extra", category: "promos", name: "Extra para promo hamburguesas: orden de papas + 1 L de agua de Jamaica", price: 90, type: "promo", food: true, customizable: false, promo: true },
  { id: "combo-familiar-domingo", category: "promos", name: "Domingo · Combo Familiar", price: 460, detail: "3 hamburguesas + boneless + papas + 2 refrescos", type: "promo", food: true, customizable: true, pieces: 3, pieceLabel: "Hamburguesa", promo: true },

  { id: "hotdog-clasico", category: "hot-dogs", name: "Hot Dog clásico", price: 35, type: "con-todo", food: true },
  { id: "hotdog-carne", category: "hot-dogs", name: "Hot Dog con carne", price: 55, type: "con-todo", food: true },
  { id: "hotdog-papas", category: "hot-dogs", name: "Hot Dog con papas", price: 60, type: "con-todo", food: true },
  { id: "hotdog-carne-queso", category: "hot-dogs", name: "Hot Dog carne y queso", price: 65, type: "con-todo", food: true },
  { id: "hotdog-super-especial", category: "hot-dogs", name: "Hot Dog súper especial", price: 85, detail: "Carne, queso, tocino y papitas dentro", type: "con-todo", food: true },

  { id: "hamburguesa-sencilla", category: "hamburguesas", name: "Hamburguesa sencilla", price: 95, type: "con-todo", food: true },
  { id: "hamburguesa-papas", category: "hamburguesas", name: "Hamburguesa con papas", price: 125, type: "con-todo", food: true },
  { id: "hamburguesa-especial", category: "hamburguesas", name: "Hamburguesa especial", price: 145, detail: "Doble carne, queso gratinado, tocino, aguacate y papitas dentro", type: "con-todo", food: true },

  { id: "boneless-sencillos", category: "boneless-alitas", name: "Sencillos", price: 180, type: "boneless", food: true, presentation: "sencillos" },
  { id: "boneless-papas", category: "boneless-alitas", name: "Con papas", price: 210, type: "boneless", food: true, presentation: "con-papas" },
  { id: "boneless-combo", category: "boneless-alitas", name: "Con combo", price: 260, detail: "Incluye papas + bebida + dedos de queso", type: "boneless", food: true, presentation: "con-combo" },

  { id: "super-burro", category: "burros", name: "Super burro", displayName: "Sencillo", price: 115, detail: "Asada, deshebrada o adobada", type: "con-todo", food: true },
  { id: "quesaburro", category: "burros", name: "Quesaburro", price: 145, detail: "Asada, deshebrada o adobada", type: "con-todo", food: true },
  { id: "super-burro-papas", category: "burros", name: "Super burro con papas", displayName: "Sencillo con papas", price: 145, detail: "Asada, deshebrada o adobada", type: "con-todo", food: true },
  { id: "quesaburro-papas", category: "burros", name: "Quesaburro con papas", displayName: "Quesaburro con papas", price: 170, detail: "Asada, deshebrada o adobada", type: "con-todo", food: true },

  { id: "tortita-sencilla", category: "tortitas", name: "Tortita sencilla", price: 95, type: "con-todo", food: true },
  { id: "tortita-papas", category: "tortitas", name: "Tortita con papas", price: 125, type: "con-todo", food: true },
  { id: "tortita-especial", category: "tortitas", name: "Tortita especial", price: 145, detail: "Queso gratinado, aguacate, tocino y papitas dentro", type: "con-todo", food: true },

  { id: "papas", category: "papas", name: "Papas", displayName: "Sencillas", price: 70, type: "fries", customizable: true, food: true },
  { id: "salchipapas", category: "papas", name: "Salchipapas", price: 100, type: "fries", customizable: true, food: true },
  { id: "carnipapas", category: "papas", name: "Carnipapas", price: 110, type: "fries", customizable: true, food: true },
  { id: "papas-especiales", category: "papas", name: "Papas especiales", displayName: "Especiales", price: 170, detail: "Carne, salchichas y queso gratinado", type: "fries", customizable: true, food: true },
  { id: "tocino-frito", category: "papas", name: "Tocino frito", price: 30, type: "standard", food: true },

  { id: "agua-fruta-litro", category: "bebidas", name: "Jamaica / Agua de fruta 1 L", price: 60, type: "drink", drink: true },
  { id: "refresco", category: "bebidas", name: "Refresco", price: 40, type: "drink", drink: true },
  { id: "agua-natural", category: "bebidas", name: "Agua Ciel litro", price: 30, type: "drink", drink: true },
];

const presentationNames = {
  sencillos: { Boneless: "Boneless sencillos", Alitas: "Alitas sencillas" },
  "con-papas": { Boneless: "Boneless con papas", Alitas: "Alitas con papas" },
  "con-combo": { Boneless: "Boneless con combo", Alitas: "Alitas con combo" },
};

// idioma.js traduce la pantalla. El mensaje siempre sale en español; solo avisa si el cliente usa inglés.
const tr = (text) => window.KarlitosIdioma?.t(text) ?? text;
// Apagado hasta que el agente de WhatsApp publicado entienda ese renglón.
const SEND_CUSTOMER_LANGUAGE = false;
const customerLanguageLines = () => SEND_CUSTOMER_LANGUAGE && window.KarlitosIdioma?.actual === "en" ? ["", "Idioma del cliente: inglés"] : [];

const state = {
  cart: [],
  mode: isDelivery ? "Domicilio" : "Recoger",
  customerName: "",
  source: new URLSearchParams(window.location.search).get("src") || "",
  skippedUpsell: false,
  view: "menu",
  paymentMethod: "cash",
};

let activeProduct = null;
let cartEdit = null;
let returnToPreview = false;

const money = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const formatMoney = (amount) => money.format(amount || 0);
const findProduct = (id) => products.find((product) => product.id === id);
const cartCount = () => state.cart.reduce((sum, line) => sum + line.quantity, 0);
const cartTotal = () => state.cart.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
const hasFood = () => state.cart.some((line) => line.food);
const hasDrink = () => state.cart.some((line) => line.drink);

const lineSignature = (line) =>
  JSON.stringify({
    productId: line.productId,
    name: line.name,
    unitPrice: line.unitPrice,
    customizations: line.customizations,
    note: line.note,
    promo: line.promo,
  });

const removeProductLines = (productId) => {
  state.cart = state.cart.filter((line) => cartEdit ? line !== cartEdit : line.productId !== productId);
};

const saveState = () => {
  if (isDelivery) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, timestamp: Date.now() }));
  } catch { /* Sin almacenamiento, el pedido sigue funcionando en esta página. */ }
};

const readSavedState = () => {
  if (isDelivery) return null;
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!parsed || !parsed.timestamp || Date.now() - parsed.timestamp > STORAGE_TTL_MS) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* sin almacenamiento */ }
    return null;
  }
};

const addLine = (line, quantity = 1) => {
  const nextLine = { ...line, quantity };
  const signature = lineSignature(nextLine);
  const existing = state.cart.find((cartLine) => lineSignature(cartLine) === signature);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push(nextLine);
  }
  state.skippedUpsell = false;
  render();
  saveState();
};

const addStandardProduct = (product, meat = "") => {
  addLine({
    productId: product.id,
    name: product.name,
    unitPrice: product.price,
    customizations: [
      ...(meat ? [`Carne: ${meat}`] : []),
      ...(product.type === "con-todo" ? ["Con todo", "Cebolla asada"] : []),
    ],
    note: "",
    food: Boolean(product.food),
    drink: Boolean(product.drink),
    promo: product.promo ? "Promoción" : "",
  });
};

const updateLineQuantity = (index, delta) => {
  const line = state.cart[index];
  if (!line) return;
  line.quantity += delta;
  if (line.quantity <= 0) {
    state.cart.splice(index, 1);
  }
  if (line.productId === BURGER_PROMO_ID) limitBurgerExtras();
  render();
  saveState();
};

const getProductCount = (productId) =>
  state.cart.reduce((sum, line) => (line.productId === productId ? sum + line.quantity : sum), 0);

// Each optional extra belongs to one hamburger promo.
const limitBurgerExtras = () => {
  let remaining = getProductCount(BURGER_PROMO_ID);
  state.cart = state.cart.filter((line) => {
    if (line.productId !== BURGER_EXTRA_ID) return true;
    line.quantity = Math.min(line.quantity, remaining);
    remaining -= line.quantity;
    return line.quantity > 0;
  });
};

const openBurgerExtraOffer = () => {
  const extra = findProduct(BURGER_EXTRA_ID).price;
  $("#burger-extra-add").textContent = `Agregar extra +${formatMoney(extra)}`;
  openModal($("#burger-extra-modal"));
};

const renderMenu = () => {
  const root = $("#menu-root");
  root.innerHTML = categories
    .map((category) => {
      const rows = products
        .filter((product) => product.category === category.id && product.id !== BURGER_EXTRA_ID)
        .sort((a, b) => category.id === "promos" ? promoIsToday(b.id) - promoIsToday(a.id) : 0)
        .map((product) => {
          const canCustomize = product.type === "con-todo" || product.type === "boneless" || product.customizable;
          const promoDay = PROMO_DAY_LABELS[product.id];
          const cardName = promoDay ? product.name.split(" · ")[1] : product.displayName || product.name;
          return `
            <article class="product-row" data-product-id="${product.id}">
              <div class="product-title">
                ${promoDay ? `<em class="promo-day ${promoIsToday(product.id) ? "is-today" : ""}">${promoIsToday(product.id) ? `Hoy · ${promoDay}` : promoDay}</em>` : ""}
                <strong>${cardName}</strong>
                ${product.detail ? `<span>${product.detail}</span>` : ""}
                ${PRODUCT_PHOTOS[product.id] ? `<button class="photo-button" type="button" data-action="photo" aria-haspopup="dialog" aria-label="Ver foto de ${cardName}">Ver foto</button>` : ""}
              </div>
              <div class="product-price">${formatMoney(product.price)}</div>
              <div class="row-actions">
                <div class="qty-control" aria-label="Cantidad de ${cardName}">
                  <button type="button" data-action="minus" aria-label="Quitar ${cardName}">−</button>
                  <span data-count="${product.id}">0</span>
                  <button type="button" data-action="plus" aria-label="Agregar ${cardName}">+</button>
                </div>
                ${canCustomize ? `<button class="customize-button" type="button" data-action="customize">Personalizar</button>` : ""}
              </div>
              ${product.id === BURGER_PROMO_ID ? `
                <div id="burger-extra-inline" class="burger-extra-inline" data-product-id="${BURGER_EXTRA_ID}" hidden>
                  <div class="product-title"><strong>Orden de papas + 1 L de agua de Jamaica · +${formatMoney(findProduct(BURGER_EXTRA_ID).price)}</strong><span>Opcional · Un extra por promo</span></div>
                  <div class="qty-control" aria-label="Extras de orden de papas y 1 L de agua de Jamaica">
                    <button type="button" data-action="minus" aria-label="Quitar extra de orden de papas y 1 L de agua de Jamaica">−</button>
                    <span data-count="${BURGER_EXTRA_ID}">0</span>
                    <button id="burger-extra-plus" type="button" data-action="plus" aria-label="Agregar extra de orden de papas y 1 L de agua de Jamaica">+</button>
                  </div>
                </div>` : ""}
            </article>
          `;
        })
        .join("");

      return `
        <section id="${category.id}" class="menu-section">
          <div class="section-head">
            <h2>${categoryLabels[category.id] || category.label}</h2>
            ${category.note ? `<div class="section-note">${category.note}</div>` : ""}
          </div>
          <div class="product-list">${rows}</div>
        </section>
      `;
    })
    .join("");
};

const renderCounts = () => {
  $$(".product-row").forEach((row) => row.classList.toggle("in-cart", getProductCount(row.dataset.productId) > 0));
  if (!$("#burger-extra-inline")) {
    $$("[data-count]").forEach((node) => { node.textContent = String(getProductCount(node.dataset.count)); });
    return;
  }
  $("#burger-extra-inline").hidden = getProductCount(BURGER_PROMO_ID) === 0;
  $("#burger-extra-plus").disabled = getProductCount(BURGER_EXTRA_ID) >= getProductCount(BURGER_PROMO_ID);
  $$("[data-count]").forEach((node) => {
    node.textContent = String(getProductCount(node.dataset.count));
  });
};

const escapeText = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

const cartLinesMarkup = (editable = false) => state.cart
    .map((line, index) => {
      const product = findProduct(line.productId);
      const canCustomize = product && (product.customizable || ["con-todo", "boneless"].includes(product.type));
      const details = [
        ...(line.customizations || []),
        line.note ? `Nota: ${line.note}` : "",
        line.promo || "",
      ].filter(Boolean);
      return `
        <article class="cart-line">
          <div>
            <strong>${escapeText(line.name)} · ${formatMoney(line.unitPrice * line.quantity)}</strong>
            ${details.map((detail) => `<small>• ${escapeText(detail)}</small>`).join("")}
          </div>
          <div class="qty-control" aria-label="Cantidad de ${escapeText(line.name)}">
            <button type="button" data-cart-index="${index}" data-cart-delta="-1" aria-label="Quitar uno">−</button>
            <span>${line.quantity}</span>
            <button type="button" data-cart-index="${index}" data-cart-delta="1" aria-label="Agregar uno" ${line.productId === BURGER_EXTRA_ID && getProductCount(BURGER_EXTRA_ID) >= getProductCount(BURGER_PROMO_ID) ? "disabled" : ""}>+</button>
          </div>
          ${editable && canCustomize ? `<button type="button" class="customize-button" data-edit-cart="${index}">Personalizar</button>` : ""}
        </article>
      `;
    })
    .join("");

const renderCheckout = () => {
  const checkout = $("#checkout");
  const items = $("#checkout-items");
  const total = $("#checkout-total");
  const upsell = $("#drink-upsell");
  const hasItems = state.cart.length > 0;

  checkout.hidden = (!isDelivery && !hasItems) || state.view !== "checkout";
  if (!hasItems) { items.innerHTML = ""; upsell.hidden = true; total.textContent = formatMoney(0); return; }

  items.innerHTML = cartLinesMarkup(true);

  total.textContent = formatMoney(cartTotal());
  upsell.hidden = !(hasFood() && !hasDrink() && !state.skippedUpsell);
  renderPaymentRules();
};

const renderCartBar = () => {
  const bar = $("#cart-bar");
  const summary = $("#cart-bar-summary");
  const count = cartCount();
  bar.hidden = count === 0 || state.view === "checkout";
  summary.textContent = `${count} ${count === 1 ? "producto" : "productos"} · ${formatMoney(cartTotal())}`;
};

// Enlace sin monto definido proporcionado por el usuario; Karlitos verifica el pago.
const MERCADO_PAGO_LINK = "https://link.mercadopago.com.mx/krlitoshotdogs";
const allowedPaymentMethods = () => isDelivery ? ["cash", "transfer"] : ["cash", "card-local", "card-online", "transfer"];
const selectedPaymentMethod = () => allowedPaymentMethods().includes(state.paymentMethod) ? state.paymentMethod : "cash";
const paymentLabel = () => ({
  cash: isDelivery ? "Efectivo al repartidor" : "Efectivo en local",
  "card-local": "Tarjeta en local",
  "card-online": "Tarjeta en línea · Mercado Pago (pendiente de verificación por Karlitos)",
  transfer: "Transferencia (pendiente de verificación por Karlitos)",
})[selectedPaymentMethod()];

const renderPaymentRules = () => {
  const method = selectedPaymentMethod();
  $("#transfer-payment").hidden = method !== "transfer";
  $("#payment-description").textContent = ({
    cash: isDelivery ? "Paga en efectivo al repartidor cuando recibas tu pedido." : "Paga en efectivo en Karlitos al recoger o consumir tu pedido.",
    "card-local": "Paga con tarjeta en la terminal de Karlitos.",
    "card-online": "Paga en línea con Mercado Pago y envía tu pedido por WhatsApp.",
    transfer: "Consulta los datos de transferencia y comparte el comprobante por WhatsApp.",
  })[method];
  if (isDelivery) return;
  $("#online-payment").hidden = method !== "card-online";
  const paymentLink = $("#mercado-pago-link");
  paymentLink.hidden = !MERCADO_PAGO_LINK;
  if (MERCADO_PAGO_LINK) {
    paymentLink.href = MERCADO_PAGO_LINK;
    $("#online-payment-status").textContent = `Total del pedido: ${formatMoney(cartTotal())}. Escribe ese importe en Mercado Pago y comprueba que aparezca “Karlitos hotdogs”. Después vuelve aquí, envía tu pedido por WhatsApp y adjunta tu comprobante.`;
  }
  const link = $("#send-whatsapp");
  link.classList.remove("is-disabled");
  link.setAttribute("aria-disabled", "false");
};

const buildWhatsAppMessage = () => {
  const lines = ["PEDIDO KARLITOS", ""];
  if (state.customerName) {
    lines.push(`Nombre: ${state.customerName}`, "");
  }

  state.cart.forEach((line) => {
    lines.push(`${line.quantity}x ${line.name} — ${formatMoney(line.unitPrice * line.quantity)}`);
    const details = [
      ...promoDayNote(line.productId),
      ...(line.customizations || []),
      line.note ? `Nota: ${line.note}` : "",
    ].filter(Boolean);
    if (details.length) {
      details.forEach((detail) => lines.push(`• ${detail}`));
    } else {
      lines.push("• Normal");
    }
    lines.push("");
  });

  lines.push(`Modalidad: ${state.mode}`);
  lines.push(`Pago indicado por cliente: ${paymentLabel()}`);
  lines.push(`Total estimado: ${formatMoney(cartTotal())}`, ...customerLanguageLines());
  return lines.join("\n");
};

const updateWhatsapp = () => {
  if (isDelivery) { renderDelivery(); return; }
  const link = $("#send-whatsapp");
  if (!state.cart.length) {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    return;
  }
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
  link.textContent = `Enviar por WhatsApp · ${formatMoney(cartTotal())}`;
};

const render = () => {
  if (!state.cart.length && !(isDelivery && state.view === "checkout" && $("#delivery-coverage").value === "unsure")) state.view = "menu";
  document.body.classList.toggle("in-checkout", state.view === "checkout");
  $("#resume-clear").hidden = state.cart.length === 0;
  renderCounts();
  renderCartBar();
  renderCheckout();
  updateWhatsapp();
};

const openModal = (modal) => {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeModal = (modal) => {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (cartEdit && ["custom-modal", "fries-modal", "boneless-modal"].includes(modal.id)) {
    cartEdit = null;
    if (returnToPreview) openCartPreview();
    returnToPreview = false;
  }
};

// La foto se descarga hasta que el cliente toca "Ver foto".
const openPhoto = (product) => {
  let modal = $("#photo-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "photo-modal";
    modal.className = "modal";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal-backdrop" data-photo-close></div>
      <section class="sheet" role="dialog" aria-modal="true" aria-labelledby="photo-title">
        <div class="sheet-head">
          <div><h2 id="photo-title"></h2><span id="photo-price"></span></div>
          <button type="button" class="icon-button" data-photo-close aria-label="Cerrar">×</button>
        </div>
        <img id="photo-image" class="photo-image" alt="" />
        <p id="photo-detail" class="photo-detail"></p>
        <button id="photo-add" class="primary-button" type="button">Agregar</button>
      </section>`;
    document.body.append(modal);
    modal.addEventListener("click", (event) => {
      const add = event.target.closest("#photo-add");
      if (!add && !event.target.closest("[data-photo-close]")) return;
      closeModal(modal);
      const row = $(`#menu-root [data-product-id="${modal.dataset.photoOf}"]`);
      row?.querySelector('[data-action="photo"]')?.focus({ preventScroll: true });
      if (add) row?.querySelector('[data-action="plus"]')?.click();
    });
    modal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") modal.querySelector(".icon-button").click();
      if (event.key === "Tab") {
        event.preventDefault();
        (document.activeElement.id === "photo-add" ? modal.querySelector(".icon-button") : $("#photo-add")).focus();
      }
    });
    $("#photo-image").addEventListener("error", (event) => { event.target.hidden = true; });
  }
  const image = $("#photo-image");
  modal.dataset.photoOf = product.id;
  $("#photo-title").textContent = product.name;
  $("#photo-price").textContent = formatMoney(product.price);
  $("#photo-detail").textContent = product.detail || "";
  image.hidden = false;
  image.alt = `Foto de ${product.name}`;
  image.src = PRODUCT_PHOTOS[product.id];
  openModal(modal);
  modal.querySelector(".icon-button").focus();
};

const openCartPreview = () => {
  $("#cart-preview-items").innerHTML = cartLinesMarkup(true);
  $("#cart-preview-total").textContent = formatMoney(cartTotal());
  openModal($("#cart-preview-modal"));
  $("#keep-shopping").focus();
};

const renderMeatSection = (selected = "") => {
  const section = $("#meat-section");
  const needsMeat = Boolean(MEAT_PRODUCTS[activeProduct.id]);
  section.hidden = !needsMeat;
  section.innerHTML = needsMeat ? `<p>¿De qué carne?</p><div class="segmented">${meatRadios("meat", selected)}</div>` : "";
};

const meatRadios = (name, selected = "") => MEATS.map((meat) =>
  `<label><input type="radio" name="${name}" value="${meat}" required ${meat === selected ? "checked" : ""} /> ${meat}</label>`).join("");

const openMeatModal = (product) => {
  activeProduct = product;
  $("#meat-title").textContent = product.name;
  $("#meat-options").innerHTML = [...MEATS, ...(MEAT_PRODUCTS[product.id].optional ? ["Sin preferencia"] : [])]
    .map((meat) => `<button type="button" class="meat-button" data-meat="${meat === "Sin preferencia" ? "" : meat}">${meat}</button>`).join("");
  openModal($("#meat-modal"));
};

const customizationCount = (product) =>
  Math.max(1, cartEdit?.quantity || getProductCount(product.id)) * (product.pieces || 1);

const pieceTitle = (index) => activeProduct.pieces
  ? `Promo ${Math.floor(index / activeProduct.pieces) + 1} · ${activeProduct.pieceLabel} ${index % activeProduct.pieces + 1}`
  : `Unidad ${index + 1}`;

const openCustomModal = (product) => {
  activeProduct = product;
  $("#custom-title").textContent = product.name;
  $("#custom-price").textContent = formatMoney(product.price);
  $("#custom-note").value = "";
  renderMeatSection();
  $("#with-everything").checked = true;
  $("#bulk-choice").hidden = customizationCount(product) < 2;
  $("#bulk-choice > p").textContent = product.pieces
    ? `${customizationCount(product)} piezas · ¿Todas iguales?`
    : "¿Todas iguales?";
  const bulkSame = $('input[name="bulk-mode"][value="same"]');
  if (bulkSame) bulkSame.checked = true;
  $("#unit-customizations").hidden = true;
  $("#unit-customizations").innerHTML = "";
  $$("[data-global-custom]").forEach((node) => {
    node.hidden = false;
  });

  $("#ingredient-options").innerHTML = conTodoIngredients
    .map(
      (ingredient) => `
        <label>
          <input type="checkbox" name="remove-ingredient" value="${ingredient}" />
          ${ingredient}
        </label>
      `
    )
    .join("");

  $$('input[name="free-option"]').forEach((input) => {
    input.checked = false;
  });
  const onionAsada = $('input[name="onion"][value="asada"]');
  if (onionAsada) onionAsada.checked = true;
  openModal($("#custom-modal"));
};

const lineMeat = (line) => line?.customizations?.find((detail) => detail.startsWith("Carne: "))?.slice(7) || "";

const getUnitEditorMarkup = (unitNumber) => `
  <article class="unit-card" data-unit-card="${unitNumber}">
    <h3>${pieceTitle(unitNumber - 1)}</h3>
    ${MEAT_PRODUCTS[activeProduct.id] ? `<div class="sheet-section"><p>¿De qué carne?</p><div class="segmented">${meatRadios(`unit-meat-${unitNumber}`, lineMeat(cartEdit))}</div></div>` : ""}
    <div class="sheet-section">
      <p>¿Cómo quieres la cebolla?</p>
      <div class="segmented" role="radiogroup" aria-label="¿Cómo quieres la cebolla?">
        <label><input type="radio" name="unit-onion-${unitNumber}" value="asada" checked /> Cebolla asada</label>
        <label><input type="radio" name="unit-onion-${unitNumber}" value="cruda" /> Cebolla cruda</label>
        <label><input type="radio" name="unit-onion-${unitNumber}" value="sin cebolla" /> Sin cebolla</label>
      </div>
    </div>
    <div class="sheet-section">
      <p>Quitar otros ingredientes</p>
      <div class="chip-grid">
        ${conTodoIngredients
          .map(
            (ingredient) => `
              <label>
                <input type="checkbox" name="unit-remove-${unitNumber}" value="${ingredient}" />
                ${ingredient}
              </label>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="sheet-section">
      <p>Opciones gratis</p>
      <div class="chip-grid">
        <label><input type="checkbox" name="unit-free-${unitNumber}" value="chipotle" /> Chipotle</label>
        <label><input type="checkbox" name="unit-free-${unitNumber}" value="queso amarillo tipo nachos" /> Queso amarillo</label>
      </div>
    </div>
    <label class="note-field">
      <span>Nota especial opcional</span>
      <textarea name="unit-note-${unitNumber}" rows="2" maxlength="120" placeholder="Ej. salsa aparte"></textarea>
    </label>
  </article>
`;

const updateBulkModeUI = () => {
  const quantity = customizationCount(activeProduct);
  const split = $('input[name="bulk-mode"]:checked')?.value === "split";
  const unitWrap = $("#unit-customizations");

  $$("[data-global-custom]").forEach((node) => {
    node.hidden = split;
  });

  if (split) { $("#meat-section").hidden = true; $("#meat-section").innerHTML = ""; }
  else renderMeatSection(lineMeat(cartEdit));
  unitWrap.hidden = !split;
  unitWrap.innerHTML = split
    ? Array.from({ length: quantity }, (_, index) => getUnitEditorMarkup(index + 1)).join("")
    : "";
};

const buildCustomDetails = (removed, onion, freeOptions) => {
  const normalizedRemoved = onion === "sin cebolla"
    ? Array.from(new Set([...removed, "cebolla"]))
    : removed;
  const details = [];

  if (normalizedRemoved.length) {
    details.push(...normalizedRemoved.map((ingredient) => `Sin ${ingredient}`));
  } else {
    details.push("Con todo");
  }

  if (onion !== "sin cebolla") {
    details.push(`Cebolla ${onion}`);
  }
  details.push(...freeOptions.map((option) => `Con ${option}`));
  return details;
};

const customLineFromValues = ({ removed, onion, freeOptions, note, meat }) => {
  const details = [...(meat ? [`Carne: ${meat}`] : []), ...buildCustomDetails(removed, onion, freeOptions)];

  return {
    productId: activeProduct.id,
    name: activeProduct.name,
    unitPrice: activeProduct.price,
    customizations: details,
    note,
    food: true,
    drink: false,
    promo: "",
  };
};

const customLineFromForm = () =>
  customLineFromValues({
    removed: $$('input[name="remove-ingredient"]:checked').map((input) => input.value),
    onion: $('input[name="onion"]:checked')?.value || "asada",
    freeOptions: $$('input[name="free-option"]:checked').map((input) => input.value),
    note: $("#custom-note").value.trim(),
    meat: $('input[name="meat"]:checked')?.value || "",
  });

const customLinesByUnit = () =>
  $$("[data-unit-card]").map((card) => {
    const unit = card.dataset.unitCard;
    return customLineFromValues({
      removed: $$(`input[name="unit-remove-${unit}"]:checked`).map((input) => input.value),
      onion: $(`input[name="unit-onion-${unit}"]:checked`)?.value || "asada",
      freeOptions: $$(`input[name="unit-free-${unit}"]:checked`).map((input) => input.value),
      note: card.querySelector(`textarea[name="unit-note-${unit}"]`)?.value.trim() || "",
      meat: $(`input[name="unit-meat-${unit}"]:checked`)?.value || "",
    });
  });

const friesLineFromCard = (card) => {
  const selected = (name) => Array.from(card.querySelectorAll(`input[data-fries="${name}"]:checked`)).map((input) => input.value);
  const meat = selected("meat")[0];
  const toppings = selected("topping");
  const sauces = selected("sauce");
  const ranch = selected("ranch").length > 0;
  return {
    productId: activeProduct.id,
    name: activeProduct.name,
    unitPrice: activeProduct.price + SAUCE_PRICE * (sauces.length + Number(ranch)),
    customizations: [
      ...(meat ? [`Carne: ${meat}`] : []),
      ...(toppings.length ? [`Al gusto: ${toppings.join(", ")}`] : []),
      ...sauces.map((sauce) => `Salsa de la casa: ${sauce} +${formatMoney(SAUCE_PRICE)}`),
      ...(ranch ? [`Ranch +${formatMoney(SAUCE_PRICE)}`] : []),
    ],
    note: "", food: true, drink: false, promo: "",
  };
};

const updateFriesPrice = () => {
  const total = $$("[data-fries-card]").reduce((sum, card) => sum + friesLineFromCard(card).unitPrice, 0);
  const base = activeProduct.price * $$("[data-fries-card]").length;
  $("#fries-price").textContent = `Base: ${formatMoney(base)} · Extras: +${formatMoney(total - base)} · Total: ${formatMoney(total)}`;
  $("#fries-save").textContent = `Guardar · ${formatMoney(total)}`;
};

const openFriesModal = (product) => {
  activeProduct = product;
  const quantity = Math.max(1, cartEdit?.quantity || getProductCount(product.id));
  const existing = (cartEdit ? [cartEdit] : state.cart.filter((line) => line.productId === product.id))
    .flatMap((line) => Array.from({ length: line.quantity }, () => line));
  const hasMeat = ["carnipapas", "papas-especiales"].includes(product.id);
  $("#fries-title").textContent = product.name;
  $("#fries-options").innerHTML = Array.from({ length: quantity }, (_, index) => {
    const options = (values, kind, type = "checkbox") => values.map((value) => `
      <label><input type="${type}" data-fries="${kind}" name="fries-${kind}-${index}" value="${value}" />
      ${value}${kind === "sauce" ? ` +${formatMoney(SAUCE_PRICE)}` : ""}</label>`).join("");
    return `<article data-fries-card class="unit-card">
      ${quantity > 1 ? `<h3>Unidad ${index + 1}</h3>` : ""}
      ${hasMeat ? `<div class="sheet-section"><p>Elige tu carne</p>
        <div class="chip-grid">${options(["Sin preferencia", ...friesMeats], "meat", "radio")}</div>
        <small>Sujeto a disponibilidad. Te confirmamos por WhatsApp.</small></div>` : ""}
      <div class="sheet-section"><p>Agrégalas a tu gusto</p><small>Opcionales y sin costo. No se incluyen por defecto.</small>
        <div class="chip-grid">${options(friesToppings, "topping")}</div></div>
      <div class="sheet-section"><p>Salsas de la casa · +$20 por salsa</p>
        <div class="chip-grid">${options(sauceOptions, "sauce")}</div></div>
      <label class="all-in"><input type="checkbox" data-fries="ranch" value="Ranch" /> Ranch +$20</label>
    </article>`;
  }).join("");
  $$("[data-fries-card]").forEach((card, index) => {
    const details = existing[index]?.customizations || [];
    card.querySelectorAll("[data-fries]").forEach((input) => {
      const value = input.value;
      input.checked = input.dataset.fries === "meat" ? details.includes(`Carne: ${value}`)
        : input.dataset.fries === "topping" ? details.some((detail) => detail.startsWith("Al gusto: ") && detail.slice(10).split(", ").includes(value))
        : input.dataset.fries === "sauce" ? details.includes(`Salsa de la casa: ${value} +${formatMoney(SAUCE_PRICE)}`)
        : details.includes(`Ranch +${formatMoney(SAUCE_PRICE)}`);
      if (value === "Sin preferencia") input.value = "";
    });
  });
  updateFriesPrice();
  openModal($("#fries-modal"));
};

const openBonelessModal = (product) => {
  activeProduct = product;
  $("#boneless-title").textContent = product.name;
  $("#boneless-price").textContent = formatMoney(product.price);
  $("#sauce-options").innerHTML = sauceOptions
    .map(
      (sauce) => `
        <label>
          <input type="checkbox" name="sauce" value="${sauce}" />
          ${sauce}
        </label>
      `
    )
    .join("");
  $("#extra-sauce").innerHTML = `<option value="">Elige salsa extra</option>${sauceOptions
    .map((sauce) => `<option value="${sauce}">${sauce}</option>`)
    .join("")}`;
  $("#extra-sauce-enabled").checked = false;
  $("#extra-sauce-wrap").hidden = true;
  $$('input[name="protein"]').forEach((input) => {
    input.checked = false;
  });
  $("#sauce-count").textContent = "0 / 2";
  showBonelessError("");
  openModal($("#boneless-modal"));
};

const enforceSauceLimit = (changedInput) => {
  const checked = $$('input[name="sauce"]:checked');
  if (checked.length > 2) {
    changedInput.checked = false;
  }
  $("#sauce-count").textContent = `${$$('input[name="sauce"]:checked').length} / 2`;
};

const showBonelessError = (text) => { $("#boneless-error").textContent = text; };

const bonelessLineFromForm = () => {
  const protein = $('input[name="protein"]:checked')?.value;
  const sauces = $$('input[name="sauce"]:checked').map((input) => input.value);
  const extraEnabled = $("#extra-sauce-enabled").checked;
  const extraSauce = $("#extra-sauce").value;

  if (!protein) {
    showBonelessError("Elige boneless o alitas.");
    return null;
  }
  if (!sauces.length) {
    showBonelessError("Elige al menos una salsa.");
    return null;
  }
  if (extraEnabled && !extraSauce) {
    showBonelessError("Elige la salsa extra o quita esa opción.");
    return null;
  }

  const details = [`Salsas: ${sauces.join(" + ")}`];
  let unitPrice = activeProduct.price;
  if (extraEnabled) {
    details.push(`Salsa extra: ${extraSauce}`);
    details.push("Extra: +$20");
    unitPrice += SAUCE_PRICE;
  }

  return {
    productId: activeProduct.id,
    name: presentationNames[activeProduct.presentation][protein],
    unitPrice,
    customizations: details,
    note: "",
    food: true,
    drink: false,
    promo: "",
  };
};

const restoreSavedState = (saved) => {
  state.cart = Array.isArray(saved.cart) ? saved.cart : [];
  limitBurgerExtras();
  state.mode = ["Estoy en Karlitos", "Pagar en Karlitos"].includes(saved.mode) ? "Comer en Karlitos" : saved.mode || "Recoger";
  state.customerName = saved.customerName || "";
  state.source = state.source || saved.source || "";
  state.skippedUpsell = Boolean(saved.skippedUpsell);
  state.view = "menu";
  state.paymentMethod = saved.paymentMethod || (saved.onsitePayment === "Transferencia" || saved.transferReady ? "transfer" : "cash");
  state.paymentMethod = selectedPaymentMethod();
  $("#customer-name").value = state.customerName;
  const modeInput = $(`input[name="order-mode"][value="${CSS.escape(state.mode)}"]`);
  if (modeInput) modeInput.checked = true;
  const paymentInput = $(`input[name="payment-method"][value="${state.paymentMethod}"]`);
  if (paymentInput) paymentInput.checked = true;
  render();
};

const DELIVERY_CART_KEY = "karlitos_delivery_cart_v1";
const handoffToDelivery = (event) => {
  try {
    sessionStorage.setItem(DELIVERY_CART_KEY, JSON.stringify({ cart: state.cart, createdAt: Date.now() }));
  } catch {
    event.preventDefault();
    $("#delivery-handoff-note").textContent = "No pudimos conservar el pedido. Puedes abrir Servicio a domicilio desde el inicio y seleccionar tus productos allí.";
  }
};

const restoreDeliveryCart = () => {
  if (!isDelivery) return;
  try {
    const raw = sessionStorage.getItem(DELIVERY_CART_KEY);
    sessionStorage.removeItem(DELIVERY_CART_KEY);
    if (new URLSearchParams(window.location.search).get("from") !== "checkout" || !raw) return;
    const saved = JSON.parse(raw);
    const age = Date.now() - saved.createdAt;
    if (!Number.isFinite(age) || age < 0 || age > 15 * 60 * 1000 || !Array.isArray(saved.cart)) return;
    state.cart = saved.cart.filter(line => findProduct(line.productId)
      && Number.isInteger(line.quantity) && line.quantity > 0
      && Number.isFinite(line.unitPrice) && line.unitPrice >= 0
      && typeof line.name === "string" && Array.isArray(line.customizations)
      && line.customizations.every(value => typeof value === "string"));
    limitBurgerExtras();
    if (state.cart.length) state.view = "checkout";
  } catch { /* An unavailable or invalid handoff leaves the normal delivery flow usable. */ }
};

const copyTransferClabe = async () => {
  const status = $("#copy-clabe-status");
  const clabe = $("#transfer-clabe").textContent.trim();
  try {
    await navigator.clipboard.writeText(clabe);
    status.textContent = "CLABE copiada.";
  } catch {
    status.textContent = "No se pudo copiar. Selecciona y copia la CLABE que aparece arriba.";
  }
};

const initEvents = () => {
  document.addEventListener("karlitos:idioma", updateWhatsapp);
  $("#copy-clabe").addEventListener("click", copyTransferClabe);
  if (!isDelivery) $("#checkout-delivery")?.addEventListener("click", handoffToDelivery);
  $("#menu-root").addEventListener("click", (event) => {
    const row = event.target.closest("[data-product-id]");
    if (!row) return;
    const product = findProduct(row.dataset.productId);
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!product || !action) return;

    if (action === "photo") openPhoto(product);

    if (action === "plus") {
      if (product.id === BURGER_EXTRA_ID && getProductCount(BURGER_EXTRA_ID) >= getProductCount(BURGER_PROMO_ID)) return;
      if (product.type === "boneless") {
        openBonelessModal(product);
      } else if (MEAT_PRODUCTS[product.id]) {
        openMeatModal(product);
      } else {
        addStandardProduct(product);
        if (product.id === BURGER_PROMO_ID) openBurgerExtraOffer();
      }
    }

    if (action === "minus") {
      const index = state.cart.map((line) => line.productId).lastIndexOf(product.id);
      if (index >= 0) updateLineQuantity(index, -1);
    }

    // Cada renglón del pedido se edita por separado, sin borrar lo ya personalizado.
    if (action === "customize") {
      const lines = state.cart.filter((line) => line.productId === product.id);
      if (lines.length === 1) editCartLine(lines[0]);
      else if (lines.length > 1) openCartPreview();
    }
  });

  $("#meat-options").addEventListener("click", (event) => {
    const button = event.target.closest("[data-meat]");
    if (!button) return;
    addStandardProduct(activeProduct, button.dataset.meat);
    closeModal($("#meat-modal"));
  });
  $$("[data-close-meat]").forEach((node) => {
    node.addEventListener("click", () => closeModal($("#meat-modal")));
  });

  $("#burger-extra-add").addEventListener("click", () => {
    if (!$("#burger-extra-modal").hidden && getProductCount(BURGER_EXTRA_ID) < getProductCount(BURGER_PROMO_ID)) {
      addStandardProduct(findProduct(BURGER_EXTRA_ID));
    }
    closeModal($("#burger-extra-modal"));
  });
  $$("[data-close-burger-extra]").forEach((node) => {
    node.addEventListener("click", () => closeModal($("#burger-extra-modal")));
  });

  $("#fries-form").addEventListener("change", updateFriesPrice);
  $("#fries-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const lines = $$("[data-fries-card]").map(friesLineFromCard);
    removeProductLines(activeProduct.id);
    lines.forEach((line) => addLine(line));
    closeModal($("#fries-modal"));
  });
  $$("[data-close-fries]").forEach((node) => {
    node.addEventListener("click", () => closeModal($("#fries-modal")));
  });
  $("#cart-location").href = $(".location-fab").href;

  $("#custom-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const quantity = cartEdit?.quantity || getProductCount(activeProduct.id);
    const bulkMode = $('input[name="bulk-mode"]:checked')?.value || "same";

    if (activeProduct.pieces) {
      const promoCount = Math.max(1, quantity);
      const pieces = bulkMode === "split" ? customLinesByUnit() : [];
      const common = bulkMode === "split" ? null : customLineFromForm();
      removeProductLines(activeProduct.id);
      for (let promo = 0; promo < promoCount; promo += 1) {
        const details = [];
        for (let piece = 0; piece < activeProduct.pieces; piece += 1) {
          const line = common || pieces[promo * activeProduct.pieces + piece];
          details.push(`${activeProduct.pieceLabel} ${piece + 1}: ${line.customizations.join(", ")}${line.note ? ` · Nota: ${line.note}` : ""}`);
        }
        addLine({
          productId: activeProduct.id,
          name: activeProduct.name,
          unitPrice: activeProduct.price,
          customizations: details,
          note: "",
          food: true,
          drink: false,
          promo: "Promoción",
        });
      }
    } else if (quantity > 1 && bulkMode === "split") {
      removeProductLines(activeProduct.id);
      customLinesByUnit().forEach((line, index) => {
        addLine({ ...line, customizations: [`Unidad ${index + 1}`, ...line.customizations] }, 1);
      });
    } else {
      const line = customLineFromForm();
      removeProductLines(activeProduct.id);
      addLine(line, Math.max(1, quantity || 1));
    }

    closeModal($("#custom-modal"));
    if (activeProduct.id === BURGER_PROMO_ID && quantity === 0) openBurgerExtraOffer();
  });

  $$('input[name="bulk-mode"]').forEach((input) => {
    input.addEventListener("change", updateBulkModeUI);
  });

  $("#with-everything").addEventListener("change", (event) => {
    if (event.target.checked) {
      $$('input[name="remove-ingredient"]').forEach((input) => {
        input.checked = false;
      });
    }
  });

  $("#ingredient-options").addEventListener("change", () => {
    $("#with-everything").checked = $$('input[name="remove-ingredient"]:checked').length === 0;
  });

  $("#boneless-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const line = bonelessLineFromForm();
    if (!line) return;
    const quantity = cartEdit?.quantity || 1;
    if (cartEdit) removeProductLines(activeProduct.id);
    addLine(line, quantity);
    closeModal($("#boneless-modal"));
  });

  $("#sauce-options").addEventListener("change", (event) => {
    if (event.target.matches('input[name="sauce"]')) {
      enforceSauceLimit(event.target);
    }
  });

  $("#extra-sauce-enabled").addEventListener("change", (event) => {
    $("#extra-sauce-wrap").hidden = !event.target.checked;
  });

  $$("[data-close-modal]").forEach((node) => {
    node.addEventListener("click", () => closeModal($("#custom-modal")));
  });

  $$("[data-close-boneless]").forEach((node) => {
    node.addEventListener("click", () => closeModal($("#boneless-modal")));
  });

  $("#boneless-form").addEventListener("change", () => showBonelessError(""));

  $("#checkout-items").addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-cart]");
    if (edit) { editCartLine(state.cart[Number(edit.dataset.editCart)]); return; }
    const button = event.target.closest("[data-cart-index]");
    if (!button) return;
    updateLineQuantity(Number(button.dataset.cartIndex), Number(button.dataset.cartDelta));
  });

  const cartPreview = $("#cart-preview-modal");
  const closeCartPreview = () => {
    closeModal(cartPreview);
    $("#view-cart").focus();
  };
  $("#view-cart").addEventListener("click", () => {
    openCartPreview();
  });
  $("#cart-preview-items").addEventListener("click", (event) => {
    const step = event.target.closest("[data-cart-index]");
    if (step) {
      updateLineQuantity(Number(step.dataset.cartIndex), Number(step.dataset.cartDelta));
      if (state.cart.length) openCartPreview(); else closeModal(cartPreview);
      return;
    }
    const button = event.target.closest("[data-edit-cart]");
    if (!button) return;
    closeModal(cartPreview);
    returnToPreview = true;
    editCartLine(state.cart[Number(button.dataset.editCart)]);
  });
  function editCartLine(line) {
    const product = findProduct(line?.productId);
    if (!product) return;
    cartEdit = line;
    if (product.type === "fries") {
      openFriesModal(product);
    } else if (product.type === "boneless") {
      openBonelessModal(product);
      $$('input[name="protein"]').forEach((input) => {
        input.checked = presentationNames[product.presentation][input.value] === line.name;
      });
      const sauces = line.customizations.find((detail) => detail.startsWith("Salsas: "))?.slice(8).split(" + ") || [];
      $$('input[name="sauce"]').forEach((input) => { input.checked = sauces.includes(input.value); });
      $("#sauce-count").textContent = `${sauces.length} / 2`;
      const extra = line.customizations.find((detail) => detail.startsWith("Salsa extra: "))?.slice(13);
      $("#extra-sauce-enabled").checked = Boolean(extra);
      $("#extra-sauce-wrap").hidden = !extra;
      $("#extra-sauce").value = extra || "";
    } else {
      openCustomModal(product);
      const fillOptions = (details, note, unit) => {
        const prefix = unit ? `unit-` : "";
        const suffix = unit ? `-${unit}` : "";
        const onion = details.find((detail) => detail.startsWith("Cebolla "))?.slice(8) || (details.includes("Sin cebolla") ? "sin cebolla" : "asada");
        $$(`input[name="${prefix}onion${suffix}"]`).forEach((input) => { input.checked = input.value === onion; });
        $$(`input[name="${unit ? `unit-remove-${unit}` : "remove-ingredient"}"]`).forEach((input) => { input.checked = details.includes(`Sin ${input.value}`); });
        $$(`input[name="${unit ? `unit-free-${unit}` : "free-option"}"]`).forEach((input) => { input.checked = details.includes(`Con ${input.value}`); });
        const noteInput = unit ? $(`textarea[name="unit-note-${unit}"]`) : $("#custom-note");
        noteInput.value = note || "";
      };
      if (product.pieces && line.customizations.some((detail) => detail.startsWith(`${product.pieceLabel} 1:`))) {
        $('input[name="bulk-mode"][value="split"]').checked = true;
        updateBulkModeUI();
        for (let unit = 1; unit <= customizationCount(product); unit += 1) {
          const piece = (unit - 1) % product.pieces + 1;
          const detail = line.customizations.find((value) => value.startsWith(`${product.pieceLabel} ${piece}: `)) || "";
          const [options, note] = detail.slice(detail.indexOf(": ") + 2).split(" · Nota: ");
          fillOptions(options.split(", "), note, unit);
        }
      } else {
        renderMeatSection(lineMeat(line));
        fillOptions(line.customizations || [], line.note);
        $("#with-everything").checked = !line.customizations?.some((detail) => detail.startsWith("Sin "));
      }
    }
  }
  $$("[data-close-cart-preview]").forEach((node) => {
    node.addEventListener("click", closeCartPreview);
  });
  cartPreview.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCartPreview();
    if (event.key === "Tab") {
      const buttons = Array.from(cartPreview.querySelectorAll("button"));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  $("#continue-order").addEventListener("click", () => {
    if (isDelivery && $("#continue-order").disabled) return;
    state.view = "checkout";
    saveState();
    render();
    $("#checkout").scrollIntoView({ behavior: isDelivery ? "instant" : "smooth", block: "start" });
  });

  $("#modify-order").addEventListener("click", () => {
    state.view = "menu";
    saveState();
    render();
    $("#menu-root").scrollIntoView({ behavior: isDelivery ? "instant" : "smooth", block: "start" });
  });

  $("#customer-name").addEventListener("input", (event) => {
    state.customerName = event.target.value.trim();
    saveState();
    updateWhatsapp();
  });

  $$('input[name="order-mode"]').forEach((input) => {
    input.addEventListener("change", () => {
      state.mode = $('input[name="order-mode"]:checked')?.value || "Recoger";
      saveState();
      renderPaymentRules();
      updateWhatsapp();
    });
  });

  $$('input[name="payment-method"]').forEach((input) => {
    input.addEventListener("change", () => {
      state.paymentMethod = input.value;
      state.paymentMethod = selectedPaymentMethod();
      saveState();
      renderPaymentRules();
      updateWhatsapp();
    });
  });

  $("#drink-upsell").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.upsellSkip !== undefined) {
      state.skippedUpsell = true;
      render();
      saveState();
      return;
    }
    const product = findProduct(button.dataset.upsellId);
    if (product) addStandardProduct(product);
  });

  $("#send-whatsapp").addEventListener("click", (event) => {
    if (isDelivery) return;
    saveState();
  });

  const startFresh = () => {
    state.cart = [];
    state.customerName = "";
    state.mode = isDelivery ? "Domicilio" : "Recoger";
    state.skippedUpsell = false;
    state.view = "menu";
    state.paymentMethod = "cash";
    $("#customer-name").value = "";
    if (!isDelivery) $('input[name="order-mode"][value="Recoger"]').checked = true;
    $('input[name="payment-method"][value="cash"]').checked = true;
    $("#resume-panel").hidden = true;
    if (!isDelivery) try { localStorage.removeItem(STORAGE_KEY); } catch { /* sin almacenamiento */ }
    if (isDelivery) {
      $("#delivery-form").reset();
      $("#delivery-coverage").value = "";
      ["customer-name", "delivery-phone", "delivery-address"].forEach(id => document.getElementById(id).setCustomValidity(""));
      clearDeliveryLocation();
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  $("#resume-clear").addEventListener("click", startFresh);
  $("#start-fresh").addEventListener("click", startFresh);
  $("#resume-order").addEventListener("click", () => {
    $("#resume-panel").hidden = true;
  });

};

const setActiveNav = (sectionId) => {
  $$("[data-nav-section]").forEach((link) => {
    const isActive = link.dataset.navSection === sectionId;
    link.classList.toggle("is-active", isActive);
    link.setAttribute("aria-current", isActive ? "true" : "false");
  });
};

const initCategoryTracking = () => {
  $(".category-nav").scrollLeft = 0;
  setActiveNav($("[data-nav-section]").dataset.navSection);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) {
        setActiveNav(visible.target.id);
      }
    },
    {
      root: null,
      rootMargin: "-60px 0px -62% 0px",
      threshold: [0.12, 0.28, 0.45],
    }
  );

  categories.forEach((category) => {
    const section = document.getElementById(category.id);
    if (section) observer.observe(section);
  });
};

// Delivery shares the existing catalog and cart; personal data never enters storage.
const deliveryValue = (id) => document.getElementById(id).value.trim();
const renderDelivery = () => {
  renderPaymentRules();
  const subtotal = cartTotal();
  const coverage = deliveryValue("delivery-coverage");
  const { zone, minimumPending, selected, shortage, total, canContinue } = deliveryDetails(subtotal, coverage);
  const minimumMessage = minimumPending ? "Mínimo de compra por confirmar con Karlitos. Puedes preparar tu solicitud."
    : shortage ? `Agrega ${formatMoney(shortage)} más para solicitar servicio a domicilio en tu colonia.` : "";
  $("#consult-coverage").hidden = coverage !== "unsure";
  $("#menu-root").hidden = !selected;
  $(".category-nav").hidden = !selected;
  $("#delivery-subtotal").textContent = formatMoney(subtotal);
  $("#delivery-fee-label").textContent = "Envío";
  $("#delivery-fee").textContent = zone ? formatMoney(zone.fee) : "Envío por confirmar";
  $("#checkout-total").textContent = zone ? formatMoney(total) : "Total pendiente";
  $("#coverage-note").textContent = zone
    ? `${minimumPending ? "Mínimo de compra por confirmar" : `Mínimo ${formatMoney(zone.minimum)}`} · Envío ${formatMoney(zone.fee)}`
    : coverage === "unsure" ? "Envío por confirmar · Total pendiente. Consulta cobertura por WhatsApp." : "";
  $("#delivery-minimum").textContent = minimumMessage;
  $("#delivery-order-guide").hidden = !selected;
  $("#delivery-progress").textContent = subtotal > 0 ? minimumMessage : "";
  $("#delivery-progress").hidden = subtotal === 0 || !minimumMessage;
  $("#send-whatsapp").disabled = !canContinue;
  $("#continue-order").disabled = !canContinue;
  $("#checkout").hidden = !selected || state.view !== "checkout";
  $("#send-whatsapp").textContent = zone ? `Enviar por WhatsApp · ${formatMoney(total)}` : "Consultar por WhatsApp";
};

const buildDeliveryMessage = () => {
  const { zone, coverage, minimumPending, total } = deliveryDetails(cartTotal(), deliveryValue("delivery-coverage"));
  const lines = ["Nueva solicitud de pedido a domicilio", "",
    `Colonia: ${zone ? coverage : "cobertura por confirmar"}`,
    `Nombre: ${deliveryValue("customer-name")}`,
    ...(deliveryValue("delivery-phone") ? [`Teléfono: ${deliveryValue("delivery-phone")}`] : [])];
  if (deliveryValue("delivery-address")) lines.push(`Dirección: ${deliveryValue("delivery-address")}`);
  if (deliveryLocation) lines.push(`Ubicación: ${deliveryLocation}`);
  if (deliveryValue("delivery-reference")) lines.push(`Referencias: ${deliveryValue("delivery-reference")}`);
  lines.push("", "Productos:");
  state.cart.forEach((line) => {
    lines.push(`${line.quantity}x ${line.name} · ${formatMoney(line.unitPrice)} c/u · Subtotal: ${formatMoney(line.quantity * line.unitPrice)}`);
    [...promoDayNote(line.productId), ...(line.customizations || [])].forEach((detail) => lines.push(`• ${detail}`));
    if (line.note) lines.push(`Nota: ${line.note}`);
  });
  lines.push("", `Subtotal de productos: ${formatMoney(cartTotal())}`,
    zone ? `Envío: ${formatMoney(zone.fee)}` : "Envío: por confirmar",
    zone ? `Total: ${formatMoney(total)}` : "Total: pendiente");
  lines.push(`Pago indicado por cliente: ${paymentLabel()}`);
  if (minimumPending) lines.push("Mínimo de compra por confirmar con Karlitos.");
  lines.push("Pedido y entrega pendientes de confirmación por Karlitos.", ...customerLanguageLines());
  return lines.join("\n");
};

const syncDeliveryAddress = () => {
  const located = Boolean(deliveryLocation);
  $("#written-address-field").hidden = located;
  $("#delivery-address").required = !located;
  $("#delivery-address").disabled = located;
  $("#delivery-address").setCustomValidity("");
  $("#delivery-reference").required = false;
  $("#delivery-reference").setCustomValidity("");
  $("#delivery-reference-label").textContent = "Referencias (opcional)";
};

const clearDeliveryLocation = () => {
  locationRequest += 1;
  deliveryLocation = "";
  syncDeliveryAddress();
  $("#location-status").textContent = "";
  $("#clear-location").hidden = true;
  $("#use-location").disabled = false;
};

const initDelivery = () => {
  if (!isDelivery) return;
  renderPaymentRules();
  $("#delivery-coverage").addEventListener("change", renderDelivery);
  $("#consult-coverage").addEventListener("click", () => {
    state.view = "checkout";
    render();
    $("#checkout").scrollIntoView({ behavior: "instant", block: "start" });
  });
  $("#clear-location").addEventListener("click", clearDeliveryLocation);
  $("#write-address").addEventListener("click", clearDeliveryLocation);
  $("#use-location").addEventListener("click", () => {
    clearDeliveryLocation();
    const request = locationRequest;
    const failed = () => {
      if (request !== locationRequest) return;
      $("#use-location").disabled = false;
      $("#location-status").textContent = "No pudimos obtener tu ubicación. Puedes escribir tu dirección.";
    };
    if (!navigator.geolocation || !window.isSecureContext) { failed(); return; }
    $("#use-location").disabled = true;
    $("#location-status").textContent = "Esperando permiso y ubicación…";
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (request !== locationRequest) return;
      if (!Number.isFinite(coords.latitude) || !Number.isFinite(coords.longitude)) { failed(); return; }
      deliveryLocation = `https://www.google.com/maps/search/?api=1&query=${coords.latitude},${coords.longitude}`;
      syncDeliveryAddress();
      $("#location-status").textContent = "Ubicación actual agregada a la solicitud. Comprueba que corresponde al lugar de entrega.";
      $("#clear-location").hidden = false;
      $("#use-location").disabled = false;
    }, failed, { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
  });
  $("#delivery-form").addEventListener("submit", (event) => {
    event.preventDefault();
    renderDelivery();
    if ($("#send-whatsapp").disabled) return;
    const name = $("#customer-name");
    const address = $("#delivery-address");
    const phone = $("#delivery-phone");
    name.setCustomValidity(name.value.trim() ? "" : tr("Escribe tu nombre."));
    address.setCustomValidity(deliveryLocation || address.value.trim() ? "" : tr("Escribe tu dirección de entrega."));
    const digits = phone.value.replace(/\D/g, "");
    phone.setCustomValidity(!phone.value.trim() || digits.length >= 10 && digits.length <= 15 ? "" : tr("Escribe de 10 a 15 dígitos, incluyendo lada."));
    if (!event.currentTarget.reportValidity()) return;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildDeliveryMessage())}`, "_blank", "noopener,noreferrer");
  });
  $("#delivery-form").addEventListener("input", (event) => event.target.setCustomValidity?.(""));
};

restoreDeliveryCart();
const renderOpenStatus = () => {
  const { day, hour } = localClock();
  $("#open-status").textContent = day === 1 ? "Hoy lunes descansamos. Abrimos el martes a las 5:00 PM."
    : hour < 17 ? "Abrimos hoy a las 5:00 PM. Puedes mandar tu pedido desde ahora."
    : "Martes a domingo, desde las 5:00 PM.";
};

renderOpenStatus();
renderMenu();
initEvents();
initDelivery();
initCategoryTracking();

const saved = readSavedState();
if (saved && saved.cart?.length) {
  $("#resume-clear").hidden = false;
  restoreSavedState(saved);
} else {
  render();
  saveState();
}
