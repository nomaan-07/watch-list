import CompletedTable from "@/components/CompletedTable";
import { Suspense } from "react";

function CompletedPage() {
  return (
    <Suspense fallback={<p>Loading series...</p>}>
      <CompletedTable />
    </Suspense>
  );
}
export default CompletedPage;
