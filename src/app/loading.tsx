import { SkeletonCard } from '@/components/ui/SkeletonCard';

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-4 w-40 animate-pulse rounded-full bg-surface-2" />
      <div className="mt-4 h-12 w-2/3 animate-pulse rounded-2xl bg-surface-2" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}
