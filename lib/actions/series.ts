import { createClient } from "@/lib/supabase/client";
import type { SeriesFormValues } from "@/types";

export async function addSeries(series: SeriesFormValues) {
  const supabase = createClient();

  const { error } = await supabase.from("series").insert(series);

  if (error) throw error;
}

export async function updateSeries(id: string, series: SeriesFormValues) {
  const supabase = createClient();

  const { error } = await supabase.from("series").update(series).eq("id", id);

  if (error) throw error;
}

export async function deleteSeries(id: string) {
  const supabase = createClient();

  const { error } = await supabase.from("series").delete().eq("id", id);

  if (error) throw error;
}
