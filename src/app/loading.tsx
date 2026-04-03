export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-[var(--surface)] px-6 py-10">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-12 w-72 rounded-full bg-white/80" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-40 rounded-3xl bg-white/80" />
          <div className="h-40 rounded-3xl bg-white/80" />
          <div className="h-40 rounded-3xl bg-white/80" />
        </div>
        <div className="h-[420px] rounded-3xl bg-white/80" />
      </div>
    </div>
  );
}
