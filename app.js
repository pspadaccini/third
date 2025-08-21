// SNAPPLACE v2-fix Application
// Shop data embedded directly
const shopsData = {
  "shops": [
    {
      "id": 1,
      "title": "Idraulico Milano Centro",
      "image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
      "tags": ["idraulico", "milano", "centro", "emergenza"],
      "address": "Via Dante 15, 20121 Milano MI, Italia",
      "coordinates": "45.4654,9.1859",
      "promotions": "🔧 PRONTO INTERVENTO 24H - Sconto 15% per nuovi clienti! Riparazioni urgenti in giornata. Preventivi gratuiti e trasparenti. Chiamaci ora per emergenze idrauliche!"
    },
    {
      "id": 2,
      "title": "Elettricista Torino",
      "image": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop",
      "tags": ["elettricista", "torino", "impianti", "casa"],
      "address": "Corso Francia 45, 10138 Torino TO, Italia",
      "coordinates": "45.0703,7.6869",
      "promotions": "⚡ AGOSTO SPECIALE - Rifacimento impianto elettrico con sconto 20%! Certificazioni incluse. Lavori a norma garantiti 10 anni. Sopralluogo gratuito!"
    },
    {
      "id": 3,
      "title": "Falegname Roma",
      "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      "tags": ["falegname", "roma", "mobili", "legno"],
      "address": "Via Appia Nuova 123, 00179 Roma RM, Italia",
      "coordinates": "41.8719,12.5674",
      "promotions": "🪵 MOBILI SU MISURA - Consultazione gratuita per progetti personalizzati! Legno massello italiano. Cucine, armadi, librerie. Garanzia qualità artigianale!"
    },
    {
      "id": 4,
      "title": "Imbianchino Milano",
      "image": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop",
      "tags": ["imbianchino", "milano", "pittura", "ristrutturazione"],
      "address": "Via Boccaccio 12, 20123 Milano MI, Italia",
      "coordinates": "45.4773,9.1815",
      "promotions": "🎨 ESTATE 2025 - Tinteggiatura casa completa da 299€! Pitture ecologiche premium incluse. Team professionale, lavori veloci e puliti. Preventivo online!"
    },
    {
      "id": 5,
      "title": "Giardiniere Firenze",
      "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      "tags": ["giardiniere", "firenze", "giardino", "potatura"],
      "address": "Via del Gelsomino 8, 50124 Firenze FI, Italia",
      "coordinates": "43.7696,11.2558",
      "promotions": "🌿 STAGIONE ESTIVA - Manutenzione giardino mensile con sconto 25%! Potature, irrigazione automatica, progettazione verde. Giardini sempre perfetti!"
    },
    {
      "id": 6,
      "title": "Muratore Torino",
      "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop",
      "tags": ["muratore", "torino", "costruzioni", "ristrutturazione"],
      "address": "Via Po 34, 10124 Torino TO, Italia",
      "coordinates": "45.0677,7.6824",
      "promotions": "🧱 RISTRUTTURAZIONI COMPLETE - Progetto chiavi in mano con finanziamenti agevolati! Bonus casa 2025, pratiche incluse. Team esperti, tempi garantiti!"
    },
    {
      "id": 7,
      "title": "Idraulico Torino Sud",
      "image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
      "tags": ["idraulico", "torino", "sud", "riparazioni"],
      "address": "Corso Unione Sovietica 156, 10134 Torino TO, Italia",
      "coordinates": "45.0365,7.6824",
      "promotions": "🔧 ZONA SUD TORINO - Servizio dedicato con arrivo in 30 minuti! Specialisti in perdite, scarichi, caldaie. Pronto intervento weekend incluso!"
    },
    {
      "id": 8,
      "title": "Tecnico Caldaie Milano",
      "image": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop",
      "tags": ["tecnico", "milano", "caldaie", "riscaldamento"],
      "address": "Viale Monza 89, 20127 Milano MI, Italia",
      "coordinates": "45.5018,9.2107",
      "promotions": "🔥 CONTROLLO CALDAIA - Manutenzione annuale €89 tutto incluso! Certificazioni, pulizia, controlli sicurezza. Caldaie sempre efficienti e sicure!"
    },
    {
      "id": 9,
      "title": "Piastrellista Roma",
      "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop",
      "tags": ["piastrellista", "roma", "bagno", "cucina"],
      "address": "Via Tuscolana 567, 00174 Roma RM, Italia",
      "coordinates": "41.8566,12.5568",
      "promotions": "🏺 BAGNO NUOVO - Rifacimento completo da €1200! Piastrelle premium, sanitari moderni inclusi. Design personalizzato, lavori in 5 giorni!"
    },
    {
      "id": 10,
      "title": "Serraturista Milano Emergenza",
      "image": "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
      "tags": ["serraturista", "milano", "emergenza", "24h"],
      "address": "Via Padova 178, 20127 Milano MI, Italia",
      "coordinates": "45.4966,9.2294",
      "promotions": "🔐 APERTURA PORTE H24 - Servizio emergenza senza sovrapprezzi notturni! Serrature blindate, chiavi duplicate, sistemi sicurezza. Sempre disponibili!"
    },
    {
      "id": 11,
      "title": "Antennista Torino",
      "image": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop",
      "tags": ["antennista", "torino", "tv", "digitale"],
      "address": "Via Nizza 67, 10126 Torino TO, Italia",
      "coordinates": "45.0515,7.6758",
      "promotions": "📺 TV DIGITALE - Installazione decoder e antenna €150! Tutti i canali disponibili, assistenza tecnica inclusa. Segnale perfetto garantito!"
    },
    {
      "id": 12,
      "title": "Fabbro Firenze",
      "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop",
      "tags": ["fabbro", "firenze", "ferro", "cancelli"],
      "address": "Via di Novoli 23, 50127 Firenze FI, Italia",
      "coordinates": "43.7792,11.2094",
      "promotions": "⚒️ FERRO BATTUTO ARTIGIANALE - Cancelli e ringhiere su misura! Lavorazione tradizionale toscana, ferro di qualità. Preventivi personalizzati gratuiti!"
    }
  ]
};

