// Mapping: 0=Vata, 1=Pitta, 2=Kapha
// Based on Ayurvedic principles and your specific requirements

export const coreQuestions = [
  {
    id: 1,
    text: "Body Build",
    options: [
      { text: "Thin", value: 0 }, // Vata
      { text: "Soft and Loosely Knitted", value: 1 }, // Pitta
      { text: "Smooth and Firmly Knitted", value: 2 } // Kapha
    ]
  },
  {
    id: 2,
    text: "Skin Appearance",
    options: [
      { text: "Cracked / Wrinkled / Visible Veins", value: 0 }, // Vata
      { text: "Moles / Marks / Pimples / Freckles", value: 1 }, // Pitta
      { text: "Lustrous / Clear / Smooth", value: 2 } // Kapha
    ]
  },
  {
    id: 3,
    text: "Eye Size and Shape",
    options: [
      { text: "Small eyes", value: 0 }, // Vata
      { text: "Medium eyes", value: 1 }, // Pitta
      { text: "Big eyes", value: 2 } // Kapha
    ]
  },
  {
    id: 4,
    text: "Hair Texture",
    options: [
      { text: "Hard / Dry / Split ends", value: 0 }, // Vata
      { text: "Soft", value: 1 }, // Pitta
      { text: "Oily / Thick", value: 2 } // Kapha
    ]
  },
  {
    id: 5,
    text: "Nails Texture",
    options: [
      { text: "Rough / Brittle / Cracked", value: 0 }, // Vata
      { text: "Smooth / Pink", value: 1 }, // Pitta
      { text: "Thick / Strong / Oily", value: 2 } // Kapha
    ]
  },
  {
    id: 6,
    text: "Appetite Pattern",
    options: [
      { text: "Irregular / Variable", value: 0 }, // Vata
      { text: "Strong / Sharp hunger", value: 1 }, // Pitta
      { text: "Steady / Can skip meals", value: 2 } // Kapha
    ]
  },
  {
    id: 7,
    text: "Digestion Speed",
    options: [
      { text: "Quick / Irregular", value: 0 }, // Vata
      { text: "Fast / Strong", value: 1 }, // Pitta
      { text: "Slow / Steady", value: 2 } // Kapha
    ]
  },
  {
    id: 8,
    text: "Bowel Movement",
    options: [
      { text: "Dry / Hard / Constipation tendency", value: 0 }, // Vata
      { text: "Loose / Frequent", value: 1 }, // Pitta
      { text: "Heavy / Slow / Regular", value: 2 } // Kapha
    ]
  },
  {
    id: 9,
    text: "Physical Activity Level",
    options: [
      { text: "Very active / Restless", value: 0 }, // Vata
      { text: "Moderately active", value: 1 }, // Pitta
      { text: "Lethargic / Prefer rest", value: 2 } // Kapha
    ]
  },
  {
    id: 10,
    text: "Mental Activity",
    options: [
      { text: "Quick thinking / Creative / Restless mind", value: 0 }, // Vata
      { text: "Sharp / Focused / Analytical", value: 1 }, // Pitta
      { text: "Calm / Slow / Steady", value: 2 } // Kapha
    ]
  },
  {
    id: 11,
    text: "Memory",
    options: [
      { text: "Quick to grasp, quick to forget", value: 0 }, // Vata
      { text: "Sharp / Clear memory", value: 1 }, // Pitta
      { text: "Slow to learn, never forgets", value: 2 } // Kapha
    ]
  },
  {
    id: 12,
    text: "Sleep Pattern",
    options: [
      { text: "Light / Disturbed / Insomnia", value: 0 }, // Vata
      { text: "Moderate / Sound but short", value: 1 }, // Pitta
      { text: "Deep / Heavy / Long hours", value: 2 } // Kapha
    ]
  },
  {
    id: 13,
    text: "Speech Pattern",
    options: [
      { text: "Fast / Talkative / Unclear", value: 0 }, // Vata
      { text: "Sharp / Precise / Argumentative", value: 1 }, // Pitta
      { text: "Slow / Monotonous / Melodious", value: 2 } // Kapha
    ]
  },
  {
    id: 14,
    text: "Emotional Nature",
    options: [
      { text: "Anxious / Fearful / Worried", value: 0 }, // Vata
      { text: "Angry / Irritable / Jealous", value: 1 }, // Pitta
      { text: "Calm / Content / Attached", value: 2 } // Kapha
    ]
  },
  {
    id: 15,
    text: "Weather Preference",
    options: [
      { text: "Dislike cold / Prefer warmth", value: 0 }, // Vata
      { text: "Dislike heat / Prefer cool", value: 1 }, // Pitta
      { text: "Dislike damp / Prefer dry", value: 2 } // Kapha
    ]
  }
];

