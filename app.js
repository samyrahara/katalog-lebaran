<<<<<<< HEAD
const productList = document.querySelector("#product-list");
const favoriteList = document.querySelector("#favorite-list");
const categoryList = document.querySelector("#category-list");
const productCount = document.querySelector("#product-count");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
let activeCategory = "Semua";

const formatPrice = (price) => new Intl.NumberFormat("id-ID").format(price);
const whatsappUrl = (message) => `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(message)}`;

// Gunakan satu template produk agar kartu favorit dan katalog selalu konsisten.
function productCard(cake, compact = false) {
  const message = `Halo Dapoer Endoel, saya mau pesan ${cake.name} (${cake.weight}).`;
  return `
    <article class="product-card${compact ? " product-card-compact" : ""}">
      <a class="product-image" href="#produk" aria-label="Lihat ${cake.name}">
        <img src="${cake.image}" alt="${cake.imageAlt}" loading="lazy">
        ${cake.tag ? `<span class="product-tag">${cake.tag}</span>` : ""}
      </a>
      <div class="product-details">
        <span class="product-category">${cake.category}</span>
        <h3>${cake.name}</h3>
        <span class="product-weight">${cake.weight}</span>
        <div class="product-buy">
          <strong>Rp${formatPrice(cake.price)}</strong>
          <a class="order-button" href="${whatsappUrl(message)}" target="_blank" rel="noopener noreferrer">
            Pesan WA <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  categoryList.innerHTML = cakeCategories.map((category) => `
    <button class="category-chip${category === activeCategory ? " is-active" : ""}" type="button" data-category="${category}">
      ${category}<span aria-hidden="true">↗</span>
    </button>
  `).join("");
}

function renderProducts() {
  const filteredCakes = cakes.filter((cake) => activeCategory === "Semua" || cake.category === activeCategory);
  productCount.textContent = `${String(filteredCakes.length).padStart(2, "0")} pilihan`;
  productList.innerHTML = filteredCakes.map((cake) => productCard(cake)).join("");
}

function renderStoreInfo() {
  const daysEl = document.querySelector("#store-days");
  const hoursEl = document.querySelector("#store-hours");
  if (daysEl) daysEl.textContent = storeInfo.days;
  if (hoursEl) hoursEl.textContent = storeInfo.hours;

  document.querySelector("#store-address").textContent = storeInfo.address;
  document.querySelector("#store-location-note").textContent = storeInfo.locationNote;
  document.querySelector("#contact-link").href = whatsappUrl("Halo Dapoer Endoel, saya ingin bertanya tentang kue Lebaran.");

  const mapLink = document.querySelector("#map-link");
  if (storeInfo.mapQuery.trim()) {
    const query = encodeURIComponent(storeInfo.mapQuery);
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    mapLink.classList.remove("is-disabled");
    const map = document.createElement("iframe");
    map.src = `https://www.google.com/maps?q=${query}&output=embed`;
    map.title = `Peta lokasi ${storeInfo.address}`;
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    mapPanel.replaceChildren(map);
  } else {
    mapLink.href = "#kunjungi";
    mapLink.classList.add("is-disabled");
  }
}

favoriteList.innerHTML = cakes.filter((cake) => cake.bestSeller).slice(0, 3).map((cake, index) => `
  <a class="favorite-card" href="#produk" data-favorite-category="${cake.category}">
    <span class="favorite-number">0${index + 1}</span>
    <img src="${cake.image}" alt="" loading="lazy">
    <span class="favorite-card-copy"><strong>${cake.name}</strong><span>Rp${formatPrice(cake.price)} <span aria-hidden="true">↗</span></span></span>
  </a>
`).join("");

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
  document.querySelector("#produk").scrollIntoView({ behavior: "smooth" });
});

favoriteList.addEventListener("click", (event) => {
  const favorite = event.target.closest("[data-favorite-category]");
  if (!favorite) return;
  activeCategory = favorite.dataset.favoriteCategory;
  renderCategories();
  renderProducts();
});

// Menu mobile menutup otomatis setelah pengunjung memilih bagian halaman.
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu" : "Tutup menu");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu");
  mainNav.classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    mainNav.classList.remove("is-open");
  }
});

