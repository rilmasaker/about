import { IconButton } from "@/client/ui/components/IconButton";
import { Text } from "@/client/ui/components/Text";
import { FiRotateCcw } from "react-icons/fi";

type FlashcardsProgressProps = {
  currentIndex: number;
  onReset: () => void;
  total: number;
};

export function FlashcardsProgress(props: FlashcardsProgressProps) {
  const { currentIndex, onReset, total } = props;

  return (
    <div className="text-center">
      <div
        className="
          inline-flex items-center
          gap-2 sm:gap-3
          bg-slate-900/80 backdrop-blur-xl
          border border-cyan-500/30
          rounded-full
          px-3 py-1.5 sm:px-5 sm:py-2
          shadow-md sm:shadow-lg shadow-cyan-500/10
        "
      >
        <Text
          as="span"
          variant="label"
          className="text-cyan-400 font-mono font-semibold text-xs sm:text-sm"
          aria-live="polite"
        >
          {currentIndex + 1} / {total}
        </Text>

        <IconButton
          aria-label="Zresetuj postęp"
          icon={
            <FiRotateCcw
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400"
              aria-hidden="true"
            />
          }
          onClick={onReset}
          size="sm"
          variant="ghost"
          className="
            group
            rounded-full
            p-1.5 sm:p-2
            hover:bg-cyan-500/10
            transition-colors
            focus-visible:ring-cyan-400/70
          "
        />
      </div>
    </div>
  );
}
