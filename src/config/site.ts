export const marketingNav = [
  { label: "Product", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const roles = ["PM", "Product Designer", "Growth", "SDR", "Ops", "AI Engineer", "Frontend"];

export const difficulties = ["Easy", "Standard", "Hard"];

export const timeLimits = [20, 30, 45];

export const pricingPlans = [
  {
    name: "Starter",
    price: 79,
    quota: 5,
    description: "Launch fast with magic-link access and AI tasks.",
    features: [
      "5 candidates / month",
      "Email summaries",
      "SpikyScore badge",
      "Community templates",
    ],
  },
  {
    name: "Growth",
    price: 149,
    quota: 15,
    highlight: true,
    description: "Unlock recruiter dashboard analytics and Stripe billing.",
    features: [
      "15 candidates / month",
      "Radar analytics",
      "Slack alerts",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    price: 299,
    quota: 50,
    description: "For global hiring pods needing exports and API access.",
    features: [
      "50 candidates / month",
      "Advanced permissions",
      "Custom AI seeds",
      "Dedicated CSM",
    ],
  },
];

export const featureHighlights = [
  {
    title: "Real work simulations",
    description: "prompt GPT-5.1 to craft contextual, role-based tasks.",
  },
  {
    title: "SpikyScore radar",
    description: "Score every candidate across the eight operator signals.",
  },
  {
    title: "Candidate workbench",
    description: "Timer, autosave, attachments, and code-friendly editor.",
  },
  {
    title: "Recruiter cockpit",
    description: "Sortable tables, CSV export, and Slack-ready summaries.",
  },
];
