import { getStableRandom } from "@/client/flashcards/utils/stableRandom";

const symbols = ["{ }", "< />", "[ ]", "( )", "=>", "==="];

type SymbolPosition = {
  animationDelay: string;
  animationDuration: string;
  left: string;
  top: string;
};

function getSymbolPosition(
  symbol: string,
  symbolIndex: number,
): SymbolPosition {
  const leftPercent = Math.round(
    getStableRandom(`${symbol}-left-${symbolIndex}`) * 100,
  );
  const topPercent = Math.round(
    getStableRandom(`${symbol}-top-${symbolIndex}`) * 100,
  );
  const delaySeconds = Math.round(
    getStableRandom(`${symbol}-delay-${symbolIndex}`) * 5,
  );

  const durationSeconds =
    8 + Math.round(getStableRandom(`${symbol}-duration-${symbolIndex}`) * 4);

  return {
    animationDelay: `${delaySeconds}s`,
    animationDuration: `${durationSeconds}s`,
    left: `${leftPercent}%`,
    top: `${topPercent}%`,
  };
}

export function FlashcardsBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 flashcards-grid-pattern"
        aria-hidden="true"
      />

      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {symbols.map((symbol, symbolIndex) => {
          const position = getSymbolPosition(symbol, symbolIndex);

          return (
            <div
              key={`${symbol}-${symbolIndex}`}
              className="absolute text-cyan-500/20 font-mono text-2xl flashcards-animate-float"
              style={position}
            >
              {symbol}
            </div>
          );
        })}
      </div>
    </div>
  );
}
