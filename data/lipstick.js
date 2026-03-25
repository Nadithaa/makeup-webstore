/**
 * data/lipstick.js
 * Hardcoded question flow for Lipstick category.
 * SEO_PLACEHOLDER: update seo block when SEO phase begins.
 */

const lipstickFlow = {
  category: "Lipstick",
  seo: {
    // SEO_PLACEHOLDER
    title: "Find Your Perfect Lipstick | MakeupMatch",
    description: "Answer a few questions to find your best lipstick match.",
    slug: "/makeup/lipstick"
  },
  questions: [
    {
      id: 1,
      text: "What finish do you prefer?",
      type: "multichoice",
      answers: [
        { label: "Glossy",  next: 2 },
        { label: "Matte",   next: 2 },
        { label: "Satin",   next: 2 }
      ]
    },
    {
      id: 2,
      text: "Is this for a special occasion?",
      type: "yesno",
      answers: [
        { label: "Yes", next: 3 },
        { label: "No",  next: 3 }
      ]
    },
    {
      id: 3,
      text: "What is your skin undertone?",
      type: "multichoice",
      answers: [
        { label: "Warm",    next: "result" },
        { label: "Cool",    next: "result" },
        { label: "Neutral", next: "result" }
      ]
    }
  ]
};
