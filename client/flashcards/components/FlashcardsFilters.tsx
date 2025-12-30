import { Text } from "@/client/ui/components/Text";
import { FiCode, FiZap } from "react-icons/fi";

type RangeOption = { label: string; value: number };

type FlashcardsFiltersProps = {
  categories: string[];
  onRangeStartChange: (nextRangeStart: number) => void;
  onSelectedCategoryChange: (nextCategory: string) => void;
  rangeOptions: RangeOption[];
  rangeStart: number;
  selectedCategory: string;
};

export function FlashcardsFilters(props: FlashcardsFiltersProps) {
  const {
    categories,
    onRangeStartChange,
    onSelectedCategoryChange,
    rangeOptions,
    rangeStart,
    selectedCategory,
  } = props;

  return (
    <section
      className="
        bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30
        rounded-2xl
        p-3 sm:p-4 md:p-6
        shadow-xl md:shadow-2xl shadow-cyan-500/10
      "
      aria-label="Filtry fiszek"
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-2 md:gap-6">
        <div className="min-w-0">
          <label
            htmlFor="flashcards-filters-category"
            className="flex text-cyan-400 font-mono font-semibold mb-1.5 sm:mb-2 items-center gap-2 text-[11px] sm:text-sm"
          >
            <FiCode className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <Text as="span" variant="label" className="text-inherit">
              Kategoria
            </Text>
          </label>

          <select
            id="flashcards-filters-category"
            value={selectedCategory}
            onChange={(event) => onSelectedCategoryChange(event.target.value)}
            className="
              flashcards-select w-full
              bg-slate-800 text-slate-200
              border border-cyan-500/30 rounded-lg
              px-2.5 py-2 sm:px-4 sm:py-3
              text-xs sm:text-sm
              focus:outline-none focus:border-cyan-400
              font-mono transition-all
            "
            aria-label="Wybierz kategorię fiszek"
          >
            {categories.map((categoryOption) => (
              <option key={categoryOption} value={categoryOption}>
                {categoryOption}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="flashcards-filters-range"
            className=" text-cyan-400 font-mono font-semibold mb-1.5 sm:mb-2 flex items-center gap-2 text-[11px] sm:text-sm"
          >
            <FiZap className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <Text as="span" variant="label" className="text-inherit">
              Zakres
            </Text>
          </label>

          <select
            id="flashcards-filters-range"
            value={rangeStart}
            onChange={(event) => onRangeStartChange(Number(event.target.value))}
            className="
              flashcards-select w-full
              bg-slate-800 text-slate-200
              border border-cyan-500/30 rounded-lg
              px-2.5 py-2 sm:px-4 sm:py-3
              text-xs sm:text-sm
              focus:outline-none focus:border-cyan-400
              font-mono transition-all
            "
            aria-label="Wybierz zakres pytań"
          >
            {rangeOptions.map((rangeOption) => (
              <option key={rangeOption.value} value={rangeOption.value}>
                {rangeOption.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
