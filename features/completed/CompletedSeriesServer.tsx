import { getCompletedSeries } from "@/lib/queries/series.server";
import { io } from "next/cache";
import CompletedSeriesClient from "./CompletedSeriesClient";

async function CompletedSeriesServer() {
  await io();

  const series = await getCompletedSeries();

  if (series.length === 0) {
    return <p>There is no series to display.</p>;
  }

  return <CompletedSeriesClient series={series} />;
}

export default CompletedSeriesServer;
