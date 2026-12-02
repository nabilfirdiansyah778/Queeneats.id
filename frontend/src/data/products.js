// src/data/products.js
export const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbw5-KYXfQhSPCbQQjpOyh9iCHKAArvaNFw3DWNFSpENne3_79NTL_eQW29fOoxP7YT43A/exec";

export const BUSINESS_INFO = {
  name: "Queeneats.id",
  tagline: "Kurasi Kebaya & Attire Elegan untuk Setiap Momen Spesial.",
  address: "Jl. Ciluncat 128",
  phoneDisplay: "0895-4026-26611",
  waNumber: "62895402626611",
  instagram: "queeneats.id",
  adminPin: "adminQE"
};

export const kamisolColors = [
  "Tosca",
  "Navy",
  "Black",
  "Maroon",
  "Dusty Pink",
  "Champagne",
  "Lilac",
  "Sage Green",
  "Silver",
  "Baby Blue",
  "Peach",
  "Emerald"
];

export const kamisolSizes = ["S", "M", "L", "XL"];

export function getKamisolCode(color, size) {
  if (!color || !size) return "";
  return `KM-${color.toUpperCase().replace(/\s+/g, "_")}-${size.toUpperCase()}`;
}

export function formatKamisolLabel(code) {
  if (!code || !code.startsWith("KM-")) return code;
  const parts = code.replace(/^KM-/, "").split("-");
  if (parts.length < 2) return code;
  const size = parts.pop();
  const color = parts
    .join(" ")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return `${color} (Size ${size})`;
}

const formatTitle = (str) =>
  str
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());

const extractStock = (folderName) => {
  const match = folderName.match(/(?:ada|tersedia)\s*(\d+)/i);
  return match ? parseInt(match[1], 10) : 1;
};

