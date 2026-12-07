import { cn } from "cn";
import { Badge } from "./badge";

const statuses = {
  ended: "border-mauve-500/20 bg-mauve-500/10 text-mauve-500",
  airing: "border-green-500/20 bg-green-500/10 text-green-500",
  ongoing: "border-yellow-500/20 bg-yellow-500/10 text-yellow-500",
  canceled: "border-red-500/20 bg-red-500/10 text-red-500",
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
