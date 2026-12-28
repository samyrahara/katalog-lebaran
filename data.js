<<<<<<< HEAD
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
=======
// Ubah daftar produk ini untuk memperbarui katalog dan pilihan terlaris.
const cakes = [
  {
    id: 1,
    name: "Nastar Klasik",
    category: "Kue Kering",
    weight: "500 gr · Toples",
    price: 85000,
    tag: "Terlaris",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue kering keemasan untuk sajian Lebaran"
  },
  {
    id: 2,
    name: "Kastengel Keju Edam",
    category: "Kue Kering",
    weight: "450 gr · Toples",
    price: 95000,
    tag: "Favorit",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue panggang rumahan siap disajikan"
  },
  {
    id: 3,
    name: "Putri Salju Almond",
    category: "Kue Kering",
    weight: "500 gr · Toples",
    price: 80000,
    tag: "Favorit",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue manis untuk suguhan hari raya"
  },
  {
    id: 4,
    name: "Lidah Kucing Keju",
    category: "Kue Kering",
    weight: "350 gr · Toples",
    price: 70000,
    tag: "",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue kering renyah teman berkumpul"
  },
  {
    id: 5,
    name: "Brownies Panggang",
    category: "Cake & Brownies",
    weight: "600 gr · Box",
    price: 110000,
    tag: "Baru",
    bestSeller: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Brownies cokelat panggang"
  },
  {
    id: 6,
    name: "Lapis Legit Premium",
    category: "Cake & Brownies",
    weight: "500 gr · Box",
    price: 175000,
    tag: "Premium",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue lapis untuk hidangan istimewa"
  },
  {
    id: 7,
    name: "Nastar Cokelat",
    category: "Kue Kering",
    weight: "450 gr · Toples",
    price: 90000,
    tag: "",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue kering cokelat buatan rumahan"
  },
  {
    id: 8,
    name: "Sagu Keju",
    category: "Kue Kering",
    weight: "400 gr · Toples",
    price: 75000,
    tag: "",
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Kue kering rumahan untuk Lebaran"
  }
];

const cakeCategories = ["Semua", ...new Set(cakes.map((cake) => cake.category))];

// Ganti nomor, jam, serta alamat sesuai detail toko yang sebenarnya.
const storeInfo = {
  whatsapp: "6281234567890",
  hours: "09.00–20.00 WIB",
  days: "Setiap hari",
  address: "Alamat toko belum diatur",
  locationNote: "Silakan hubungi kami untuk informasi lokasi.",
  mapQuery: ""
};
>>>>>>> 0b9a97899af9a4cac988fd2b74b2dae100b62646
