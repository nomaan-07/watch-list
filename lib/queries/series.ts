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
          (item.release_status === "ended" ||
            item.release_status === "canceled") &&
          item.watched_episodes === item.total_episodes
        ),
    )
    .map((item) => {
      const remaining_episodes = item.total_episodes - item.watched_episodes;
      const progress =
        item.total_episodes > 0
          ? Math.round((item.watched_episodes / item.total_episodes) * 100)
          : 0;

      return {
        ...item,
        remaining_episodes,
        remaining_time: remaining_episodes * item.episode_duration,
        progress,
      };
    });
}

export async function getCompletedSeries() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("series")
    .select(
      "id, name, total_episodes, watched_episodes, episode_duration, type, genres",
    )
    .in("release_status", ["ended", "canceled"])
    .order("finished_date", { ascending: true });

  if (error) throw error;

  return (data ?? [])
    .filter((item) => item.total_episodes === item.watched_episodes)
    .map((item) => {
      const totalMinutesWatched = item.watched_episodes * item.episode_duration;
      const hours = Math.floor(totalMinutesWatched / 60);
      const minutes = totalMinutesWatched % 60;
      const watchedTime = minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;

      return {
        ...item,
        watched_time: watchedTime,
        watched_time_minutes: totalMinutesWatched,
      };
    });
}
