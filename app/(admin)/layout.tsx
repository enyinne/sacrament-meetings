import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Signed in as {session.user.email}
        </p>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button
            type="submit"
            className="rounded bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
          >
            Sign Out
          </button>
        </form>
      </div>

      {children}
    </div>
  );
}
