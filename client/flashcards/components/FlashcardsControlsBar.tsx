import { IconButton } from "@/client/ui/components/IconButton";
import { Text } from "@/client/ui/components/Text";
import { cn } from "@/client/ui/utils/cn";
import {
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiRotateCcw,
  FiZap,
} from "react-icons/fi";

type RangeOption = { value: number; label: string };

type FlashcardsControlsBarProps = {
  currentIndex: number;
  total: number;

  canGoPrevious: boolean;
  canGoNext: boolean;

  onPrevious: () => void;
  onNext: () => void;
  onReset: () => void;

  categories: string[];
  selectedCategory: string;
  onSelectedCategoryChange: (nextCategory: string) => void;

  rangeStart: number;
  rangeOptions: RangeOption[];
  onRangeStartChange: (nextRangeStart: number) => void;
};

export function FlashcardsControlsBar(props: FlashcardsControlsBarProps) {
  const {
    canGoNext,
    canGoPrevious,
    categories,
    currentIndex,
    onNext,
    onPrevious,
    onRangeStartChange,
    onReset,
    onSelectedCategoryChange,
    rangeOptions,
    rangeStart,
    selectedCategory,
    total,
  } = props;

  return (
    <section
      className="
        bg-slate-900/70 backdrop-blur-xl border border-cyan-500/25
        rounded-2xl
        p-2 sm:p-3
        shadow-md shadow-cyan-500/10
      "
      aria-label="Sterowanie fiszkami"
    >
      <div className="flex items-center gap-2">
        <IconButton
          aria-label="Poprzednia fiszka"
          disabled={!canGoPrevious}
          icon={
            <FiChevronLeft
              className="h-5 w-5 text-cyan-400"
              aria-hidden="true"
            />
          }
          onClick={onPrevious}
          size="sm"
          variant="ghost"
          className={cn(
            "rounded-xl border border-cyan-500/25 bg-slate-900/60 transition-all",
            "focus-visible:ring-cyan-400/70",
            !canGoPrevious
              ? "opacity-30 cursor-not-allowed"
              : "hover:border-cyan-400 hover:bg-slate-900/80",
          )}
        />

        {/* ŚRODEK: postęp + filtry */}
        <div className="min-w-0 flex-1 flex flex-col gap-1.5 sm:gap-2">
          {/* pasek postępu */}
          <div className="flex items-center justify-between gap-2">
            <div
              className="
                inline-flex items-center gap-1.5
                rounded-full border border-cyan-500/25 bg-slate-900/60
                px-2.5 py-1 sm:px-3 sm:py-1.5
                min-w-0
              "
              aria-label="Postęp fiszek"
            >
              <Text
                as="span"
                variant="caption"
                tone="accent"
                className="text-cyan-400! font-mono font-semibold leading-none whitespace-nowrap"
              >
                {currentIndex + 1} / {total}
              </Text>

              <IconButton
                aria-label="Zresetuj postęp"
                icon={
                  <FiRotateCcw
                    className="h-4 w-4 text-cyan-400"
                    aria-hidden="true"
                  />
                }
                onClick={onReset}
                size="sm"
                variant="ghost"
                className={cn(
                  "h-7 w-7 rounded-full p-0 hover:bg-cyan-500/10 transition-colors",
                  "focus-visible:ring-cyan-400/70",
                )}
              />
            </div>

            <Text
              as="p"
              variant="caption"
              tone="muted"
              className="hidden md:block font-mono truncate"
            >
              Przesuń / kliknij • Strzałki • Spacja odwraca
            </Text>
          </div>

          {/* filtry */}
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            <div className="min-w-0">
              <label className="sr-only" htmlFor="flashcards-category-select">
                Kategoria
              </label>

              <div className="relative">
                <FiCode
                  className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-cyan-400/70"
                  aria-hidden="true"
                />

                <select
                  id="flashcards-category-select"
                  value={selectedCategory}
                  onChange={(event) =>
                    onSelectedCategoryChange(event.target.value)
                  }
                  className="
                    flashcards-select w-full
                    bg-slate-800/70 text-slate-200
                    border border-cyan-500/25 rounded-lg
                    pl-7 pr-2
                    py-1.5 sm:py-2
                    text-[11px] sm:text-xs
                    focus:outline-none focus:border-cyan-400
                    font-mono
                    truncate
                  "
                  aria-label="Wybierz kategorię"
                >
                  {categories.map((categoryOption) => (
                    <option key={categoryOption} value={categoryOption}>
                      {categoryOption}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="min-w-0">
              <label className="sr-only" htmlFor="flashcards-range-select">
                Zakres
              </label>

              <div className="relative">
                <FiZap
                  className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-cyan-400/70"
                  aria-hidden="true"
                />

                <select
                  id="flashcards-range-select"
                  value={rangeStart}
                  onChange={(event) =>
                    onRangeStartChange(Number(event.target.value))
                  }
                  className="
                    flashcards-select w-full
                    bg-slate-800/70 text-slate-200
                    border border-cyan-500/25 rounded-lg
                    pl-7 pr-2
                    py-1.5 sm:py-2
                    text-[11px] sm:text-xs
                    focus:outline-none focus:border-cyan-400
                    font-mono
                    truncate
                  "
                  aria-label="Wybierz zakres"
                >
                  {rangeOptions.map((rangeOption) => (
                    <option key={rangeOption.value} value={rangeOption.value}>
                      {rangeOption.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <IconButton
          aria-label="Następna fiszka"
          disabled={!canGoNext}
          icon={
            <FiChevronRight
              className="h-5 w-5 text-cyan-400"
              aria-hidden="true"
            />
          }
          onClick={onNext}
          size="sm"
          variant="ghost"
          className={cn(
            "rounded-xl border border-cyan-500/25 bg-slate-900/60 transition-all",
            "focus-visible:ring-cyan-400/70",
            !canGoNext
              ? "opacity-30 cursor-not-allowed"
              : "hover:border-cyan-400 hover:bg-slate-900/80",
          )}
        />
      </div>
    </section>
  );
}
