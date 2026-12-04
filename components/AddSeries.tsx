"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { addSeries } from "@/lib/actions/series";
import { useRouter } from "next/navigation";
import FormInput from "./ui/FormInput";
import FormSelect from "./ui/FormSelect";

const releaseStatusOptions = [
  { label: "Airing", value: "Airing" },
  { label: "Ongoing", value: "Ongoing" },
  { label: "Ended", value: "Ended" },
  { label: "Canceled", value: "Canceled" },
];

const typeOptions = [
  { label: "Anime", value: "Anime" },
  { label: "Animation", value: "Animation" },
  { label: "Series", value: "Series" },
  { label: "KDrama", value: "KDrama" },
  { label: "Donghua", value: "Donghua" },
];

const downloadedOptions = [
  { label: "Yes", value: "Yes" },
  { label: "Partially", value: "Partially" },
  { label: "No", value: "No" },
];

function AddSeries() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [releaseStatus, setReleaseStatus] = useState("");
  const [type, setType] = useState("");
  const [downloaded, setDownloaded] = useState("No");

  function resetForm() {
    setReleaseStatus("");
    setType("");
    setDownloaded("No");
    setError("");
  }

  async function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name") as string).trim();
    const totalEpisodes = Number(formData.get("total_episodes"));
    const watchedEpisodes = Number(formData.get("watched_episodes") || 0);
    const episodeDuration = Number(formData.get("episode_duration"));

    const missingFields: string[] = [];

    if (!releaseStatus) missingFields.push("Release Status");
    if (!type) missingFields.push("Type");

    if (missingFields.length > 0) {
      setError(`Please select: ${missingFields.join(", ")}.`);
      return;
    }

    if (!name) {
      setError("Please enter a series name.");
      return;
    }

    if (
      totalEpisodes < 0 ||
      watchedEpisodes < 0 ||
      watchedEpisodes > totalEpisodes ||
      episodeDuration <= 0
    ) {
      setError("Please check your episode numbers and duration.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addSeries({
        name,
        total_episodes: totalEpisodes,
        watched_episodes: watchedEpisodes,
        release_status: releaseStatus,
        episode_duration: episodeDuration,
        type,
        genres: formData.get("genres") as string,
        description: (formData.get("description") as string) || null,
        downloaded,
        finished_date: (formData.get("finished_date") as string) || null,
      });
      router.refresh();
      form.reset();
      resetForm();
      setOpen(false);
    } catch (error) {
      console.error("Failed to add series:", error);
      setError("Failed to add series. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value) resetForm();
      }}
    >
      <SheetTrigger render={<Button>Add New Series</Button>} />

      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Add New Series</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <FormInput name="name" label="Series Name" required />
            <FormInput
              name="total_episodes"
              label="Total Episodes"
              required
              type="number"
              min={0}
            />
            <FormInput
              name="watched_episodes"
              label="Watched Episodes"
              type="number"
              min={0}
              placeholder="0"
            />

            <FormSelect
              id="release-status"
              label="Release Status"
              placeholder="Select release status"
              value={releaseStatus}
              onValueChange={(value) => {
                setReleaseStatus(value ?? "");
                setError("");
              }}
              options={releaseStatusOptions}
            />

            <FormInput
              name="episode_duration"
              label="Episode Duration (minutes)"
              type="number"
              min={1}
              required
            />

            <FormSelect
              id="type"
              label="Type"
              placeholder="Select type"
              value={type}
              onValueChange={(value) => {
                setType(value ?? "");
                setError("");
              }}
              options={typeOptions}
            />

            <FormInput name="genres" label="Genres" required />
            <FormInput name="description" label="Description" textarea />

            <FormInput name="finished_date" label="Finished Date" type="date" />

            <FormSelect
              id="downloaded"
              label="Downloaded"
              placeholder="Select download status"
              value={downloaded}
              onValueChange={(value) => {
                setDownloaded(value ?? "");
                setError("");
              }}
              options={downloadedOptions}
            />

            {error && (
              <p className="text-destructive text-sm" role="alert">
                {error}
              </p>
            )}
          </div>

          <SheetFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Series"}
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
      </SheetContent>
    </Sheet>
  );
}

export default AddSeries;
