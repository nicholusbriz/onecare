import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-muted mt-3">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="inline-block mt-6 bg-navy text-white font-semibold px-6 py-3 rounded hover:bg-navy-dark">
        Back to home
      </Link>
    </div>
  );
}
