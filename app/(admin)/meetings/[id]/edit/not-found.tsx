import Link from "next/link";

export default function MeetingNotFound() {
  return (
    <section className="mx-auto max-w-2xl py-16 text-center">
      <h1 className="text-3xl font-bold text-gray-900">
        Meeting Not Found
      </h1>

      <p className="mt-4 text-gray-600">
        Sorry, we could not find the meeting you are trying to edit.
        It may have been deleted or the meeting ID may be incorrect.
      </p>

      <Link
        href="/meetings"
        className="mt-6 inline-block rounded-md bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900"
      >
        Return to Meetings
      </Link>
    </section>
  );
}