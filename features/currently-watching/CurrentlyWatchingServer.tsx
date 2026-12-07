import { getCurrentlyWatchingSeries } from "@/lib/queries/series.server";
import { io } from "next/cache";
import CurrentlyWatchingClient from "./CurrentlyWatchingClient";

async function CurrentlyWatchingServer() {
  await io();
  const series = await getCurrentlyWatchingSeries();

  if (series.length === 0) {
    return <p>There is no series to display.</p>;
  }

  return <CurrentlyWatchingClient series={series} />;
}

export default CurrentlyWatchingServer;
