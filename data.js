// Ubah daftar produk ini untuk memperbarui katalog dan pilihan terlaris.
const cakes = [
  {
    id: 1,
    name: "Nastar Klasik",
    category: "Kue Kering",
    weight: "500 gr · Toples",
    price: 50000,
    tag: "Terlaris",
    bestSeller: true,
    image: "Foto/Nastar.jpeg",
    imageAlt: "Kue kering keemasan untuk sajian Lebaran"
  },
  {
    id: 2,
    name: "Kastengel Keju",
    category: "Kue Kering",
    weight: "450 gr · Toples",
    price: 50000,
    tag: "Favorit",
    bestSeller: true,
    image: "Foto/Castangel.jpeg",
    imageAlt: "Kue panggang rumahan siap disajikan"
  },
  {
    id: 3,
    name: "Fudgy Nutella Brownies",
    category: "Kue Basah",
    weight: "500 gr · Toples",
    price: 50000,
    tag: "Favorit",
    bestSeller: true,
    image: "Foto/Fudgy Nutella Brownies.jpeg",
    imageAlt: "Kue manis untuk suguhan hari raya"
  },
  {
    id: 4,
    name: "Cookies",
    category: "Kue Kering",
    weight: "350 gr · Toples",
    price: 50000,
    tag: "",
    bestSeller: false,
    image: "Foto/Cookies.jpeg",
    imageAlt: "Cookies teman berkumpul"
  },
  {
    id: 5,
    name: "Semprit",
    category: "Cake & Brownies",
    weight: "600 gr · Box",
    price: 35000,
    tag: "Baru",
    bestSeller: true,
    image: "Foto/Semprit.jpeg",
    imageAlt: "Semprit Susu"
  },
  {
    id: 6,
    name: "Kue Rambutan",
    category: "Cake & Brownies",
    weight: "500 gr · Box",
    price: 35000,
    tag: "Premium",
    bestSeller: false,
    image: "Foto/Kue Rambutan.jpeg",
    imageAlt: "Kue manis berbentuk rambutan untuk suguhan Lebaran"
  },
  {
    id: 7,
    name: "Thumbprint",
    category: "Kue Kering",
    weight: "450 gr · Toples",
    price: 35000,
    tag: "",
    bestSeller: false,
    image: "Foto/Thumbprint.jpeg",
    imageAlt: "Kue kering buatan rumahan"
  },
  {
    id: 8,
    name: "Sagu Keju",
    category: "Kue Kering",
    weight: "400 gr · Toples",
    price: 35000,
    tag: "",
    bestSeller: false,
    image: "Foto/Sagu Keju.jpeg",
    imageAlt: "Kue kering rumahan untuk Lebaran"
  }
];

const cakeCategories = ["Semua", ...new Set(cakes.map((cake) => cake.category))];

const storeInfo = {
  whatsapp: "6281234567890", 
  hours: "08.00–20.00 WIB",
  days: "Senin – Sabtu",
  address: "Jl. Melati No. 12, Bandung", 
  locationNote: "Minggu & hari besar: by appointment / pre-order.",
  mapQuery: "Jl. Melati No. 12, Bandung" 
};
