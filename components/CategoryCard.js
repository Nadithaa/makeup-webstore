/**
 * CategoryCard.js
 * Renders the category selector grid on the landing page.
 */

function renderCategoryGrid(categories, containerId) {
  const grid = document.getElementById(containerId);
  grid.innerHTML = categories.map(cat => `
    <div class="category-card" onclick="window.location.href='${cat.page}'">
      <span class="category-icon">${cat.icon}</span>
      <span class="category-label">${cat.label}</span>
    </div>
  `).join('');
}
