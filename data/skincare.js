/**
 * data/skincare.js
 * Hardcoded question flow for Skincare category.
 * SEO_PLACEHOLDER: update seo block when SEO phase begins.
 */

const skincareFlow = {
  category: "Skincare",
  seo: {
    // SEO_PLACEHOLDER
    title: "Find Your Perfect Skincare | MakeupMatch",
    description: "Answer a few questions to find your best skincare match.",
    slug: "/makeup/skincare"
  },
  questions: [
    {
      id: 1,
      text: "What is your main skin concern?",
      type: "multichoice",
      answers: [
        { label: "Acne",       next: 2 },
        { label: "Aging",      next: 2 },
        { label: "Hydration",  next: 2 },
        { label: "Brightness", next: 2 }
      ]
    },
    {
      id: 2,
      text: "Is your skin sensitive?",
      type: "yesno",
      answers: [
        { label: "Yes", next: "result" },
        { label: "No",  next: "result" }
      ]
    }
  ]
};
