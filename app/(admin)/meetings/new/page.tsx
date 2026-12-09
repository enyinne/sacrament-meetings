import MeetingForm from "@/components/MeetingForm";
import { createMeeting } from "@/lib/actions";

export default function NewMeetingPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Create New Meeting</h1>
      <p className="mt-4 mb-6 text-gray-600">
        Add the details for a new sacrament meeting.
      </p>

      <MeetingForm action={createMeeting} />
    </section>
  );
}