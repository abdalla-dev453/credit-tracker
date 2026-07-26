import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <h1 className="text-3xl text-primary-dark">Page not found</h1>
      <p className="mt-2 text-sm text-ink/60">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to="/dashboard" className="mt-6 text-sm font-medium text-primary-dark underline">
        Back to dashboard
      </Link>
    </div>
  );
}