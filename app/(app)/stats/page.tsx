import StatsContent from "@/features/stats/StatsContent";
import { Suspense } from "react";

function StatsPage() {
  return (
    <Suspense fallback={<p>Loading stats...</p>}>
      <StatsContent />
    </Suspense>
  );
}

export default StatsPage;