const mapPanel = document.querySelector("#map-panel");
renderCategories();
renderProducts();
renderStoreInfo();
=======
const productList = document.querySelector("#product-list");
const favoriteList = document.querySelector("#favorite-list");
const categoryList = document.querySelector("#category-list");
const productCount = document.querySelector("#product-count");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
let activeCategory = "Semua";

const formatPrice = (price) => new Intl.NumberFormat("id-ID").format(price);
const whatsappUrl = (message) => `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(message)}`;

// Gunakan satu template produk agar kartu favorit dan katalog selalu konsisten.
function productCard(cake, compact = false) {
  const message = `Halo Rasa Raya, saya mau pesan ${cake.name} (${cake.weight}).`;
  return `
    <article class="product-card${compact ? " product-card-compact" : ""}">
      <a class="product-image" href="#produk" aria-label="Lihat ${cake.name}">
        <img src="${cake.image}" alt="${cake.imageAlt}" loading="lazy">
        ${cake.tag ? `<span class="product-tag">${cake.tag}</span>` : ""}
      </a>
      <div class="product-details">
        <span class="product-category">${cake.category}</span>
        <h3>${cake.name}</h3>
        <span class="product-weight">${cake.weight}</span>
        <div class="product-buy">
          <strong>Rp${formatPrice(cake.price)}</strong>
          <a class="order-button" href="${whatsappUrl(message)}" target="_blank" rel="noopener noreferrer">
            Pesan WA <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  categoryList.innerHTML = cakeCategories.map((category) => `
    <button class="category-chip${category === activeCategory ? " is-active" : ""}" type="button" data-category="${category}">
      ${category}<span aria-hidden="true">↗</span>
    </button>
  `).join("");
}

function renderProducts() {
  const filteredCakes = cakes.filter((cake) => activeCategory === "Semua" || cake.category === activeCategory);
  productCount.textContent = `${String(filteredCakes.length).padStart(2, "0")} pilihan`;
  productList.innerHTML = filteredCakes.map((cake) => productCard(cake)).join("");
}

function renderStoreInfo() {
  document.querySelector("#store-address").textContent = storeInfo.address;
  document.querySelector("#store-location-note").textContent = storeInfo.locationNote;
  document.querySelector("#contact-link").href = whatsappUrl("Halo Rasa Raya, saya ingin bertanya tentang kue Lebaran.");

  const mapLink = document.querySelector("#map-link");
  if (storeInfo.mapQuery.trim()) {
    const query = encodeURIComponent(storeInfo.mapQuery);
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    mapLink.classList.remove("is-disabled");
    const map = document.createElement("iframe");
    map.src = `https://maps.google.com/maps?q=${query}&output=embed`;
    map.title = `Peta lokasi ${storeInfo.address}`;
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    mapPanel.replaceChildren(map);
  } else {
    mapLink.href = "#kunjungi";
    mapLink.classList.add("is-disabled");
  }
}

favoriteList.innerHTML = cakes.filter((cake) => cake.bestSeller).slice(0, 3).map((cake, index) => `
  <a class="favorite-card" href="#produk" data-favorite-category="${cake.category}">
    <span class="favorite-number">0${index + 1}</span>
    <img src="${cake.image}" alt="" loading="lazy">
    <span class="favorite-card-copy"><strong>${cake.name}</strong><span>Rp${formatPrice(cake.price)} <span aria-hidden="true">↗</span></span></span>
  </a>
`).join("");

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
  document.querySelector("#produk").scrollIntoView({ behavior: "smooth" });
});

favoriteList.addEventListener("click", (event) => {
  const favorite = event.target.closest("[data-favorite-category]");
  if (!favorite) return;
  activeCategory = favorite.dataset.favoriteCategory;
  renderCategories();
  renderProducts();
});

// Menu mobile menutup otomatis setelah pengunjung memilih bagian halaman.
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu" : "Tutup menu");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu");
  mainNav.classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    mainNav.classList.remove("is-open");
  }
});

const mapPanel = document.querySelector("#map-panel");
renderCategories();
renderProducts();
renderStoreInfo();
>>>>>>> 0b9a97899af9a4cac988fd2b74b2dae100b62646
