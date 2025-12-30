export type FlashcardAria = {
  label?: string;
  description?: string;
};

export type FlashcardSeo = {
  keywords?: string[];
};

export type Flashcard = {
  id: string;
  question: string;
  answer: string;
  category: string;
  aria?: FlashcardAria;
  seo?: FlashcardSeo;
  sources?: string[];
};

export type FlashcardsSchema = {
  schemaVersion: string;
  categoryEnum: string[];
  items: Flashcard[];
};
