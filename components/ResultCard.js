/**
 * ResultCard.js
 * SHOPIFY_API_PLACEHOLDER: This component will render Shopify product results.
 * For now renders a static placeholder.
 */

function renderResultCard(answers, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = `
    <div class="result-card">
      <h2>Your Perfect Match 💄</h2>
      <p>Your answers: ${answers.join(' → ')}</p>
      <div class="product-placeholder">
        <!-- SHOPIFY_API_PLACEHOLDER: inject product cards here -->
        <p>Products loading soon...</p>
      </div>
    </div>
  `;
}
