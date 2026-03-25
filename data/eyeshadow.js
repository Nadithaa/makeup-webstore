/**
 * data/eyeshadow.js
 * Hardcoded question flow for Eyeshadow category.
 * SEO_PLACEHOLDER: update seo block when SEO phase begins.
 */

const eyeshadowFlow = {
  category: "Eyeshadow",
  seo: {
    // SEO_PLACEHOLDER
    title: "Find Your Perfect Eyeshadow | MakeupMatch",
    description: "Answer a few questions to find your best eyeshadow match.",
    slug: "/makeup/eyeshadow"
  },
  questions: [
    {
      id: 1,
      text: "Are you going for a daytime look?",
      type: "yesno",
      answers: [
        { label: "Yes", next: 2 },
        { label: "No",  next: 3 }
      ]
    },
    {
      id: 2,
      text: "What tones do you prefer for day?",
      type: "multichoice",
      answers: [
        { label: "Neutral", next: "result" },
        { label: "Earthy",  next: "result" },
        { label: "Pastel",  next: "result" }
      ]
    },
    {
      id: 3,
      text: "What tones do you prefer for night?",
      type: "multichoice",
      answers: [
        { label: "Smokey",  next: "result" },
        { label: "Glitter", next: "result" },
        { label: "Bold",    next: "result" }
      ]
    }
  ]
};
