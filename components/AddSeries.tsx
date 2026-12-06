"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { addSeries } from "@/lib/actions/series";
import type { SeriesFormValues } from "@/types";
import { useRouter } from "next/navigation";
import SeriesForm from "./SeriesForm";

function AddSeries() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleOpenChange(value: boolean) {
    setOpen(value);

    if (!value) setError("");
  }

  async function handleSubmit(values: SeriesFormValues) {
    setLoading(true);
    setError("");

    try {
      await addSeries(values);
      router.refresh();
      setOpen(false);
    } catch (error) {
      console.error("Failed to add series:", error);
      setError("Failed to add series. Please try again");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger render={<Button>Add new Series</Button>} />
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Add New Series</SheetTitle>
        </SheetHeader>

        <SeriesForm
          submitLabel="Add Series"
          loading={loading}
          error={error}
          onSubmit={handleSubmit}
        />
      </SheetContent>
    </Sheet>
  );
}

export default AddSeries;
