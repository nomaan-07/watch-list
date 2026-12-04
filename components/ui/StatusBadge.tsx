import { cn } from "cn";
import { Badge } from "./badge";

const statuses = {
  ended: "border-blue-500/50 bg-blue-500/10 text-blue-600",
  airing: "border-green-500/50 bg-green-500/10 text-green-600",
  ongoing: "border-yellow-500/50 bg-yellow-500/10 text-yellow-600",
  canceled: "border-red-500/50 bg-red-500/10 text-red-600",
};

interface StatusBadgeProps {
  status: "ended" | "airing" | "ongoing" | "canceled";
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("capitalize", statuses[status])}>
      {status}
    </Badge>
  );
}

export default StatusBadge;