// Application state
let currentView = 'mosaic'; // 'mosaic' or 'library'
let currentSearch = '';
let filteredShops = [...shopsData.shops];

// DOM elements
const searchInput = document.getElementById('search-input');
const viewToggle = document.getElementById('view-toggle');
const shopsGrid = document.getElementById('shops-grid');
const noResults = document.getElementById('no-results');
const modal = document.getElementById('detail-modal');
const modalClose = document.getElementById('modal-close');

// Tag colors for visual variety
const tagColors = [
  'var(--color-bg-1)',
  'var(--color-bg-2)', 
  'var(--color-bg-3)',
  'var(--color-bg-4)',
  'var(--color-bg-5)',
  'var(--color-bg-6)',
  'var(--color-bg-7)',
  'var(--color-bg-8)'
];

// Initialize application
function init() {
  setupEventListeners();
  renderShops();
}

// Setup event listeners
function setupEventListeners() {
  // Search functionality
  searchInput.addEventListener('input', handleSearch);
  
  // View toggle
  viewToggle.addEventListener('change', handleViewToggle);
  
  // Modal controls
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', handleModalBackdropClick);
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyPress);
}

// Handle search input
function handleSearch(event) {
  currentSearch = event.target.value.toLowerCase().trim();
  filterShops();
}

// Filter shops based on search query
function filterShops() {
  if (!currentSearch) {
    filteredShops = [...shopsData.shops];
  } else {
    // Search in title and tags without requiring # symbols
    filteredShops = shopsData.shops.filter(shop => {
      const searchTerms = currentSearch.split(' ').filter(term => term.length > 0);
      
      return searchTerms.every(term => {
        const titleMatch = shop.title.toLowerCase().includes(term);
        const tagMatch = shop.tags.some(tag => tag.toLowerCase().includes(term));
        return titleMatch || tagMatch;
      });
    });
  }
  
  renderShops();
}

