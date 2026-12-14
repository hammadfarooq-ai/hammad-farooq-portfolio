export type Achievement = {
  id: string;
  kicker: string;
  title: string;
  metric?: { value: string; label: string };
  body: string;
  date?: string;
  image?: { src: string; alt: string; width: number; height: number };
  links?: { label: string; href: string }[];
};

export const achievements: Achievement[] = [
  {
    id: "speaker",
    kicker: "Invited speaker",
    title: "AI Technologies Summer School 2026",
    metric: { value: "1,335", label: "participants from 60 countries" },
    body: "Lectured on building real-world AI applications with LLMs and RAG at the VI Summer School “Artificial Intelligence Technologies”, hosted by Ivan Franko National University of Lviv, Ukraine — one of 70 speakers from 21 countries. Received a Certificate of Gratitude.",
    date: "2026",
    image: {
      src: "/certificates/speaker-ai-technologies-2026.webp",
      alt: "Certificate of Gratitude to Muhammad Hammad Farooq for speaking at the VI Summer School Artificial Intelligence Technologies, Ivan Franko National University of Lviv",
      width: 1400,
      height: 990,
    },
    links: [{ label: "View certificate", href: "/certificates/speaker-ai-technologies-2026.webp" }],
  },
  {
    id: "kaggle-silver",
    kicker: "Kaggle silver medal",
    title: "Deep Past Challenge — Akkadian to English",
    metric: { value: "32 / 2,673", label: "teams worldwide" },
    body: "Placed 32nd of 2,673 teams by fine-tuning ByT5 transformer models for a low-resource ancient language — owning data cleaning, tokenisation, training, tuning and evaluation.",
    date: "Mar 2026",
    image: {
      src: "/certificates/kaggle-silver-deep-past.webp",
      alt: "Kaggle certificate of achievement: Hammad Farooq placed 32nd of 2,673 teams, competition silver medalist, Deep Past Challenge",
      width: 1400,
      height: 990,
    },
    links: [{ label: "View certificate", href: "/certificates/kaggle-silver-deep-past.pdf" }],
  },
  {
    id: "kaggle-rainfall",
    kicker: "Kaggle top 10",
    title: "Rainfall Probability Prediction Challenge",
    metric: { value: "5th / 79", label: "private ROC AUC 0.9033" },
    body: "Predicted rain from daily weather measurements with a classical model stack combined with TabPFN and TabICL.",
    links: [{ label: "View code", href: "https://github.com/hammadfarooq-ai/rainfall-probability-prediction-kaggle" }],
  },
  {
    id: "lablab",
    kicker: "Hackathons",
    title: "LabLab.ai — Raise Your Hack",
    body: "Built working AI solutions under tight time and resource limits in LabLab.ai hackathons, including Raise Your Hack.",
  },
];
