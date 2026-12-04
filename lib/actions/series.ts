import { createClient } from "@/lib/supabase/client";

type NewSeries = {
  name: string;
  total_episodes: number;
  watched_episodes: number;
  release_status: string;
  episode_duration: number;
  type: string;
  genres: string;
  description: string | null;
  downloaded: string;
  finished_date: string | null;
};

export async function addSeries(series: NewSeries) {
  const supabase = createClient();

  const { error } = await supabase.from("series").insert(series);

  if (error) throw error;
}