const kebayaFolders = [
  // === NEW ARRIVAL ===
  ...["Denim", "Ivory", "Ivory combi Mahogany ", "Nude", "Pinkish", "Saphira Nude"].map((f, i) => ({
    code: `NW-${String(i + 1).padStart(3, "0")}`,
    folder: `/New/${f}`,
    name: formatTitle(f),
    category: "New",
    price: "New Collection",
    priceNum: 0,
    stock: extractStock(f)
  })),

  // === STANDART (Under 100K) ===
  ...["encim broken white", "encim flower black", "icegrey", "encim pink", "encim peach", "encim putih", "encim hitam"].map((f, i) => ({
    code: `ST79-${String(i + 1).padStart(2, "0")}`,
    folder: `/standart/79K fullset/${f}`,
    name: formatTitle(f),
    category: "Standart",
    subCategory: "79K Fullset",
    price: "Rp 79.000",
    priceNum: 79000,
    stock: extractStock(f)
  })),
  ...["broken white"].map((f, i) => ({
    code: `ST85-${String(i + 1).padStart(2, "0")}`,
    folder: `/standart/85K fullset/${f}`,
    name: formatTitle(f),
    category: "Standart",
    subCategory: "85K Fullset",
    price: "Rp 85.000",
    priceNum: 85000,
    stock: extractStock(f)
  })),
  ...[
    "ash grey",
    "black encim",
    "blush mauve (ada 4)",
    "burgundy old",
    "coffe bali",
    "emerald blue bali",
    "mauve new",
    "navy dark blue old",
    "peach brown",
    "peach nude",
    "rosegold ( ada 2)"
  ].map((f, i) => ({
    code: `ST95-${String(i + 1).padStart(2, "0")}`,
    folder: `/standart/95K fullset/${f}`,
    name: formatTitle(f),
    category: "Standart",
    subCategory: "95K Fullset",
    price: "Rp 95.000",
    priceNum: 95000,
    stock: extractStock(f)
  })),

  // === ULTIMATE (Under 120K) ===
  ...[
    "ash brown",
    "Janggan Emerald",
    "janggan soft peach",
    "pink blush"
  ].map((f, i) => ({
    code: `UL105-${String(i + 1).padStart(2, "0")}`,
    folder: `/ultimate/105K fullset/${f}`,
    name: formatTitle(f),
    category: "Ultimate",
    subCategory: "105K Fullset",
    price: "Rp 105.000",
    priceNum: 105000,
    stock: extractStock(f)
  })),
  ...[
    "blossom rosegold (tersedia 5pcs)",
    "bluetage",
    "burgundy (tersedia 2pcs)",
    "burgundy valen (tersedia 2 pcs)",
    "emerald new (tersedia 2pcs)",
    "janggan mahogany",
    "mahogany choco",
    "mahogany non hijab",
    "maroon kydul",
    "navy kydul (tersedia 2 pcs)",
    "pink",
    "soft blue kydul",
    "soft pink kydul"
  ].map((f, i) => ({
    code: `UL110-${String(i + 1).padStart(2, "0")}`,
    folder: `/ultimate/110K fullset/${f}`,
    name: formatTitle(f),
    category: "Ultimate",
    subCategory: "110K Fullset",
    price: "Rp 110.000",
    priceNum: 110000,
    stock: extractStock(f)
  })),
  ...[
    "brown mauve",
    "brown mauve new",
    "coffe premium",
    "emerald green",
    "ice blue",
    "maroon",
    "nude",
    "peach terracotta",
    "mulberry"
  ].map((f, i) => ({
    code: `UL115-${String(i + 1).padStart(2, "0")}`,
    folder: `/ultimate/115K fullset/${f}`,
    name: formatTitle(f),
    category: "Ultimate",
    subCategory: "115K Fullset",
    price: "Rp 115.000",
    priceNum: 115000,
    stock: extractStock(f)
  })),

  // === PREMIUM ===
  ...["blossom emerald", "blossom red", "navy blush", "pink with payet fushia"].map((f, i) => ({
    code: `PR160-${String(i + 1).padStart(2, "0")}`,
    folder: `/premium/160k fullset/${f}`,
    name: formatTitle(f),
    category: "Premium",
    subCategory: "160K Fullset",
    price: "Rp 160.000",
    priceNum: 160000,
    stock: extractStock(f)
  })),
  ...["amara fleur ribbon", "ash blue flower", "nude blosoom"].map((f, i) => ({
    code: `PR170-${String(i + 1).padStart(2, "0")}`,
    folder: `/premium/170k fullset/${f}`,
    name: formatTitle(f),
    category: "Premium",
    subCategory: "170K Fullset",
    price: "Rp 170.000",
    priceNum: 170000,
    stock: extractStock(f)
  })),
  ...[
    "butter yellow pearl",
    "cream premium with payet pink",
    "milo peanut",
    "peach blush salmon",
    "pink arrival",
    "pink ivory",
    "pink powder",
    "meadow nude"
  ].map((f, i) => ({
    code: `PR180-${String(i + 1).padStart(2, "0")}`,
    folder: `/premium/180k fullset/${f}`,
    name: formatTitle(f),
    category: "Premium",
    subCategory: "180K Fullset",
    price: "Rp 180.000",
    priceNum: 180000,
    stock: extractStock(f)
  })),
  ...[
    "belle blush",
    "blueberry cheese",
    "butter ivory",
    "champagne silvere",
    "cream ivory",
    "dark navy premi",
    "denim blush",
    "elera pink combination emerald",
    "ice blue rani",
    "luxe rose seraphine",
    "mahogany premi",
    "maroon merah premi",
    "matcha duyung",
    "pink alesha",
    "pink delmora",
    "pink luenna",
    "pink mariam",
    "pink powder combination matcha",
    "pink rosella",
    "saphira nude",
    "soft purple",
    "peony",
    "cold charcoal",
    "aruna midnight",
    "cerise fushia",
    "aruna burgundy",
    "alura burgundy premi",
    "Blush Powder"
  ].map((f, i) => ({
    code: `PR190-${String(i + 1).padStart(2, "0")}`,
    folder: `/premium/190k fullset/${f}`,
    name: formatTitle(f),
    category: "Premium",
    subCategory: "190K Fullset",
    price: "Rp 190.000",
    priceNum: 190000,
    stock: extractStock(f)
  })),
  ...[
    "pink bloom",
    "aruna emerald",
    "long ivory",
    "Pink Amora",
    "Dark Maroon",
    "peach luxe",
    "alea navy"
  ].map((f, i) => {
    const lower = f.toLowerCase();
    let price = "Rp 200.000";
    let priceNum = 200000;
    let subCategory = "200K Fullset";

    if (lower === "dark maroon" || lower === "peach luxe") {
      price = "Rp 250.000";
      priceNum = 250000;
      subCategory = "250K Fullset";
    } else if (lower === "alea navy") {
      price = "Rp 230.000";
      priceNum = 230000;
      subCategory = "230K Fullset";
    }

    return {
      code: `PR200-${String(i + 1).padStart(2, "0")}`,
      folder: `/premium/200k fullset/${f}`,
      name: formatTitle(f),
      category: "Premium",
      subCategory,
      price,
      priceNum,
      stock: extractStock(f)
    };
  })
];

