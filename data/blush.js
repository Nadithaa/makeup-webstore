/**
 * data/blush.js
 * Hardcoded question flow for Blush category.
 * SEO_PLACEHOLDER: update seo block when SEO phase begins.
 */

const blushFlow = {
  category: "Blush",
  seo: {
    // SEO_PLACEHOLDER
    title: "Find Your Perfect Blush | MakeupMatch",
    description: "Answer a few questions to find your best blush match.",
    slug: "/makeup/blush"
  },
  questions: [
    {
      id: 1,
      text: "What is your skin tone?",
      type: "multichoice",
      answers: [
        { label: "Fair",   next: 2 },
        { label: "Medium", next: 2 },
        { label: "Dark",   next: 2 }
      ]
    },
    {
      id: 2,
      text: "Do you prefer a matte finish?",
      type: "yesno",
      answers: [
        { label: "Yes", next: "result" },
        { label: "No",  next: "result" }
      ]
    }
  ]
};
