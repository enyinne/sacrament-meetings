
"use client";

import Link from "next/link";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function MeetingsError({
  error,
  reset,
}: ErrorPageProps) {
  return (
    <section className="mx-auto max-w-2xl py-16 text-center">
      <h2 className="text-3xl font-bold text-gray-900">
        Something Went Wrong
      </h2>

      <p className="mt-4 text-gray-600">
        We could not complete your request. Please try again.
      </p>

      {error.digest && (
        <p className="mt-2 text-sm text-gray-500">
          Error reference: {error.digest}
        </p>
      )}

      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={reset}
          className="rounded-md bg-green-800 px-5 py-3 text-white hover:bg-green-900"
        >
          Try Again
        </button>

        <Link
          href="/meetings"
          className="rounded-md border px-5 py-3 text-gray-700 hover:bg-gray-100"
        >
          Back to Meetings
        </Link>
      </div>
    </section>
  );
}
