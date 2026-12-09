import type { Metadata } from "next";
import { authenticate } from "./actions";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to manage Whitesand Ward sacrament meetings.",
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Admin Sign In</h1>
      <p className="mb-8 text-gray-600">
        Sign in to manage sacrament meetings.
      </p>

      {params.error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
          Invalid email or password. Please try again.
        </p>
      )}

      <form action={authenticate} className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-1 block font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded border px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded border px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
