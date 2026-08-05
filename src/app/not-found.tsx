import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center min-h-[60vh]">
      <h2 className="text-4xl font-bold text-neutral-900">404 - Page Not Found</h2>
      <p className="mt-2 text-neutral-600">
        Could not find the requested page or resource.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-neutral-900 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
