import { createClient } from "../supabase/client";

export async function getSeriesById(id: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("series")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}
