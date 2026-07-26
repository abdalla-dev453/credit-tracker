import { useAuthStore } from "../../stores/authStore";

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div>
      <h1 className="text-2xl text-primary-dark">Welcome, {user?.first_name}</h1>
      <p className="mt-1 text-sm text-ink/60">
        Your CE progress, upcoming deadlines, and compliance status will live here.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-primary-light bg-white p-6">
          <p className="text-xs uppercase tracking-wide text-ink/50">Hours completed</p>
          <p className="mt-2 text-3xl text-primary-dark">—</p>
          <p className="mt-1 text-xs text-ink/40">Wire up compliance API</p>
        </div>
        <div className="rounded-lg border border-primary-light bg-white p-6">
          <p className="text-xs uppercase tracking-wide text-ink/50">Next deadline</p>
          <p className="mt-2 text-3xl text-primary-dark">—</p>
          <p className="mt-1 text-xs text-ink/40">Wire up licenses API</p>
        </div>
        <div className="rounded-lg border border-primary-light bg-white p-6">
          <p className="text-xs uppercase tracking-wide text-ink/50">Compliance status</p>
          <p className="mt-2 text-3xl text-primary-dark">—</p>
          <p className="mt-1 text-xs text-ink/40">Wire up compliance API</p>
        </div>
      </div>
    </div>
  );
}