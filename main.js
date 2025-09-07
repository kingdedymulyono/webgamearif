window.addEventListener('load', function () {
  setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
  }, 1000);
});

// Search functionality
const inputGame = document.querySelector('#searchInput');
// const inputGame = document.querySelector('#inputGame');
const clearSearch = document.getElementById('clearSearch');
const searchResults = document.getElementById('searchResults');
const gamesGrid = document.getElementById('gamesGrid');
const noResults = document.getElementById('noResults');
const gameCards = document.querySelectorAll('.game-card');

// Show/hide clear button
inputGame.addEventListener('input', function () {
  const query = this.value.trim();

  if (query.length > 0) {
    clearSearch.style.display = 'flex';
    performSearch(query);
  } else {
    clearSearch.style.display = 'none';
    resetSearch();
  }
});

// Clear search functionality
clearSearch.addEventListener('click', function () {
  inputGame.value = '';
  clearSearch.style.display = 'none';
  resetSearch();
  inputGame.focus();
});

// Perform search function
function performSearch(query) {
  const searchQuery = query.toLowerCase();
  let visibleCount = 0;
  let matchedGames = [];

  gameCards.forEach(card => {
    const gameTitle = card.getAttribute('data-game').toLowerCase();
    const gameGenre = card.getAttribute('data-genre').toLowerCase();
    const gameDescription = card.querySelector('.game-description').textContent.toLowerCase();

    // Check if search query matches title, genre, or description
    if (gameTitle.includes(searchQuery) ||
      gameGenre.includes(searchQuery) ||
      gameDescription.includes(searchQuery)) {

      card.classList.remove('hidden');
      visibleCount++;
      matchedGames.push(card.getAttribute('data-game'));
    } else {
      card.classList.add('hidden');
    }
  });

  // Show search results info
  if (visibleCount > 0) {
    searchResults.style.display = 'block';
    searchResults.innerHTML = `Menampilkan <strong>${visibleCount}</strong> game untuk pencarian "<strong>${query}</strong>"`;
    noResults.style.display = 'none';
    gamesGrid.style.display = 'grid';
  } else {
    searchResults.style.display = 'none';
    noResults.style.display = 'block';
    gamesGrid.style.display = 'none';
  }
}

// Reset search function
function resetSearch() {
  gameCards.forEach(card => {
    card.classList.remove('hidden');
  });
  searchResults.style.display = 'none';
  noResults.style.display = 'none';
  gamesGrid.style.display = 'grid';
}

// Enter key search
inputGame.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    const query = this.value.trim();
    if (query.length > 0) {
      performSearch(query);
    }
  }
});

// Function to handle game purchase
function buyGame(gameName, price) {
  const phoneNumber = '6281285310410';
  const message = `Halo! Saya tertarik untuk membeli game *${gameName}* seharga *${price}*. 

Mohon informasi lebih lanjut mengenai:
- Cara pembayaran
- Proses pengiriman game
- Estimasi waktu

Terima kasih! 🎮`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add scroll effect to header
window.addEventListener('scroll', function () {
  const header = document.querySelector('header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(0, 0, 0, 0.8)';
  } else {
    header.style.background = 'rgba(0, 0, 0, 0.3)';
  }
});

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all game cards (both popular and search results)
function observeGameCards() {
  document.querySelectorAll('.game-card:not([data-observed])').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    card.setAttribute('data-observed', 'true');
    observer.observe(card);
  });
}

// Initial observation of popular games
observeGameCards();

// Focus search when pressing '/' key (like GitHub)
document.addEventListener('keydown', function (e) {
  if (e.key === '/' && !inputGame.matches(':focus')) {
    e.preventDefault();
    inputGame.focus();
  }
});

// Smooth scroll to search results when they appear
function scrollToSearchResults() {
  setTimeout(() => {
    const searchSection = document.getElementById('searchResultsSection');
    if (searchSection.style.display === 'block') {
      searchSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, 200);
}

// Update performSearch to include smooth scroll
const originalPerformSearch = performSearch;
performSearch = function (query) {
  originalPerformSearch(query);
  if (searchResultsSection.style.display === 'block') {
    scrollToSearchResults();
  }
};
// ambil container
// render otomatis

const games = [
  {
    name: "NBA 2K26",
    genre: "Sports, Basketball, Simulation",
    description: "Rasakan pengalaman basket paling realistis dengan grafis generasi terbaru.",
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/9a8f8db3a84f19e5b17.png",
    priceOriginal: "Rp 699.000",
    priceCurrent: "Rp 20.000"
  },
  {
    name: "Daemon X Machina",
    genre: "Action, Mecha, Sci-Fi",
    description: "Pertempuran mecha futuristik dengan aksi cepat dan intens.",
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/f1b55b8cd12710a48f.png",
    priceOriginal: "Rp 499.000",
    priceCurrent: "Rp 25.000"
  },
  {
    name: "Spider-Man 2",
    genre: "Action, Adventure, Open World",
    description: "Bertarung melawan Venom dan Green Goblin dengan gameplay web-swinging epik.",
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/abc123.png",
    priceOriginal: "Rp 899.000",
    priceCurrent: "Rp 50.000"
  },
  {
    name: "Farming Simulator 25",
    genre: "Simulation, Farming",
    description: "Kelola ladang modern dengan traktor canggih dan sistem panen terbaru.",
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/def456.png",
    priceOriginal: "Rp 599.000",
    priceCurrent: "Rp 30.000"
  },
  {
    name: "Borderlands 4",
    genre: "Action, RPG, Shooter",
    description: "Petualangan baru dengan karakter ikonik dan loot-shooter paling gila.",
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/ghi789.png",
    priceOriginal: "Rp 799.000",
    priceCurrent: "Rp 45.000"
  }
  // 👉 tambahin game baru di sini
];
try {

  games.forEach(game => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
  <img src="${game.image}" alt="${game.name}" class="game-image">
  <div class="game-content">
  <h3 class="game-title">${game.name}</h3>
  <p class="game-genre">${game.genre}</p>
  <p class="game-description">${game.description}</p>
  <div class="game-price">
  <span class="price-original">${game.priceOriginal}</span>
  <span class="price-current">${game.priceCurrent}</span>
  </div>
  <button class="buy-btn">💬 Beli Sekarang</button>
  </div>
  `;
    gamesGrid.appendChild(card);
  });

} catch (err) {
  console.info("Masih salah" + err)
}