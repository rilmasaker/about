"use client";

import { useEffect, useMemo, useState } from "react";
import { FlashcardsBackground } from "@/client/flashcards/components/FlashcardsBackground";
import { FlashcardsControlsBar } from "@/client/flashcards/components/FlashcardsControlsBar";
import { Flashcard3D } from "@/client/flashcards/components/Flashcard3D";
import type { Flashcard } from "@/client/flashcards/types/types";
import { loadFlashcardsSchema } from "@/client/flashcards/utils/loadFlashcards";

type SlideDirection = "left" | "right" | null;

const CARDS_PER_RANGE = 50;
const MIN_SWIPE_DISTANCE = 50;

function buildRangeOptions(
  cardsCount: number,
): Array<{ value: number; label: string }> {
  const options: Array<{ value: number; label: string }> = [];

  for (
    let startIndex = 0;
    startIndex < cardsCount;
    startIndex += CARDS_PER_RANGE
  ) {
    const endIndex = Math.min(startIndex + CARDS_PER_RANGE, cardsCount);
    options.push({ value: startIndex, label: `${startIndex + 1}-${endIndex}` });
  }

  return options;
}

export function FlashcardsPage() {
  const flashcardsSchema = useMemo(() => loadFlashcardsSchema(), []);
  const flashcardsItems = flashcardsSchema.items;

  const categories = useMemo(
    () => ["All", ...flashcardsSchema.categoryEnum],
    [flashcardsSchema.categoryEnum],
  );

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [rangeStart, setRangeStart] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<SlideDirection>(null);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchCurrentX, setTouchCurrentX] = useState<number | null>(null);

  const cardsForCategory = useMemo(() => {
    if (selectedCategory === "All") return flashcardsItems;
    return flashcardsItems.filter(
      (card: Flashcard) => card.category === selectedCategory,
    );
  }, [flashcardsItems, selectedCategory]);

  const rangeOptions = useMemo(
    () => buildRangeOptions(cardsForCategory.length),
    [cardsForCategory.length],
  );

  const pagedCards = useMemo(() => {
    const endIndex = rangeStart + CARDS_PER_RANGE;
    return cardsForCategory.slice(rangeStart, endIndex);
  }, [cardsForCategory, rangeStart]);

  useEffect(() => {
    setRangeStart(0);
    setCurrentIndex(0);
    setIsFlipped(false);
    setSlideDirection(null);
  }, [selectedCategory]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSlideDirection(null);
  }, [rangeStart]);

  const currentCard = pagedCards[currentIndex];

  const canGoNext = currentIndex < pagedCards.length - 1;
  const canGoPrevious = currentIndex > 0;

  function goToNextCard() {
    if (!canGoNext) return;

    setSlideDirection("left");
    window.setTimeout(() => {
      setCurrentIndex((previousIndex) => previousIndex + 1);
      setIsFlipped(false);
      setSlideDirection(null);
    }, 300);
  }

  function goToPreviousCard() {
    if (!canGoPrevious) return;

    setSlideDirection("right");
    window.setTimeout(() => {
      setCurrentIndex((previousIndex) => previousIndex - 1);
      setIsFlipped(false);
      setSlideDirection(null);
    }, 300);
  }

  function resetProgress() {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSlideDirection(null);
  }

  function toggleFlip() {
    setIsFlipped((previousValue) => !previousValue);
  }

  function handleTouchStart(clientX: number) {
    setTouchStartX(clientX);
    setTouchCurrentX(null);
  }

  function handleTouchMove(clientX: number) {
    setTouchCurrentX(clientX);
  }

  function handleTouchEnd() {
    if (touchStartX === null || touchCurrentX === null) return;

    const distance = touchStartX - touchCurrentX;
    const isLeftSwipe = distance > MIN_SWIPE_DISTANCE;
    const isRightSwipe = distance < -MIN_SWIPE_DISTANCE;

    if (isLeftSwipe) goToNextCard();
    if (isRightSwipe) goToPreviousCard();
  }

  // keyboard navigation
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const activeElement = document.activeElement;
      const isTypingTarget =
        activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement instanceof HTMLSelectElement;

      if (isTypingTarget) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToNextCard();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPreviousCard();
      }

      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        toggleFlip();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canGoNext, canGoPrevious, touchStartX, touchCurrentX]);

  if (!currentCard) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center">
        <div className="text-cyan-400 text-xl font-mono flashcards-pulse">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      <FlashcardsBackground />

      <div className="max-w-4xl mx-auto p-4 md:p-8 relative z-10">
        <div className="mb-3 sm:mb-4">
          <FlashcardsControlsBar
            currentIndex={currentIndex}
            total={pagedCards.length}
            canGoPrevious={canGoPrevious}
            canGoNext={canGoNext}
            onPrevious={goToPreviousCard}
            onNext={goToNextCard}
            onReset={resetProgress}
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectedCategoryChange={setSelectedCategory}
            rangeStart={rangeStart}
            rangeOptions={rangeOptions}
            onRangeStartChange={setRangeStart}
          />
        </div>

        <Flashcard3D
          card={currentCard}
          isFlipped={isFlipped}
          slideDirection={slideDirection}
          onFlip={toggleFlip}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        />
      </div>
    </div>
  );
}
