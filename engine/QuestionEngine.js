/**
 * QuestionEngine.js
 * Generic engine — works for ALL categories.
 * Handles both question types: 'yesno' and 'multichoice'
 */

class QuestionEngine {
  constructor(flow, containerId) {
    this.flow = flow;
    this.container = document.getElementById(containerId);
    this.currentQuestionId = 1;
    this.answers = [];
  }

  start() {
    this.renderQuestion(this.currentQuestionId);
  }

  renderQuestion(id) {
    const question = this.flow.questions.find(q => q.id === id);
    if (!question) return this.showResult();

    this.container.innerHTML = `
      <div class="question-card">
        <p class="question-text">${question.text}</p>
        <div class="options ${ question.type }">
          ${ question.answers.map(a => `
            <button class="option-btn" onclick="engine.selectAnswer('${a.label}', ${a.next})">
              ${a.label}
            </button>
          `).join('') }
        </div>
      </div>
    `;
  }

  selectAnswer(label, next) {
    this.answers.push(label);
    if (next === 'result') {
      this.showResult();
    } else {
      this.renderQuestion(next);
    }
  }

  showResult() {
    // SHOPIFY_API_PLACEHOLDER: replace static result with Shopify API call
    this.container.innerHTML = `
      <div class="result-card">
        <h2>Your Recommendations</h2>
        <p>Based on your answers: <strong>${this.answers.join(', ')}</strong></p>
        <p class="placeholder-note">🛍️ Shopify product suggestions will appear here.</p>
        <a href="../index.html" class="btn-back">← Try Another Category</a>
      </div>
    `;
  }
}
