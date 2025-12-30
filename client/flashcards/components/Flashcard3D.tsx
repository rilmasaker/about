import { Text } from "@/client/ui/components/Text";
import { cn } from "@/client/ui/utils/cn";
import { Flashcard } from "@/client/flashcards/types/types";

type SlideDirection = "left" | "right" | null;

type Flashcard3DProps = {
  card: Flashcard;
  isFlipped: boolean;
  slideDirection: SlideDirection;
  onFlip: () => void;

  onTouchStart: (clientX: number) => void;
  onTouchMove: (clientX: number) => void;
  onTouchEnd: () => void;
};

export function Flashcard3D(props: Flashcard3DProps) {
  const {
    card,
    isFlipped,
    slideDirection,
    onFlip,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  } = props;

  const cardAriaLabel = card.aria?.label ?? `Fiszka: ${card.category}`;
  const cardAriaDescription = card.aria?.description;
  const descriptionId = `flashcards-card-desc-${card.id}`;

  const slideClassName =
    slideDirection === "left"
      ? "translate-x-full opacity-0"
      : slideDirection === "right"
        ? "-translate-x-full opacity-0"
        : undefined;

  return (
    <div className="flashcards-perspective mb-8">
      <div
        className={cn("relative transition-all duration-300", slideClassName)}
        onTouchStart={(event) =>
          onTouchStart(event.targetTouches[0]?.clientX ?? 0)
        }
        onTouchMove={(event) =>
          onTouchMove(event.targetTouches[0]?.clientX ?? 0)
        }
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={onFlip}
          className={cn(
            "relative w-full h-96 md:h-125 cursor-pointer transition-transform duration-700",
            "flashcards-preserve-3d rounded-3xl",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70",
            isFlipped ? "flashcards-rotate-y-180" : undefined,
          )}
          aria-label={cardAriaLabel}
          aria-describedby={cardAriaDescription ? descriptionId : undefined}
        >
          {cardAriaDescription ? (
            <span id={descriptionId} className="sr-only">
              {cardAriaDescription}
            </span>
          ) : null}

          {/* FRONT */}
          <span
            className="
              absolute inset-0 flashcards-backface-hidden
              bg-linear-to-br from-slate-900 via-blue-950 to-slate-900
              border-2 border-cyan-500/50 rounded-3xl shadow-2xl shadow-cyan-500/20
              p-5 sm:p-6 md:p-8
              flex flex-col items-center justify-center
              overflow-hidden
            "
          >
            {/* glow */}
            <span
              className="absolute top-0 left-0 w-20 h-20 bg-cyan-500/10 blur-2xl rounded-full"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-0 right-0 w-20 h-20 bg-purple-500/10 blur-2xl rounded-full"
              aria-hidden="true"
            />

            <span className="text-[10px] sm:text-xs font-mono font-bold text-cyan-400 mb-4 sm:mb-6 px-3 sm:px-4 py-1.5 sm:py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
              {card.category}
            </span>

            <Text
              as="span"
              variant="h3"
              align="center"
              className="text-slate-100 px-2 sm:px-4 md:px-6 mb-2 sm:mb-3 leading-relaxed"
            >
              {card.question}
            </Text>

            <Text
              as="span"
              variant="caption"
              tone="muted"
              align="center"
              className="mt-2"
            >
              Kliknij, aby zobaczyć odpowiedź
            </Text>
          </span>

          {/* BACK */}
          <span
            className="
              absolute inset-0 flashcards-backface-hidden
              bg-linear-to-br from-blue-900 via-purple-900 to-slate-900
              border-2 border-purple-500/50 rounded-3xl shadow-2xl shadow-purple-500/20
              p-5 sm:p-6 md:p-8
              flex flex-col items-stretch justify-start
              overflow-hidden
            "
            style={{ transform: "rotateY(180deg)" }}
          >
            {/* glow */}
            <span
              className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 blur-2xl rounded-full"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-0 left-0 w-20 h-20 bg-blue-500/10 blur-2xl rounded-full"
              aria-hidden="true"
            />

            <div className="flex items-center justify-center mb-3 sm:mb-4">
              <span className="text-[10px] sm:text-xs font-mono font-bold text-purple-200 mb-0 px-3 sm:px-4 py-1.5 sm:py-2 bg-purple-500/10 border border-purple-500/30 rounded-full">
                ODPOWIEDŹ
              </span>
            </div>

            {/* SCROLL AREA */}
            <div
              className="min-h-0 flex-1 overflow-y-auto px-1 sm:px-2"
              style={{ WebkitOverflowScrolling: "touch" }}
              aria-label="Treść odpowiedzi"
            >
              <Text
                as="p"
                variant="subtitle"
                align="center"
                className="text-slate-100 leading-relaxed"
              >
                {card.answer}
              </Text>

              {card.seo?.keywords?.length ? (
                <div
                  className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-2"
                  aria-label="Słowa kluczowe"
                >
                  {card.seo.keywords.slice(0, 8).map((keyword) => (
                    <span
                      key={keyword}
                      className="text-[10px] sm:text-xs font-mono text-slate-200/90 bg-white/5 border border-white/10 rounded-full px-3 py-1"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              ) : null}

              {card.sources?.length ? (
                <div className="mt-4 sm:mt-6 text-[10px] sm:text-xs font-mono text-slate-200/70">
                  <div className="mb-2 text-slate-200/80">Źródła:</div>
                  <div className="space-y-1">
                    {card.sources.slice(0, 3).map((sourceUrl) => (
                      <div key={sourceUrl}>
                        <a
                          className="underline underline-offset-4 hover:text-slate-100 transition-colors break-all"
                          href={sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {sourceUrl}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="h-2 sm:h-3" />
            </div>
          </span>
        </button>
      </div>
    </div>
  );
}
