/** Editorial hero tiles — image URLs (CDN or `public/`). */
export type HeroJournalItem = {
  src: string;
  category: string;
  title: string;
  /** Stagger on md+ — tall left, offset center & right */
  stagger: "none" | "mid" | "subtle";
};

export const DEFAULT_HERO_JOURNAL: HeroJournalItem[] = [
  {
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80",
    category: "Curation",
    title: "The architecture of attention",
    stagger: "none",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    category: "Strategy",
    title: "Signals that survive the feed",
    stagger: "mid",
  },
  {
    src: "https://images.unsplash.com/photo-1497215728101-856febeba65a?auto=format&fit=crop&w=900&q=80",
    category: "Intelligence",
    title: "When the audience is the product",
    stagger: "subtle",
  },
];
