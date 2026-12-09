
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";

import {
  addMeeting,
  updateMeeting as updateMeetingInDb,
  deleteMeeting as deleteMeetingFromDb,
} from "./meetings-db";

const meetingSchema = z.object({
  date: z.string().min(1, "Please select a meeting date."),
  meetingType: z.enum(["testimony", "regular", "stake", "general"], {
    error: "Please select a meeting type.",
  }),
  presiding: z.string().trim().min(1, "Presiding is required."),
  conducting: z.string().trim().min(1, "Conducting is required."),

  announcements: z.string(),
  openingHymnNumber: z.coerce.number().int().positive("Enter a valid hymn number."),
  openingHymnTitle: z.string().trim().min(1, "Opening hymn title is required."),
  openingPrayer: z.string().trim().min(1, "Opening prayer is required."),

  wardBusiness: z.string(),
  stakeBusiness: z.boolean(),

  sacramentHymnNumber: z.coerce.number().int().positive("Enter a valid hymn number."),
  sacramentHymnTitle: z.string().trim().min(1, "Sacrament hymn title is required."),

  speakers: z.string(),

  closingHymnNumber: z.coerce.number().int().positive("Enter a valid hymn number."),
  closingHymnTitle: z.string().trim().min(1, "Closing hymn title is required."),
  closingPrayer: z.string().trim().min(1, "Closing prayer is required."),
}).superRefine((data, ctx) => {
  const speakerLines = data.speakers
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  speakerLines.forEach((line, index) => {
    const parts = line.split("|").map((part) => part.trim());

    if (
      parts.length !== 3 ||
      !parts[0] ||
      !parts[1] ||
      !["speaker", "musical-number"].includes(parts[2])
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["speakers"],
        message: `Line ${index + 1} must contain a name, topic, and type separated by |.`,
      });
    }
  });
});

export type MeetingFormState = {
  message: string;
  errors?: Record<string, string[] | undefined>;
};

function getMeetingFormData(formData: FormData) {
  return {
    date: formData.get("date"),
    meetingType: formData.get("meetingType"),
    presiding: formData.get("presiding"),
    conducting: formData.get("conducting"),
    announcements: formData.get("announcements") ?? "",
    openingHymnNumber: formData.get("openingHymnNumber"),
    openingHymnTitle: formData.get("openingHymnTitle"),
    openingPrayer: formData.get("openingPrayer"),
    wardBusiness: formData.get("wardBusiness") ?? "",
    stakeBusiness: formData.get("stakeBusiness") === "on",
    sacramentHymnNumber: formData.get("sacramentHymnNumber"),
    sacramentHymnTitle: formData.get("sacramentHymnTitle"),
    speakers: formData.get("speakers") ?? "",
    closingHymnNumber: formData.get("closingHymnNumber"),
    closingHymnTitle: formData.get("closingHymnTitle"),
    closingPrayer: formData.get("closingPrayer"),
  };
}

function prepareMeetingData(data: z.infer<typeof meetingSchema>) {
  const speakers = data.speakers
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, topic, type] = line.split("|").map((part) => part.trim());

      return {
        name,
        topic,
        type: type as "speaker" | "musical-number",
      };
    });

  return {
    date: data.date,
    meetingType: data.meetingType,
    presiding: data.presiding,
    conducting: data.conducting,
    announcements: data.announcements
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
    openingHymn: {
      number: data.openingHymnNumber,
      title: data.openingHymnTitle,
    },
    openingPrayer: data.openingPrayer,
    wardBusiness: data.wardBusiness
      .split("\n")
      .map((description) => description.trim())
      .filter(Boolean)
      .map((description) => ({ description })),
    stakeBusiness: data.stakeBusiness,
    sacramentHymn: {
      number: data.sacramentHymnNumber,
      title: data.sacramentHymnTitle,
    },
    speakers,
    closingHymn: {
      number: data.closingHymnNumber,
      title: data.closingHymnTitle,
    },
    closingPrayer: data.closingPrayer,
  };
}

export async function createMeeting(
  _prevState: MeetingFormState,
  formData: FormData,
): Promise<MeetingFormState> {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const validatedFields = meetingSchema.safeParse(
    getMeetingFormData(formData),
  );

  if (!validatedFields.success) {
    return {
      message: "Please correct the errors below.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await addMeeting(prepareMeetingData(validatedFields.data));
  } catch (error) {
    console.error("Create meeting error:", error);
    throw new Error("Unable to create the meeting. Please try again.");
  }

  revalidatePath("/meetings");
  redirect("/meetings");
}

export async function updateMeeting(
  id: number,
  _prevState: MeetingFormState,
  formData: FormData,
): Promise<MeetingFormState> {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const validatedFields = meetingSchema.safeParse(
    getMeetingFormData(formData),
  );

  if (!validatedFields.success) {
    return {
      message: "Please correct the errors below.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const updatedMeeting = await updateMeetingInDb(
      id,
      prepareMeetingData(validatedFields.data),
    );

    if (!updatedMeeting) {
      throw new Error("Meeting not found.");
    }
  } catch (error) {
    console.error("Update meeting error:", error);
    throw new Error("Unable to update the meeting. Please try again.");
  }

  revalidatePath("/meetings");
  revalidatePath(`/meetings/${id}`);
  redirect("/meetings");
}

export async function deleteMeeting(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid meeting ID.");
  }

  try {
    const deleted = await deleteMeetingFromDb(id);

    if (!deleted) {
      throw new Error("Meeting not found.");
    }
  } catch (error) {
    console.error("Delete meeting error:", error);
    throw new Error("Unable to delete the meeting. Please try again.");
  }

  revalidatePath("/meetings");
  redirect("/meetings");
}


