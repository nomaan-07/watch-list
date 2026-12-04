import { SeriesType } from "@/types";
import { cn } from "cn";

const types = {
  anime: "text-purple-700",
  animation: "text-amber-600",
  series: "text-blue-500",
  "k-drama": "text-red-700",
  donghua: "text-emerald-600",
};

interface SeriesTypeBadgeProps {
  type: SeriesType;
}

function SeriesTypeBadge({ type }: SeriesTypeBadgeProps) {
  return <span className={cn("capitalize", types[type])}>{type}</span>;
}

export default SeriesTypeBadge;
