import {
  downloadedOptions,
  releaseStatusOptions,
  typeOptions,
} from "@/constants";
import type { SeriesFormValues } from "@/types";
import { useState } from "react";
import { Button } from "./ui/button";
import FormInput from "./ui/FormInput";
import FormSelect from "./ui/FormSelect";
import { SheetClose, SheetFooter } from "./ui/sheet";

interface SeriesFormProps {
  initialData?: SeriesFormValues;
  submitLabel: string;
  loading?: boolean;
  error?: string;
  onSubmit: (values: SeriesFormValues) => Promise<void>;
}

function SeriesForm({
  initialData,
  submitLabel,
  loading = false,
  error = "",
  onSubmit,
}: SeriesFormProps) {
  const [releaseStatus, setReleaseStatus] = useState(
    initialData?.release_status ?? "",
  );
  const [type, setType] = useState(initialData?.type ?? "");
  const [downloaded, setDownloaded] = useState(initialData?.downloaded ?? "no");
  const [validationError, setValidationError] = useState("");

  async function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = (formData.get("name") as string).trim();
    const totalEpisodes = Number(formData.get("total_episodes"));
    const watchedEpisodes = Number(formData.get("watched_episodes") || 0);
    const episodeDuration = Number(formData.get("episode_duration"));
    const finishedDate = (formData.get("finished_date") as string) || null;

    if (!releaseStatus || !type) {
      setValidationError(
        `Please Select: ${[!releaseStatus && "release status", !type && "type"].filter(Boolean).join(", ")}`,
      );
      return;
    }

    if (!name) {
      setValidationError("Please enter a series name.");
      return;
    }

    if (
      totalEpisodes <= 0 ||
      watchedEpisodes < 0 ||
      watchedEpisodes > totalEpisodes ||
      episodeDuration <= 0
    ) {
      setValidationError("Please check your episode numbers and duration.");
      return;
    }

    if (
      !finishedDate &&
      totalEpisodes === watchedEpisodes &&
      releaseStatus === "ended"
    ) {
      setValidationError("Please enter the finished date.");
      return;
    }

    setValidationError("");

    await onSubmit({
      name,
      total_episodes: totalEpisodes,
      watched_episodes: watchedEpisodes,
      release_status: releaseStatus,
      episode_duration: episodeDuration,
      type,
      genres: formData.get("genres") as string,
      description: (formData.get("description") as string) || null,
      downloaded,
      finished_date: finishedDate,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
      <div className="grid flex-1 auto-rows-min gap-6 px-4">
        <FormInput
          name="name"
          label="Series Name"
          required
          defaultValue={initialData?.name ?? ""}
        />
        <FormInput
          name="total_episodes"
          label="Total Episodes"
          required
          type="number"
          min={1}
          defaultValue={initialData?.total_episodes ?? ""}
        />
        <FormInput
          name="watched_episodes"
          label="Watched Episodes"
          type="number"
          min={0}
          placeholder="0"
          defaultValue={initialData?.watched_episodes ?? ""}
        />

        <FormSelect
          id="release-status"
          label="Release Status"
          placeholder="Select release status"
          value={releaseStatus}
          onValueChange={(value) => {
            setReleaseStatus(value ?? "");
            setValidationError("");
          }}
          options={releaseStatusOptions}
        />

        <FormInput
          name="episode_duration"
          label="Episode Duration (minutes)"
          type="number"
          min={1}
          required
          defaultValue={initialData?.episode_duration ?? ""}
        />

        <FormSelect
          id="type"
          label="Type"
          placeholder="Select type"
          value={type}
          onValueChange={(value) => {
            setType(value ?? "");
            setValidationError("");
          }}
          options={typeOptions}
        />

        <FormInput
          name="genres"
          label="Genres"
          required
          defaultValue={initialData?.genres ?? ""}
        />
        <FormInput
          name="description"
          label="Description"
          textarea
          defaultValue={initialData?.description ?? ""}
        />

        <FormInput
          name="finished_date"
          label="Finished Date"
          type="date"
          defaultValue={initialData?.finished_date ?? ""}
        />

        <FormSelect
          id="downloaded"
          label="Downloaded"
          placeholder="Select download status"
          value={downloaded}
          onValueChange={(value) => {
            setDownloaded(value ?? "");
            setValidationError("");
          }}
          options={downloadedOptions}
        />

        {(validationError || error) && (
          <p className="text-destructive text-sm" role="alert">
            {validationError || error}
          </p>
        )}
      </div>

      <SheetFooter>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </Button>

        <SheetClose
          render={
            <Button type="button" variant="outline">
              Close
            </Button>
          }
        />
      </SheetFooter>
    </form>
  );
}

export default SeriesForm;
