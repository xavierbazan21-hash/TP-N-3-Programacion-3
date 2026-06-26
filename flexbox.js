const products = [
  { name: 'Cámara', description: 'Lente profesional para fotos nítidas.', featured: true },
  { name: 'Auriculares', description: 'Sonido envolvente para música y llamadas.', featured: false },
  { name: 'Teclado', description: 'Teclado mecánico con iluminación RGB.', featured: true },
  { name: 'Mochila', description: 'Resistente para laptop y accesorios.', featured: false },
  { name: 'Reloj', description: 'Smartwatch con notificaciones y actividad.', featured: true },
  { name: 'Altavoz', description: 'Bocina portátil con buena batería.', featured: false }
];

const container = document.getElementById('cardsContainer');
const sortButton = document.getElementById('sortButton');
const filterButton = document.getElementById('filterButton');
const resetButton = document.getElementById('resetButton');

let currentItems = [...products];
let filtered = false;

function createCard(product) {
  const card = document.createElement('article');
  card.className = 'card';
  if (product.featured) {
    card.classList.add('highlighted');
  }

  const title = document.createElement('h3');
  title.textContent = product.name;
  const body = document.createElement('p');
  body.textContent = product.description;
  const badge = document.createElement('span');
  badge.className = 'status-chip';
  badge.textContent = product.featured ? 'Destacado' : 'Normal';

  card.append(title, body, badge);
  return card;
}

function renderCards(items) {
  container.innerHTML = '';
  items.forEach((item) => {
    container.appendChild(createCard(item));
  });
}

function sortCards() {
  currentItems.sort((a, b) => a.name.localeCompare(b.name));
  renderCards(currentItems);
}

function toggleFilter() {
  if (filtered) {
    currentItems = [...products];
    filterButton.textContent = 'Mostrar solo destacados';
  } else {
    currentItems = products.filter((item) => item.featured);
    filterButton.textContent = 'Mostrar todos';
  }
  filtered = !filtered;
  renderCards(currentItems);
}

function resetCards() {
  currentItems = [...products];
  filtered = false;
  filterButton.textContent = 'Mostrar solo destacados';
  renderCards(currentItems);
}

sortButton.addEventListener('click', sortCards);
filterButton.addEventListener('click', toggleFilter);
resetButton.addEventListener('click', resetCards);

renderCards(currentItems);
