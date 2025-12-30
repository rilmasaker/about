import type { Metadata } from "next";
import { FlashcardsPage } from "@/client/flashcards/components/FlashcardsPage";

export const metadata: Metadata = {
  title: "Flashcards | Interview Prep",
  description:
    "Animated flashcards for frontend interview preparation. Filter by category and practice in ranges.",
};

export default function FlashcardsRoutePage() {
  return <FlashcardsPage />;
}
