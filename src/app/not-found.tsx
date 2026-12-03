import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-32 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-muted">This page could not be found.</p>
      <Link href="/" className="mt-6 inline-block text-accent hover:underline">
        Back home
      </Link>
    </div>
  );
}
