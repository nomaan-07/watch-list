import CompletedSeriesServer from "@/features/completed/CompletedSeriesServer";
import { Suspense } from "react";

async function CompletedPage() {
  return (
    <Suspense fallback={<p>Loading series...</p>}>
      <CompletedSeriesServer />
    </Suspense>
  );
}
export default CompletedPage;
