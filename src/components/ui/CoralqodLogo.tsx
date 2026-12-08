import type { CSSProperties } from 'react';

export function CoralqodCMark({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 41 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 35.8 11.4 A 18 18 0 1 0 35.8 34.6"
        stroke="#F0674A"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoralqodQMark({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="27 0 57 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="50"
        cy="23"
        r="18"
        stroke="#F0674A"
        strokeWidth="9"
      />
      <circle
        cx="58.5"
        cy="31"
        r="2.6"
        stroke="#F0674A"
        strokeWidth="2"
      />
      <line
        x1="60.4"
        y1="32.9"
        x2="72.2"
        y2="44.7"
        stroke="#F0674A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle
        cx="74.6"
        cy="47.1"
        r="3.4"
        stroke="#F0674A"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function CoralqodMark({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 84 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left C arc interlocking into the Q ring */}
      <path
        d="M 35.8 11.4 A 18 18 0 1 0 35.8 34.6"
        stroke="#F0674A"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Right Q ring */}
      <circle
        cx="50"
        cy="23"
        r="18"
        stroke="#F0674A"
        strokeWidth="9"
      />
      {/* Q circuit-node tail */}
      <circle
        cx="58.5"
        cy="31"
        r="2.6"
        stroke="#F0674A"
        strokeWidth="2"
      />
      <line
        x1="60.4"
        y1="32.9"
        x2="72.2"
        y2="44.7"
        stroke="#F0674A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle
        cx="74.6"
        cy="47.1"
        r="3.4"
        stroke="#F0674A"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function CoralqodLogo({
  showSubtitle = false,
  markClassName = 'h-7 w-auto',
  textClassName = 'text-lg',
  wordClassName = 'text-fg',
  layout = 'horizontal',
  expandOnHover = false,
}: {
  showSubtitle?: boolean;
  markClassName?: string;
  textClassName?: string;
  wordClassName?: string;
  layout?: 'horizontal' | 'stacked';
  expandOnHover?: boolean;
}) {
  if (expandOnHover) {
    return (
      <span className="inline-flex items-center">
        <span className="sr-only">CoralQod</span>
        <span
          aria-hidden="true"
          className={`inline-flex items-end whitespace-nowrap font-display font-extrabold leading-none tracking-tight ${wordClassName} ${textClassName}`}
          style={{ '--cq-mark-h': '1.65rem' } as CSSProperties}
        >
          <CoralqodCMark className="h-[var(--cq-mark-h)] w-auto shrink-0" />
          <span className="cq-part-oral inline-flex items-baseline pb-[0.24rem] text-[1.22rem] leading-none">
            <i className="cq-ext" style={{ '--n': 0 } as CSSProperties}>o</i>
            <i className="cq-ext" style={{ '--n': 1 } as CSSProperties}>r</i>
            <i className="cq-ext" style={{ '--n': 2 } as CSSProperties}>a</i>
            <i className="cq-ext" style={{ '--n': 3 } as CSSProperties}>l</i>
          </span>
          <CoralqodQMark className="cq-mark-q h-[var(--cq-mark-h)] w-auto shrink-0" />
          <span className="cq-part-od inline-flex items-baseline pb-[0.24rem] text-[1.22rem] leading-none">
            <i className="cq-ext" style={{ '--n': 4 } as CSSProperties}>o</i>
            <i className="cq-ext" style={{ '--n': 5 } as CSSProperties}>d</i>
          </span>
        </span>
      </span>
    );
  }

  const wordmark = (
    <span className={`font-display font-extrabold tracking-tight ${wordClassName} ${textClassName}`}>
      CoralQod
    </span>
  );

  if (layout === 'stacked') {
    return (
      <span className="inline-flex flex-col items-start gap-2">
        <CoralqodMark className={markClassName} />
        <span className="flex flex-col leading-none">
          {wordmark}
          {showSubtitle && (
            <span className="mt-1.5 font-mono text-xs tracking-[0.22em] text-muted">
              SOFTWARE SOLUTIONS
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <CoralqodMark className={markClassName} />
      <span className="flex flex-col leading-none">
        {wordmark}
        {showSubtitle && (
          <span className="mt-0.5 font-mono text-xs tracking-[0.2em] text-muted">
            SOFTWARE SOLUTIONS
          </span>
        )}
      </span>
    </span>
  );
}
