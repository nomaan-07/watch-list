import { createClient } from "@/lib/supabase/server";

export async function getCurrentlyWatchingSeries() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("series")
    .select(
      "id, name, total_episodes, watched_episodes, release_status, episode_duration, type, genres, description, downloaded",
    )
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? [])
    .filter(
      (item) =>
        !(
          item.release_status === "completed" &&
          item.watched_episodes === item.total_episodes
        ),
    )
    .map((item) => {
      const remaining = item.total_episodes - item.watched_episodes;
      const progress =
        item.total_episodes > 0
          ? Math.round((item.watched_episodes / item.total_episodes) * 100)
          : 0;

      return {
        ...item,
        remaining,
        minutes: remaining * item.episode_duration,
        progress,
      };
    });
}
