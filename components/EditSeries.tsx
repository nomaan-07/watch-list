"use client";

import { updateSeries } from "@/lib/actions/series";
import { getSeriesById } from "@/lib/queries/series.client";
import type { SeriesFormValues } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import SeriesForm from "./SeriesForm";

interface EditSeriesProps {
  id: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function EditSeries({ id, open, onOpenChange }: EditSeriesProps) {
  const router = useRouter();

  const [series, setSeries] = useState<SeriesFormValues | null>(null);
  const [fetching, setFetching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    let isActive = true;

    async function fetchSeries() {
      setSeries(null);
      setFetching(true);
      setError("");

      try {
        const data = await getSeriesById(id);
        if (isActive) setSeries(data);
      } catch (error) {
        console.error("Failed to fetch series:", error);
        if (isActive) setError("Failed to load series. Please try again.");
      } finally {
        if (isActive) setFetching(false);
      }
    }

    fetchSeries();

    return () => {
      isActive = false;
    };
  }, [id, open]);

  async function handleSubmit(values: SeriesFormValues) {
    setSaving(true);
    setError("");

    try {
      await updateSeries(id, values);
      router.refresh();
      onOpenChange(false);
    } catch (error) {
      console.error("Failed to update series:", error);
      setError("Failed to update series. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Edit Series</SheetTitle>
        </SheetHeader>
        <div className="px-4">
          {fetching && <p>Loading series...</p>}
          {error && <p className="text-destructive text-sm">{error}</p>}
        </div>

        {series && (
          <SeriesForm
            initialData={series}
            submitLabel="Save Changes"
            loading={saving}
            error={error}
            onSubmit={handleSubmit}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}

export default EditSeries;
