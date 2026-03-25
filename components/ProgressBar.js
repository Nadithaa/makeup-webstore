/**
 * ProgressBar.js
 * Renders a step progress bar on question pages.
 */

function renderProgressBar(current, total, containerId) {
  const bar = document.getElementById(containerId);
  const percent = Math.round((current / total) * 100);
  bar.innerHTML = `
    <div class="progress-track">
      <div class="progress-fill" style="width: ${percent}%"></div>
    </div>
    <span class="progress-label">Step ${current} of ${total}</span>
  `;
}
