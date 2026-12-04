import CurrentlyWatchingTable from "@/features/currently-watching/CurrentlyWatchingTable";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense fallback={<p>Loading series...</p>}>
      <CurrentlyWatchingTable />
    </Suspense>
  );
}
