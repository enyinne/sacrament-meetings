import MeetingForm from "@/components/MeetingForm";
import { updateMeeting } from "@/lib/actions";
import { getMeetingById } from "@/lib/meetings-db";
import { notFound } from "next/navigation";

export const instant = false;

type EditMeetingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMeetingPage({
  params,
}: EditMeetingPageProps) {
  const { id } = await params;
  const meetingId = Number(id);

  if (!Number.isInteger(meetingId) || meetingId <= 0) {
    notFound();
  }

  const meeting = await getMeetingById(meetingId);

  if (!meeting) {
    notFound();
  }

  const updateMeetingWithId = updateMeeting.bind(null, meetingId);

  return (
    <section>
      <h1 className="text-3xl font-bold">Edit Meeting</h1>
      <p className="mt-4 mb-6 text-gray-600">
        Update the details for this sacrament meeting.
      </p>

      <MeetingForm
        action={updateMeetingWithId}
        meeting={meeting}
      />
    </section>
  );
}