// Tie-breaker questions for close results
export const tieBreakers = {
  VP: [ // Vata-Pitta tie
    {
      id: "TB_VP_1",
      text: "Food Temperature Preference",
      options: [
        { text: "Strongly prefer hot food and drinks", value: 0 }, // Vata
        { text: "Prefer cold food and drinks", value: 1 } // Pitta
      ]
    },
    {
      id: "TB_VP_2",
      text: "Body Temperature",
      options: [
        { text: "Cold hands and feet often", value: 0 }, // Vata
        { text: "Feel warm, sweat easily", value: 1 } // Pitta
      ]
    },
    {
      id: "TB_VP_3",
      text: "Stress Response",
      options: [
        { text: "Become anxious and worried", value: 0 }, // Vata
        { text: "Become irritable and angry", value: 1 } // Pitta
      ]
    },
    {
      id: "TB_VP_4",
      text: "Physical Stamina",
      options: [
        { text: "Low endurance, tire quickly", value: 0 }, // Vata
        { text: "Good stamina, competitive", value: 1 } // Pitta
      ]
    },
    {
      id: "TB_VP_5",
      text: "Skin Issues",
      options: [
        { text: "Dry skin, rough patches", value: 0 }, // Vata
        { text: "Sensitive skin, rashes, acne", value: 1 } // Pitta
      ]
    }
  ],
  PK: [ // Pitta-Kapha tie
    {
      id: "TB_PK_1",
      text: "Sweat Amount and Odor",
      options: [
        { text: "Profuse sweating, strong odor", value: 1 }, // Pitta
        { text: "Moderate sweating, pleasant odor", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_PK_2",
      text: "Body Weight Changes",
      options: [
        { text: "Maintain weight easily", value: 1 }, // Pitta
        { text: "Gain weight easily", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_PK_3",
      text: "Hunger Tolerance",
      options: [
        { text: "Cannot skip meals, become irritable", value: 1 }, // Pitta
        { text: "Can skip meals comfortably", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_PK_4",
      text: "Leadership Style",
      options: [
        { text: "Natural leader, assertive", value: 1 }, // Pitta
        { text: "Supportive, nurturing role", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_PK_5",
      text: "Morning Energy",
      options: [
        { text: "Wake up alert and ready", value: 1 }, // Pitta
        { text: "Slow to wake, need time", value: 2 } // Kapha
      ]
    }
  ],
  VK: [ // Vata-Kapha tie
    {
      id: "TB_VK_1",
      text: "Friendship Pattern",
      options: [
        { text: "Many acquaintances, changeable", value: 0 }, // Vata
        { text: "Few but lifelong friends", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_VK_2",
      text: "Decision Making",
      options: [
        { text: "Quick, impulsive decisions", value: 0 }, // Vata
        { text: "Slow, deliberate decisions", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_VK_3",
      text: "Energy Pattern Throughout Day",
      options: [
        { text: "Bursts of energy, then fatigue", value: 0 }, // Vata
        { text: "Steady, consistent energy", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_VK_4",
      text: "Joint Characteristics",
      options: [
        { text: "Cracking joints, flexible", value: 0 }, // Vata
        { text: "Strong, well-lubricated joints", value: 2 } // Kapha
      ]
    },
    {
      id: "TB_VK_5",
      text: "Financial Habits",
      options: [
        { text: "Impulsive spender, money comes and goes", value: 0 }, // Vata
        { text: "Good saver, accumulates wealth", value: 2 } // Kapha
      ]
    }
  ]
};

export const doshaInfo = {
  Vata: {
    element: "Air + Space",
    qualities: "Dry, Light, Cold, Rough, Subtle, Mobile",
    characteristics: "Creative, Quick-thinking, Energetic"
  },
  Pitta: {
    element: "Fire + Water",
    qualities: "Hot, Sharp, Light, Liquid, Spreading, Oily",
    characteristics: "Ambitious, Intelligent, Focused"
  },
  Kapha: {
    element: "Water + Earth",
    qualities: "Heavy, Slow, Cool, Oily, Smooth, Dense",
    characteristics: "Calm, Stable, Nurturing"
  }
};
