import Image from "next/image";

export default function DashboardLoader() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Preparing property workspace"
      className="grid min-h-screen place-items-center bg-[var(--st-soft-surface)] px-5"
    >
      <div className="w-full max-w-lg text-center">
        <div className="relative mx-auto mb-6 inline-block">
          <span
            className="absolute inset-0 animate-pulse rounded-full bg-[var(--st-volt-citron)]/40 blur-2xl"
            aria-hidden="true"
          />
          <Image
            src="/brand/still-horizontal-reverse.svg"
            alt="Zain's Serenity"
            width={360}
            height={90}
            unoptimized
            className="relative h-auto w-full max-w-[320px]"
          />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--st-clay-coral)]">
          Still / Property operations
        </p>

        <h1 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.04em] text-[var(--st-forest-ink)] sm:text-3xl">
          A calmer way to take care of every stay.
        </h1>

        <p className="mt-3 text-sm text-[var(--st-muted-ink)]">
          Preparing your private workspace…
        </p>

        <div
          className="mx-auto mt-6 h-1 w-56 overflow-hidden rounded-full bg-[var(--st-paper-muted)]"
          aria-hidden="true"
        >
          <span className="block h-full w-1/2 animate-[still-loading_1.4s_ease-in-out_infinite] rounded-full bg-[var(--st-forest-ink)]" />
        </div>

        <span className="sr-only">Loading dashboard, please wait…</span>
      </div>

      {/* Keyframes for the loading bar — injected once via inline style */}
      <style>{`
        @keyframes still-loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        @media (prefers-reduced-motion: reduce) {
          [class*="animate-[still-loading"] {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}