
import Link from "next/link";
import type { SacramentMeeting } from "@/lib/types";
import { deleteMeeting } from "@/lib/actions";

type MeetingCardProps = {
  meeting: SacramentMeeting;
};

export default function MeetingCard({ meeting }: MeetingCardProps) {
  return (
    <article className="rounded-lg border p-5 shadow-sm">
      <h2 className="text-xl font-semibold">
        {meeting.meetingType} Meeting
      </h2>

      <p>Date: {meeting.date}</p>
      <p>Presiding: {meeting.presiding}</p>
      <p>Conducting: {meeting.conducting}</p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Link
          href={`/meetings/${meeting.id}`}
          className="text-blue-600 underline"
        >
          View Meeting Details
        </Link>

        <form action={deleteMeeting}>
          <input type="hidden" name="id" value={meeting.id} />

          <button
            type="submit"
            className="rounded-md bg-red-700 px-4 py-2 text-white hover:bg-red-800"
          >
            Delete Meeting
          </button>
        </form>
      </div>
    </article>
  );
}
