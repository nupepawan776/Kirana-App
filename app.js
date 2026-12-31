// Pawan Digital - simple client-side grocery storefront
// IMPORTANT: Replace this demo number with your WhatsApp number, including country code, without +.
const STORE_WHATSAPP = "91XXXXXXXXXX";

const products = [
  {id:1,name:"Onion 1 kg",mr:"कांदा १ किलो",price:40,unit:"1 kg",category:"Vegetables",emoji:"🧅",tag:"Best deal"},
  {id:2,name:"Potato 1 kg",mr:"बटाटा १ किलो",price:30,unit:"1 kg",category:"Vegetables",emoji:"🥔",tag:"Fresh"},
  {id:3,name:"Tomato 1 kg",mr:"टोमॅटो १ किलो",price:35,unit:"1 kg",category:"Vegetables",emoji:"🍅"},
  {id:4,name:"Green chilli 250 g",mr:"हिरवी मिरची २५० ग्रॅम",price:20,unit:"250 g",category:"Vegetables",emoji:"🌶️"},
  {id:5,name:"Rice 1 kg",mr:"तांदूळ १ किलो",price:65,unit:"1 kg",category:"Grains",emoji:"🍚"},
  {id:6,name:"Wheat flour 1 kg",mr:"गव्हाचे पीठ १ किलो",price:45,unit:"1 kg",category:"Grains",emoji:"🌾"},
  {id:7,name:"Milk 500 ml",mr:"दूध ५०० मिली",price:30,unit:"500 ml",category:"Daily",emoji:"🥛"},
  {id:8,name:"Tea powder 250 g",mr:"चहा पावडर २५० ग्रॅम",price:110,unit:"250 g",category:"Snacks",emoji:"☕"},
  {id:9,name:"Turmeric 100 g",mr:"हळद १०० ग्रॅम",price:35,unit:"100 g",category:"Spices",emoji:"🟡"},
  {id:10,name:"Red chilli powder 100 g",mr:"लाल तिखट १०० ग्रॅम",price:45,unit:"100 g",category:"Spices",emoji:"🫙"}
];
const cart = {};
let activeCategory = "All";
let language = "en";
const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");
const productName = p => language === "mr" ? p.mr : p.name;

function renderProducts(){
  const q = $("searchInput").value.trim().toLowerCase();
  const shown = products.filter(p => (activeCategory === "All" || p.category === activeCategory) && (!q || p.name.toLowerCase().includes(q) || p.mr.includes(q)));
  $("productGrid").innerHTML = shown.map(p => {
    const qty = cart[p.id] || 0;
    return `<article class="product-card"><div class="product-visual"><span class="product-emoji">${p.emoji}</span>${p.tag ? `<span class="tag">✦ ${p.tag}</span>` : ""}</div><h3>${productName(p)}</h3><div class="price">${money(p.price)} <small>/ ${p.unit}</small></div>${qty ? `<div class="qty"><button type="button" aria-label="Decrease ${p.name}" onclick="changeQty(${p.id},-1)">−</button><strong>${qty}</strong><button type="button" aria-label="Increase ${p.name}" onclick="changeQty(${p.id},1)">+</button></div>` : `<button class="add-btn" type="button" onclick="changeQty(${p.id},1)">＋ ${language === "mr" ? "जोडा" : "Add"}</button>`}</article>`;
  }).join("");
  $("emptyState").hidden = shown.length > 0;
  $("resultCount").textContent = `${shown.length} ${language === "mr" ? "वस्तू" : "items"}`;
}
function totals(){
  const entries = Object.entries(cart).filter(([,q])=>q>0);
  const count = entries.reduce((s,[,q])=>s+q,0);
  const total = entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);
  $("cartDock").hidden = count === 0;
  $("cartItems").textContent = `${count} ${language === "mr" ? "वस्तू" : (count===1?"item":"items")}`;
  $("cartTotal").textContent = money(total);
  $("dialogTotal").textContent = money(total);
}
function changeQty(id,delta){cart[id]=Math.max(0,(cart[id]||0)+delta);if(!cart[id])delete cart[id];renderProducts();totals();}
function openOrder(){
  const lines = Object.entries(cart).filter(([,q])=>q>0);
  if(!lines.length){alert(language==="mr"?"आधी वस्तू निवडा.":"Please add an item first.");return;}
  $("cartLines").innerHTML=lines.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-line"><div><strong>${productName(p)}</strong><small>${q} × ${money(p.price)}</small></div><span class="line-price">${money(q*p.price)}</span></div>`}).join("");
  $("orderDialog").showModal();
}
function whatsapp(text){
  if(STORE_WHATSAPP.includes("X")){alert(language==="mr"?"WhatsApp नंबर सेट करणे बाकी आहे. app.js मध्ये STORE_WHATSAPP बदला.":"Store WhatsApp number is not set yet. Replace STORE_WHATSAPP in app.js with your number.");return;}
  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(text)}`,"_blank","noopener");
}
$("categories").addEventListener("click",e=>{const b=e.target.closest(".category");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("searchInput").addEventListener("input",renderProducts);
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";renderProducts();});
$("browseBtn").addEventListener("click",()=>$("categories").scrollIntoView({behavior:"smooth"}));
$("customBtn").addEventListener("click",()=>$("customDialog").showModal());
$("viewCart").addEventListener("click",openOrder);
$("sendOrder").addEventListener("click",()=>{
  const name=$("customerName").value.trim(),address=$("customerAddress").value.trim();
  if(!name||!address){alert(language==="mr"?"कृपया नाव आणि पत्ता भरा.":"Please enter your name and delivery address.");return;}
  const lines=Object.entries(cart).filter(([,q])=>q>0).map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `• ${p.name} × ${q} = ${money(p.price*q)}`});
  const total=Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);
  whatsapp(`Hello Pawan Digital! I'd like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}\nName: ${name}\nAddress: ${address}`);
});
$("sendCustom").addEventListener("click",()=>{const item=$("customText").value.trim();if(!item){alert("Please write the item you need.");return;}whatsapp(`Hello Pawan Digital! I need this item:\n${item}`);});
$("langBtn").addEventListener("click",()=>{language=language==="en"?"mr":"en";document.documentElement.lang=language;document.querySelectorAll("[data-en]").forEach(el=>el.textContent=el.dataset[language]);$("langBtn").innerHTML=language==="en"?'मराठी <span>◎</span>':'English <span>◎</span>';$("searchInput").placeholder=language==="mr"?"वस्तू शोधा...":"Search groceries, vegetables...";renderProducts();totals();});
document.querySelectorAll(".nav-item[data-target]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");if(b.dataset.target==="categories")$("categories").scrollIntoView({behavior:"smooth"});else window.scrollTo({top:0,behavior:"smooth"});}));
$("chatNav").addEventListener("click",()=>whatsapp("Hello Pawan Digital! I have a question."));
$("ordersNav").addEventListener("click",openOrder);
$("accountNav").addEventListener("click",()=>alert(language==="mr"?"ऑर्डर देताना तुमचे नाव आणि पत्ता भरा.":"Enter your name and address at checkout."));
renderProducts();totals();