// === ADD-ON SKIRT (All 30K) ===
const skirtFiles = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

// === ADD-ON HEELS (All 35K, tanpa nama, hanya kode) ===
const heelsFiles = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"];

export const productData = {};

kebayaFolders.forEach((item) => {
  productData[item.code] = {
    code: item.code,
    name: item.name,
    category: item.category,
    subCategory: item.subCategory || item.category,
    itemType: "kebaya",
    price: item.price,
    priceNum: item.priceNum,
    stock: item.stock,
    image: encodeURI(`${item.folder}/1.webp`),
    pricelistImage: encodeURI(`${item.folder}/pricelist.webp`)
  };
});

skirtFiles.forEach((num) => {
  const code = `SK-${String(num).padStart(3, "0")}`;
  productData[code] = {
    code,
    name: `Skirt Koleksi #${num}`,
    category: "Skirt (Add-On)",
    subCategory: "All 30K",
    itemType: "skirt",
    price: "Rp 30.000",
    priceNum: 30000,
    stock: 1,
    image: encodeURI(`/skirt/${num}.webp`),
    pricelistImage: null
  };
});

heelsFiles.forEach((num) => {
  const code = `HL-${String(num).padStart(3, "0")}`;
  productData[code] = {
    code,
    name: "",
    category: "Heels (Add-On)",
    subCategory: "All 35K",
    itemType: "heels",
    price: "Rp 35.000",
    priceNum: 35000,
    stock: 1,
    image: encodeURI(`/heels/${num}.webp`),
    pricelistImage: null
  };
});

// === ADD-ON KAMISOL (1 Foto, 12 Warna, Size S-XL, Rp 15.000) ===
productData["KM-001"] = {
  code: "KM-001",
  name: "Kamisol (12 Warna • S–XL)",
  category: "Kamisol (Add-On)",
  subCategory: "All 15K",
  itemType: "kamisol",
  price: "Rp 15.000",
  priceNum: 15000,
  stock: 1,
  image: "/kamisol.webp",
  pricelistImage: null
};

export const kebayaCategories = ["New", "Standart", "Ultimate", "Premium"];
export const allCategories = [
  "New",
  "Standart",
  "Ultimate",
  "Premium",
  "Skirt (Add-On)",
  "Heels (Add-On)",
  "Kamisol (Add-On)"
];

// Helper cek ketersediaan 3 hari (mendukung multi-stok & kode varian kamisol)
export function isProductAvailableFor3Days(code, startDate, apiData) {
  if (!code || !startDate) return true;
  const product = productData[code];
  const stock = product?.stock || 1;
  const blockedList = apiData?.[code]?.blockedDates || [];

  const pad = (n) => String(n).padStart(2, "0");
  const toStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  for (let offset = 0; offset < 3; offset++) {
    const checkDate = new Date(startDate);
    checkDate.setDate(checkDate.getDate() + offset);
    const dateStr = toStr(checkDate);
    const countOnDate = blockedList.filter((d) => d === dateStr).length;
    if (countOnDate >= stock) return false;
  }
  return true;
}

// Helper daftar tanggal penuh untuk DatePicker
export function getFullyBookedDates(code, apiData) {
  if (!code) return [];
  const product = productData[code];
  const stock = product?.stock || 1;
  const blockedList = apiData?.[code]?.blockedDates || [];
  const counts = {};
  blockedList.forEach((d) => {
    counts[d] = (counts[d] || 0) + 1;
  });
  return Object.keys(counts).filter((d) => counts[d] >= stock);
}

// Helper sisa stok terendah dalam rentang 3 hari
export function getRemainingStockFor3Days(code, startDate, apiData) {
  if (!code || !startDate) return productData[code]?.stock || 1;
  const product = productData[code];
  const stock = product?.stock || 1;
  const blockedList = apiData?.[code]?.blockedDates || [];

  const pad = (n) => String(n).padStart(2, "0");
  const toStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  let minRemaining = stock;
  for (let offset = 0; offset < 3; offset++) {
    const checkDate = new Date(startDate);
    checkDate.setDate(checkDate.getDate() + offset);
    const dateStr = toStr(checkDate);
    const bookedCount = blockedList.filter((d) => d === dateStr).length;
    const remaining = Math.max(0, stock - bookedCount);
    if (remaining < minRemaining) minRemaining = remaining;
  }
  return minRemaining;
}