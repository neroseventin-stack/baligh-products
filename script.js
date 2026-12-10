const grid = document.querySelector('#productsGrid');
const cards = [...grid.querySelectorAll('.product-card')];
const sortSelect = document.querySelector('#sortProducts');
const emptyState = document.querySelector('#emptyState');
let activeCategory = 'all';

function updateProducts() {
  const visibleCards = cards.filter(card => {
    const visible = activeCategory === 'all' || card.dataset.category === activeCategory;
    card.hidden = !visible;
    return visible;
  });

  visibleCards.sort((a, b) => {
    const aPrice = a.dataset.price ? Number(a.dataset.price) : Number.POSITIVE_INFINITY;
    const bPrice = b.dataset.price ? Number(b.dataset.price) : Number.POSITIVE_INFINITY;
    if (sortSelect.value === 'low' || sortSelect.value === 'high') {
      if (!Number.isFinite(aPrice)) return Number.isFinite(bPrice) ? 1 : 0;
      if (!Number.isFinite(bPrice)) return -1;
      return sortSelect.value === 'low' ? aPrice - bPrice : bPrice - aPrice;
    }
    return Number(a.dataset.order) - Number(b.dataset.order);
  }).forEach(card => grid.appendChild(card));

  emptyState.hidden = visibleCards.length > 0;
}

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.filter;
    document.querySelector('.filter-btn.is-active')?.classList.remove('is-active');
    button.classList.add('is-active');
    updateProducts();
  });
});

sortSelect.addEventListener('change', updateProducts);
