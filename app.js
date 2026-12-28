const productList = document.querySelector("#product-list");
const favoriteList = document.querySelector("#favorite-list");
const categoryList = document.querySelector("#category-list");
const productCount = document.querySelector("#product-count");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
const mapPanel = document.querySelector("#map-panel");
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
  if (!categoryList) return;
  categoryList.innerHTML = cakeCategories.map((category) => `
    <button class="category-chip${category === activeCategory ? " is-active" : ""}" type="button" data-category="${category}">
      ${category}<span aria-hidden="true">↗</span>
    </button>
  `).join("");
}

function renderProducts() {
  if (!productList || !productCount) return;
  const filteredCakes = cakes.filter((cake) => activeCategory === "Semua" || cake.category === activeCategory);
  productCount.textContent = `${String(filteredCakes.length).padStart(2, "0")} pilihan`;
  productList.innerHTML = filteredCakes.map((cake) => productCard(cake)).join("");
}

function renderStoreInfo() {
  const daysEl = document.querySelector("#store-days");
  const hoursEl = document.querySelector("#store-hours");
  const addressEl = document.querySelector("#store-address");
  const locationNoteEl = document.querySelector("#store-location-note");
  const contactLink = document.querySelector("#contact-link");
  const mapLink = document.querySelector("#map-link");

  if (daysEl) daysEl.textContent = storeInfo.days;
  if (hoursEl) hoursEl.textContent = storeInfo.hours;
  if (addressEl) addressEl.textContent = storeInfo.address;
  if (locationNoteEl) locationNoteEl.textContent = storeInfo.locationNote;
  if (contactLink) {
    contactLink.href = whatsappUrl("Halo Dapoer Endoel, saya ingin bertanya tentang kue Lebaran.");
  }

  if (mapLink) {
    if (storeInfo.mapQuery && storeInfo.mapQuery.trim()) {
      const query = encodeURIComponent(storeInfo.mapQuery.trim());
      mapLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
      mapLink.classList.remove("is-disabled");
      if (mapPanel) {
        const map = document.createElement("iframe");
        map.src = `https://maps.google.com/maps?q=${query}&output=embed`;
        map.title = `Peta lokasi ${storeInfo.address}`;
        map.loading = "lazy";
        map.referrerPolicy = "no-referrer-when-downgrade";
        mapPanel.replaceChildren(map);
      }
    } else {
      mapLink.href = "#kunjungi";
      mapLink.classList.add("is-disabled");
    }
  }
}

if (favoriteList) {
  favoriteList.innerHTML = cakes.filter((cake) => cake.bestSeller).slice(0, 3).map((cake, index) => `
    <a class="favorite-card" href="#produk" data-favorite-category="${cake.category}">
      <span class="favorite-number">0${index + 1}</span>
      <img src="${cake.image}" alt="" loading="lazy">
      <span class="favorite-card-copy"><strong>${cake.name}</strong><span>Rp${formatPrice(cake.price)} <span aria-hidden="true">↗</span></span></span>
    </a>
  `).join("");

  favoriteList.addEventListener("click", (event) => {
    const favorite = event.target.closest("[data-favorite-category]");
    if (!favorite) return;
    activeCategory = favorite.dataset.favoriteCategory;
    renderCategories();
    renderProducts();
  });
}

if (categoryList) {
  categoryList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderProducts();
    document.querySelector("#produk")?.scrollIntoView({ behavior: "smooth" });
  });
}

// Menu mobile menutup otomatis setelah pengunjung memilih bagian halaman.
if (menuToggle && mainNav) {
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
}

renderCategories();
renderProducts();
renderStoreInfo();