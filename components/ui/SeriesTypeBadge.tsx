import { SeriesType } from "@/types";
import { cn } from "cn";
import { Badge } from "./badge";

const types = {
  anime: " bg-purple-500/10 text-purple-500",
  animation: " bg-orange-500/10 text-orange-500",
  series: " bg-blue-500/10 text-blue-500",
  "k-drama": " bg-pink-500/10 text-pink-500",
  donghua: " bg-emerald-500/10 text-emerald-500",
};

interface SeriesTypeBadgeProps {
  type: SeriesType;
}

function SeriesTypeBadge({ type }: SeriesTypeBadgeProps) {
  return <Badge className={cn("capitalize", types[type])}>{type}</Badge>;
}

export default SeriesTypeBadge;