// Handle view toggle
function handleViewToggle(event) {
  currentView = event.target.checked ? 'library' : 'mosaic';
  updateViewClasses();
}

// Update view classes on grid
function updateViewClasses() {
  shopsGrid.className = `shops-grid ${currentView}-view`;
}

// Render shops grid
function renderShops() {
  if (filteredShops.length === 0) {
    shopsGrid.innerHTML = '';
    noResults.classList.remove('hidden');
    return;
  }
  
  noResults.classList.add('hidden');
  
  shopsGrid.innerHTML = filteredShops.map(shop => createShopCard(shop)).join('');
  
  // Add click event listeners to shop cards
  const shopCards = shopsGrid.querySelectorAll('.shop-card');
  shopCards.forEach((card, index) => {
    card.addEventListener('click', () => openShopDetail(filteredShops[index]));
  });
  
  updateViewClasses();
}

// Create shop card HTML
function createShopCard(shop) {
  const tagsHtml = shop.tags.map((tag, index) => {
    const colorIndex = index % tagColors.length;
    return `<span class="shop-tag" style="background: ${tagColors[colorIndex]}">${tag}</span>`;
  }).join('');
  
  return `
    <div class="shop-card" data-shop-id="${shop.id}">
      <div class="shop-image">
        <img src="${shop.image}" alt="${shop.title}" loading="lazy">
      </div>
      <div class="shop-content">
        <h3 class="shop-title">${shop.title}</h3>
        <div class="shop-tags">
          ${tagsHtml}
        </div>
      </div>
    </div>
  `;
}

// Open shop detail modal
function openShopDetail(shop) {
  // Populate modal content
  document.getElementById('detail-img').src = shop.image;
  document.getElementById('detail-img').alt = shop.title;
  document.getElementById('detail-title').textContent = shop.title;
  document.getElementById('detail-address').textContent = shop.address;
  document.getElementById('detail-promotions').textContent = shop.promotions;
  
  // Render tags
  const detailTags = document.getElementById('detail-tags');
  detailTags.innerHTML = shop.tags.map((tag, index) => {
    const colorIndex = index % tagColors.length;
    return `<span class="shop-tag" style="background: ${tagColors[colorIndex]}">${tag}</span>`;
  }).join('');
  
  // Setup Google Maps embed
  setupMap(shop);
  
  // Show modal
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Setup Google Maps embed
function setupMap(shop) {
  const mapContainer = document.getElementById('detail-map');
  const [lat, lng] = shop.coordinates.split(',');
  
  // Create embedded Google Maps
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=demo&q=${encodeURIComponent(shop.address)}&center=${lat},${lng}&zoom=15`;
  
  mapContainer.innerHTML = `
    <iframe
      width="100%"
      height="100%"
      style="border:0"
      loading="lazy"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
      src="${mapUrl}">
    </iframe>
  `;
  
  // Fallback for demo - show location info instead
  if (mapUrl.includes('key=demo')) {
    mapContainer.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 20px;">
        <div style="font-size: 2rem; margin-bottom: 10px;">📍</div>
        <div style="font-weight: bold; margin-bottom: 5px;">Posizione</div>
        <div style="font-size: 0.9rem; color: var(--color-text-secondary);">Coordinate: ${shop.coordinates}</div>
        <div style="margin-top: 10px; font-size: 0.8rem; color: var(--color-text-secondary);">Mappa interattiva disponibile nell'app completa</div>
      </div>
    `;
  }
}

// Close modal
function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Handle modal backdrop click
function handleModalBackdropClick(event) {
  if (event.target === modal || event.target.classList.contains('modal-backdrop')) {
    closeModal();
  }
}

// Handle keyboard navigation
function handleKeyPress(event) {
  if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
}

// Add smooth scroll behavior and focus management
function enhanceAccessibility() {
  // Focus management for modal
  const focusableElements = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  if (focusableElements.length > 0) {
    focusableElements[0].focus();
  }
}

// Initialize application when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for debugging (if needed)
window.SnapPlace = {
  shopsData,
  filteredShops: () => filteredShops,
  currentView: () => currentView,
  currentSearch: () => currentSearch
};