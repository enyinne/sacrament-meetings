"use client";

import { useActionState } from "react";
import type { SacramentMeeting } from "@/lib/types";
import type { MeetingFormState } from "@/lib/actions";

type MeetingFormProps = {
  action: (
    prevState: MeetingFormState,
    formData: FormData,
  ) => Promise<MeetingFormState>;
  meeting?: SacramentMeeting;
};

const initialState: MeetingFormState = {
  message: "",
  errors: {},
};

export default function MeetingForm({
  action,
  meeting,
}: MeetingFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialState,
  );

  function fieldError(name: string) {
    const error = state.errors?.[name]?.[0];

    if (!error) return null;

    return (
      <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
        {error}
      </p>
    );
  }

  function errorProps(name: string) {
    return {
      "aria-invalid": Boolean(state.errors?.[name]),
      "aria-describedby": state.errors?.[name]
        ? `${name}-error`
        : undefined,
    };
  }

  return (
      <form action={formAction} noValidate className="mt-8 space-y-8">
          
      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Meeting Details</h2>

        <div>
          <label htmlFor="date" className="mb-1 block font-medium">
            Meeting Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            defaultValue={meeting?.date ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("date")}
          />
          {fieldError("date")}
        </div>

        <div>
          <label htmlFor="meetingType" className="mb-1 block font-medium">
            Meeting Type
          </label>
          <select
            id="meetingType"
            name="meetingType"
            defaultValue={meeting?.meetingType ?? "regular"}
            className="w-full rounded-md border p-2"
            {...errorProps("meetingType")}
          >
            <option value="regular">Regular</option>
            <option value="testimony">Testimony</option>
            <option value="stake">Stake</option>
            <option value="general">General</option>
          </select>
          {fieldError("meetingType")}
        </div>

        <div>
          <label htmlFor="presiding" className="mb-1 block font-medium">
            Presiding
          </label>
          <input
            id="presiding"
            name="presiding"
            type="text"
            defaultValue={meeting?.presiding ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("presiding")}
          />
          {fieldError("presiding")}
        </div>

        <div>
          <label htmlFor="conducting" className="mb-1 block font-medium">
            Conducting
          </label>
          <input
            id="conducting"
            name="conducting"
            type="text"
            defaultValue={meeting?.conducting ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("conducting")}
          />
          {fieldError("conducting")}
        </div>
      </section>

      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Announcements</h2>

        <div>
          <label htmlFor="announcements" className="mb-1 block font-medium">
            Announcements
          </label>
          <textarea
            id="announcements"
            name="announcements"
            rows={3}
            defaultValue={meeting?.announcements?.join("\n") ?? ""}
            placeholder="Enter one announcement per line"
            className="w-full rounded-md border p-2"
          />
        </div>
      </section>

      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Opening</h2>

        <div>
          <label htmlFor="openingHymnNumber" className="mb-1 block font-medium">
            Opening Hymn Number
          </label>
          <input
            id="openingHymnNumber"
            name="openingHymnNumber"
            type="number"
            min="1"
            defaultValue={meeting?.openingHymn.number ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("openingHymnNumber")}
          />
          {fieldError("openingHymnNumber")}
        </div>

        <div>
          <label htmlFor="openingHymnTitle" className="mb-1 block font-medium">
            Opening Hymn Title
          </label>
          <input
            id="openingHymnTitle"
            name="openingHymnTitle"
            type="text"
            defaultValue={meeting?.openingHymn.title ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("openingHymnTitle")}
          />
          {fieldError("openingHymnTitle")}
        </div>

        <div>
          <label htmlFor="openingPrayer" className="mb-1 block font-medium">
            Opening Prayer
          </label>
          <input
            id="openingPrayer"
            name="openingPrayer"
            type="text"
            defaultValue={meeting?.openingPrayer ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("openingPrayer")}
          />
          {fieldError("openingPrayer")}
        </div>
      </section>

      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Ward and Stake Business</h2>

        <div>
          <label htmlFor="wardBusiness" className="mb-1 block font-medium">
            Ward Business
          </label>
          <textarea
            id="wardBusiness"
            name="wardBusiness"
            rows={3}
            defaultValue={
              meeting?.wardBusiness?.map((item) => item.description).join("\n") ?? ""
            }
            placeholder="Enter one item per line"
            className="w-full rounded-md border p-2"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="stakeBusiness"
            name="stakeBusiness"
            type="checkbox"
            defaultChecked={meeting?.stakeBusiness ?? false}
            className="h-4 w-4"
          />
          <label htmlFor="stakeBusiness" className="font-medium">
            Include stake business
          </label>
        </div>
      </section>

      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Sacrament</h2>

        <div>
          <label htmlFor="sacramentHymnNumber" className="mb-1 block font-medium">
            Sacrament Hymn Number
          </label>
          <input
            id="sacramentHymnNumber"
            name="sacramentHymnNumber"
            type="number"
            min="1"
            defaultValue={meeting?.sacramentHymn.number ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("sacramentHymnNumber")}
          />
          {fieldError("sacramentHymnNumber")}
        </div>

        <div>
          <label htmlFor="sacramentHymnTitle" className="mb-1 block font-medium">
            Sacrament Hymn Title
          </label>
          <input
            id="sacramentHymnTitle"
            name="sacramentHymnTitle"
            type="text"
            defaultValue={meeting?.sacramentHymn.title ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("sacramentHymnTitle")}
          />
          {fieldError("sacramentHymnTitle")}
        </div>
      </section>

      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Speakers and Musical Numbers</h2>

        <div>
          <label htmlFor="speakers" className="mb-1 block font-medium">
            Speakers and Musical Numbers
          </label>
          <textarea
            id="speakers"
            name="speakers"
            rows={5}
            defaultValue={
              meeting?.speakers
                ?.map((item) => `${item.name} | ${item.topic} | ${item.type}`)
                .join("\n") ?? ""
            }
            placeholder={"Enter one person or item per line:\nName | Topic | speaker\nMusical Item | Description | musical-number"}
            className="w-full rounded-md border p-2"
            {...errorProps("speakers")}
          />
          {fieldError("speakers")}
          <p className="mt-1 text-sm text-gray-600">
            Use three parts separated by |. The type must be speaker or musical-number.
          </p>
        </div>
      </section>

      <section className="space-y-4 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Closing</h2>

        <div>
          <label htmlFor="closingHymnNumber" className="mb-1 block font-medium">
            Closing Hymn Number
          </label>
          <input
            id="closingHymnNumber"
            name="closingHymnNumber"
            type="number"
            min="1"
            defaultValue={meeting?.closingHymn.number ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("closingHymnNumber")}
          />
          {fieldError("closingHymnNumber")}
        </div>

        <div>
          <label htmlFor="closingHymnTitle" className="mb-1 block font-medium">
            Closing Hymn Title
          </label>
          <input
            id="closingHymnTitle"
            name="closingHymnTitle"
            type="text"
            defaultValue={meeting?.closingHymn.title ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("closingHymnTitle")}
          />
          {fieldError("closingHymnTitle")}
        </div>

        <div>
          <label htmlFor="closingPrayer" className="mb-1 block font-medium">
            Closing Prayer
          </label>
          <input
            id="closingPrayer"
            name="closingPrayer"
            type="text"
            defaultValue={meeting?.closingPrayer ?? ""}
            required
            className="w-full rounded-md border p-2"
            {...errorProps("closingPrayer")}
          />
          {fieldError("closingPrayer")}
        </div>
      </section>

      {state.message && (
        <p role="alert" aria-live="polite" className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending
            ? "Saving..."
            : meeting
              ? "Update Meeting"
              : "Create Meeting"}
        </button>
      </div>
    </form>
  );
}
