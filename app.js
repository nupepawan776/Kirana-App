const T = {
  mr: { tagline:"घरपोच किराणा · WhatsApp वर ऑर्डर", search:"वस्तू शोधा…", all:"सर्व", add:"कार्टमध्ये टाका",
        cart:"तुमची कार्ट", view:"कार्ट पहा", items:"वस्तू", subtotal:"वस्तूंची रक्कम", delivery:"डिलिव्हरी", free:"मोफत",
        total:"एकूण", name:"नाव", phone:"मोबाईल नंबर (१० अंकी)", address:"पत्ता", payment:"पेमेंट पद्धत",
        cod:"रोख (डिलिव्हरीवेळी)", upi:"UPI (डिलिव्हरीवेळी)", send:"WhatsApp वर ऑर्डर पाठवा", order:"नवीन ऑर्डर",
        none:"वस्तू सापडली नाही", kg:"किलो", g:"ग्रॅम", L:"लिटर", ml:"मिली", pc:"नग" },
  en: { tagline:"Groceries delivered home · Order on WhatsApp", search:"Search items…", all:"All", add:"Add to cart",
        cart:"Your cart", view:"View cart", items:"items", subtotal:"Subtotal", delivery:"Delivery", free:"Free",
        total:"Total", name:"Name", phone:"Mobile number (10 digits)", address:"Address", payment:"Payment method",
        cod:"Cash on delivery", upi:"UPI on delivery", send:"Send order on WhatsApp", order:"New order",
        none:"No items found", kg:"kg", g:"g", L:"L", ml:"ml", pc:"pc" }
};

// Storage can be blocked (private mode), so never depend on it.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let lang = load("lang", "mr") === "en" ? "en" : "mr";
let cart = load("cart", {});
let category = "all";

const $ = s => document.querySelector(s);
const t = k => T[lang][k];
const money = n => "₹" + n.toLocaleString("en-IN");
const size = p => `${p.qty} ${t(p.unit)}`;

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}

function lines() {
  return PRODUCTS.filter(p => cart[p.id] > 0).map(p => ({ ...p, count: cart[p.id], sum: p.price * cart[p.id] }));
}

function totals() {
  const sub = lines().reduce((s, l) => s + l.sum, 0);
  const free = SHOP.freeDeliveryAbove > 0 && sub >= SHOP.freeDeliveryAbove;
  const delivery = sub === 0 || free ? 0 : SHOP.deliveryCharge;
  return { sub, delivery, total: sub + delivery };
}

function change(id, by) {
  cart[id] = Math.max(0, Math.min(99, (cart[id] || 0) + by));
  if (!cart[id]) delete cart[id];
  save("cart", cart);
  render();
}

function stepper(p) {
  return el("div", { className: "stepper" },
    el("button", { type: "button", textContent: "−", ariaLabel: "Less " + p.en, onclick: () => change(p.id, -1) }),
    el("b", { textContent: cart[p.id] }),
    el("button", { type: "button", textContent: "+", ariaLabel: "More " + p.en, onclick: () => change(p.id, 1) }));
}

function renderProducts() {
  const q = $("#search").value.trim().toLowerCase();
  const list = PRODUCTS.filter(p =>
    (category === "all" || p.cat === category) && (p.mr.includes(q) || p.en.toLowerCase().includes(q)));
  $("#products").replaceChildren(...(list.length ? list.map(p =>
    el("article", { className: "card" },
      el("div", { className: "icon", textContent: CATEGORIES.find(c => c.id === p.cat)?.icon || "🛒" }),
      el("h3", { textContent: p[lang] }),
      el("small", { textContent: size(p) }),
      el("div", { className: "price", textContent: money(p.price) }),
      cart[p.id] ? stepper(p) : el("button", { type: "button", className: "add", textContent: t("add"), onclick: () => change(p.id, 1) })
    )) : [el("p", { textContent: t("none") })]));
}

function render() {
  document.documentElement.lang = lang;
  document.title = SHOP.name[lang];
  $("#shopName").textContent = SHOP.name[lang];
  $("#langBtn").textContent = lang === "mr" ? "English" : "मराठी";
  $("#search").placeholder = t("search");
  document.querySelectorAll("[data-t]").forEach(n => n.textContent = t(n.dataset.t));

  $("#cats").replaceChildren(...[{ id: "all", icon: "🛒", mr: T.mr.all, en: T.en.all }, ...CATEGORIES].map(c =>
    el("button", { type: "button", textContent: `${c.icon} ${c[lang]}`, className: c.id === category ? "on" : "",
      onclick: () => { category = c.id; render(); } })));
  renderProducts();

  const items = lines(), sum = totals();
  const count = items.reduce((s, l) => s + l.count, 0);
  $("#cartBar").hidden = !count;
  $("#cartBar").textContent = `🛒 ${t("view")} · ${count} ${t("items")} · ${money(sum.total)}`;

  $("#cartItems").replaceChildren(...items.map(l =>
    el("div", { className: "row" },
      el("div", {}, el("b", { textContent: l[lang] }), el("br"), el("small", { textContent: `${size(l)} · ${money(l.sum)}` })),
      stepper(l))));
  const row = (label, value, cls = "") => el("div", { className: cls }, el("span", { textContent: label }), el("span", { textContent: value }));
  $("#totals").replaceChildren(
    row(t("subtotal"), money(sum.sub)),
    row(t("delivery"), sum.delivery ? money(sum.delivery) : t("free")),
    row(t("total"), money(sum.total), "total"));
  if (!count && $("#cartDialog").open) $("#cartDialog").close();
}

function orderMessage(f) {
  const sum = totals();
  return [
    `*${t("order")} – ${SHOP.name[lang]}*`, "",
    ...lines().map((l, i) => `${i + 1}. ${l[lang]} (${size(l)}) × ${l.count} = ${money(l.sum)}`), "",
    `${t("subtotal")}: ${money(sum.sub)}`,
    `${t("delivery")}: ${sum.delivery ? money(sum.delivery) : t("free")}`,
    `*${t("total")}: ${money(sum.total)}*`, "",
    `${t("name")}: ${f.get("name").trim()}`,
    `${lang === "mr" ? "मोबाईल" : "Mobile"}: ${f.get("phone")}`,
    `${t("address")}: ${f.get("address").trim()}`,
    `${t("payment")}: ${t(f.get("payment"))}`
  ].join("\n");
}

$("#langBtn").onclick = () => { lang = lang === "mr" ? "en" : "mr"; save("lang", lang); render(); };
$("#search").oninput = renderProducts;
$("#cartBar").onclick = () => $("#cartDialog").showModal();
$("#closeBtn").onclick = () => $("#cartDialog").close();
$("#orderForm").onsubmit = e => {
  e.preventDefault();
  if (!lines().length) return;
  const number = SHOP.whatsapp.replace(/\D/g, "");
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(orderMessage(new FormData(e.target)))}`, "_blank", "noopener");
};
render();
