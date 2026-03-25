/**
 * data/foundation.js
 * Hardcoded question flow for Foundation category.
 * SEO_PLACEHOLDER: update seo block when SEO phase begins.
 */

const foundationFlow = {
  category: "Foundation",
  seo: {
    // SEO_PLACEHOLDER
    title: "Find Your Perfect Foundation | MakeupMatch",
    description: "Answer a few questions to find your best foundation match.",
    slug: "/makeup/foundation"
  },
  questions: [
    {
      id: 1,
      text: "Do you have oily skin?",
      type: "yesno",
      answers: [
        { label: "Yes", next: 2 },
        { label: "No",  next: 3 }
      ]
    },
    {
      id: 2,
      text: "What coverage level do you prefer?",
      type: "multichoice",
      answers: [
        { label: "Light",          next: 4 },
        { label: "Medium",         next: 4 },
        { label: "Full Coverage",  next: 4 }
      ]
    },
    {
      id: 3,
      text: "What finish do you prefer?",
      type: "multichoice",
      answers: [
        { label: "Matte",   next: 4 },
        { label: "Dewy",    next: 4 },
        { label: "Natural", next: 4 }
      ]
    },
    {
      id: 4,
      text: "Do you have sensitive skin?",
      type: "yesno",
      answers: [
        { label: "Yes", next: "result" },
        { label: "No",  next: "result" }
      ]
    }
  ]
};
