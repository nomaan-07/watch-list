import CurrentlyWatchingServer from "@/features/currently-watching/CurrentlyWatchingServer";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense fallback={<p>Loading series...</p>}>
      <CurrentlyWatchingServer />
    </Suspense>
  );
}
