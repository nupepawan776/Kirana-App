// ===== दुकानाची माहिती / Shop settings — EDIT THIS FILE =====
const SHOP = {
  name: { mr: "पवन डिजिटल", en: "Pawan Digital" },
  // WhatsApp number: country code + number, digits only. Example format: 91XXXXXXXXXX
  // Left empty, WhatsApp will ask which contact to send to.
  whatsapp: "917218685604",
  deliveryCharge: 20,      // ₹
  freeDeliveryAbove: 500   // ₹ (0 = never free)
};

const CATEGORIES = [
  { id: "grains",    icon: "🌾", mr: "धान्य व पीठ",     en: "Grains & Flour" },
  { id: "pulses",    icon: "🫘", mr: "डाळी व कडधान्ये", en: "Pulses" },
  { id: "spices",    icon: "🌶️", mr: "मसाले",           en: "Spices" },
  { id: "oils",      icon: "🛢️", mr: "तेल व तूप",       en: "Oil & Ghee" },
  { id: "dairy",     icon: "🥛", mr: "दुग्धजन्य",        en: "Dairy" },
  { id: "snacks",    icon: "🍪", mr: "चहा व खाऊ",       en: "Tea & Snacks" },
  { id: "household", icon: "🧼", mr: "घरगुती वस्तू",     en: "Household" }
];

// Sample prices. To add a product, copy a line and give it a new, unique id.
// unit: kg, g, L, ml, pc
const PRODUCTS = [
  { id: 1,  cat: "grains",    mr: "गव्हाचे पीठ",     en: "Wheat Flour",      qty: 5,   unit: "kg", price: 240 },
  { id: 2,  cat: "grains",    mr: "तांदूळ",          en: "Rice",             qty: 1,   unit: "kg", price: 65 },
  { id: 3,  cat: "grains",    mr: "ज्वारी",          en: "Jowar",            qty: 1,   unit: "kg", price: 55 },
  { id: 4,  cat: "grains",    mr: "पोहे",            en: "Poha",             qty: 500, unit: "g",  price: 35 },
  { id: 5,  cat: "pulses",    mr: "तूर डाळ",         en: "Toor Dal",         qty: 1,   unit: "kg", price: 150 },
  { id: 6,  cat: "pulses",    mr: "मूग डाळ",         en: "Moong Dal",        qty: 1,   unit: "kg", price: 130 },
  { id: 7,  cat: "pulses",    mr: "हरभरा डाळ",       en: "Chana Dal",        qty: 1,   unit: "kg", price: 95 },
  { id: 8,  cat: "spices",    mr: "लाल तिखट",        en: "Red Chilli Powder", qty: 200, unit: "g", price: 80 },
  { id: 9,  cat: "spices",    mr: "हळद पावडर",       en: "Turmeric Powder",  qty: 200, unit: "g",  price: 50 },
  { id: 10, cat: "spices",    mr: "गोडा मसाला",      en: "Goda Masala",      qty: 100, unit: "g",  price: 60 },
  { id: 11, cat: "spices",    mr: "मीठ",             en: "Salt",             qty: 1,   unit: "kg", price: 28 },
  { id: 12, cat: "oils",      mr: "शेंगदाणा तेल",    en: "Groundnut Oil",    qty: 1,   unit: "L",  price: 190 },
  { id: 13, cat: "oils",      mr: "सूर्यफूल तेल",    en: "Sunflower Oil",    qty: 1,   unit: "L",  price: 150 },
  { id: 14, cat: "oils",      mr: "साजूक तूप",       en: "Pure Ghee",        qty: 500, unit: "ml", price: 340 },
  { id: 15, cat: "dairy",     mr: "दूध",             en: "Milk",             qty: 500, unit: "ml", price: 30 },
  { id: 16, cat: "dairy",     mr: "दही",             en: "Curd",             qty: 400, unit: "g",  price: 40 },
  { id: 17, cat: "dairy",     mr: "पनीर",            en: "Paneer",           qty: 200, unit: "g",  price: 90 },
  { id: 18, cat: "snacks",    mr: "चहा पावडर",       en: "Tea Powder",       qty: 250, unit: "g",  price: 140 },
  { id: 19, cat: "snacks",    mr: "साखर",            en: "Sugar",            qty: 1,   unit: "kg", price: 46 },
  { id: 20, cat: "snacks",    mr: "बिस्किटे",         en: "Biscuits",         qty: 1,   unit: "pc", price: 10 },
  { id: 21, cat: "household", mr: "अंगाचा साबण",     en: "Bath Soap",        qty: 1,   unit: "pc", price: 35 },
  { id: 22, cat: "household", mr: "कपडे धुण्याची पावडर", en: "Detergent Powder", qty: 1, unit: "kg", price: 110 }
];
