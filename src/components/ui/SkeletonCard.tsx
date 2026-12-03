export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-3xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between">
        <div className="h-6 w-24 rounded-full bg-surface-2" />
        <div className="h-6 w-14 rounded-full bg-surface-2" />
      </div>
      <div className="mt-6 h-7 w-2/3 rounded-lg bg-surface-2" />
      <div className="mt-3 h-4 w-full rounded bg-surface-2" />
      <div className="mt-2 h-4 w-4/5 rounded bg-surface-2" />
      <div className="mt-8 flex items-center justify-between">
        <div className="h-9 w-24 rounded-full bg-surface-2" />
        <div className="h-9 w-28 rounded-full bg-surface-2" />
      </div>
    </div>
  );
}
