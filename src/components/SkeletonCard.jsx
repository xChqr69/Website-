export default function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-soft">
      <div className="h-36 rounded-xl bg-[linear-gradient(110deg,#f5f5f5,45%,#e5e5e5,55%,#f5f5f5)] bg-[length:200%_100%] animate-shimmer" />
      <div className="mt-4 h-4 w-3/4 rounded bg-[linear-gradient(110deg,#f5f5f5,45%,#e5e5e5,55%,#f5f5f5)] bg-[length:200%_100%] animate-shimmer" />
      <div className="mt-3 h-3 w-1/3 rounded bg-[linear-gradient(110deg,#f5f5f5,45%,#e5e5e5,55%,#f5f5f5)] bg-[length:200%_100%] animate-shimmer" />
      <div className="mt-5 h-10 rounded-xl bg-[linear-gradient(110deg,#f5f5f5,45%,#e5e5e5,55%,#f5f5f5)] bg-[length:200%_100%] animate-shimmer" />
    </div>
  );
}
