export type Review = {
  name: string;
  /** Reviewer's headline, shortened. */
  title?: string;
  /** How the reviewer knows Hammad. */
  relationship: string;
  date?: string;
  source?: "LinkedIn";
  /** Star rating out of 5, where the reviewer gave one. */
  rating?: number;
  /** The reviewer's own words, one entry per paragraph. Do not edit or paraphrase. */
  quote: string[];
};

export const reviews: Review[] = [
  {
    name: "Richard Betson",
    title: "Head of Data & AI · National Grid ET · CTO Power Migrate",
    relationship: "Worked on the same team",
    date: "Nov 2026",
    source: "LinkedIn",
    quote: [
      "Hammad has worked on a number of projects with me, he is extremely capable, highly adaptable, aimable, thorough and conscientious,",
      "He is very well informed across the board with data & AI, works independently with minimal instruction, he understands up to the minute concepts and working practices, he will undoubtedly make a success of the field.",
      "I hope to continue working with him and would recommend him for any job.",
    ],
  },
  {
    name: "Qadeer Haider",
    title: "Applied Machine Learning Engineer @ ML1",
    relationship: "Client",
    date: "Dec 2025",
    source: "LinkedIn",
    quote: [
      "I had the pleasure of working with Hammad as a client. With my own experience in ML and AI, I can confidently say that the work I assigned to Hammad was completed excellently, delivering very good results. He is knowledgeable, professional, and explains complex concepts clearly, making the collaboration smooth and highly valuable.",
    ],
  },
  {
    name: "abdulrahmanj16",
    title: "United Arab Emirates",
    relationship: "Client",
    rating: 5,
    quote: [
      "I prefer working with Hammad Farooq for data science projects; he is highly skilled, responsive, and delivers excellent results. I would definitely hire him again and strongly recommend his services.",
    ],
  },
  {
    name: "Moazzim Ali Bhatti",
    title: "Senior AI Consultant at G2i",
    relationship: "Senior colleague",
    date: "Sep 2026",
    source: "LinkedIn",
    quote: [
      "Hammad is a highly skilled and dependable developer. His problem-solving ability, clean code, and consistent delivery make him a strong asset to any team. I had excellent experience working with him.",
    ],
  },
  {
    name: "Ozan Möhürcü",
    title: "Data Scientist & Forward Deployed Engineer · 2x Kaggle Grandmaster",
    relationship: "Worked on the same team",
    date: "Dec 2025",
    source: "LinkedIn",
    quote: [
      "During my time working with Hammad, I witnessed firsthand his passion for not just analyzing data, but generating real business value from it. His commitment to being available 'in the same time' incredibly increased the speed and efficiency of our communication on projects. His ability to transform complex datasets into meaningful insights is a huge asset for any team.",
      "Hammad's enthusiasm for not only keeping up with current developments in the AI and Machine Learning world, but also translating them into practical solutions, sets him apart. With his open-minded approach to continuous learning and solution-oriented philosophy, I wholeheartedly recommend him to any organization aiming for data-driven growth.",
    ],
  },
  {
    name: "Eric Mo",
    relationship: "Client",
    quote: [
      "I hired Hammad to search and apply for jobs. He takes feedback well and works very quickly. I would recommend him to do any project and am going to continue working with him to search and complete more job applications.",
    ],
  },
];
