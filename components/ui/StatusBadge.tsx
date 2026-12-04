import { Badge } from "./badge";

const statuses = {
  Ended: "border-blue-500/50 bg-blue-500/10 text-blue-600",
  Airing: "border-green-500/50 bg-green-500/10 text-green-600",
  Ongoing: "border-yellow-500/50 bg-yellow-500/10 text-yellow-600",
  Canceled: "border-red-500/50 bg-red-500/10 text-red-600",
};

interface StatusBadgeProps {
  status: "Ended" | "Airing" | "Ongoing" | "Canceled";
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={statuses[status]}>
      {status}
    </Badge>
  );
}

export default StatusBadge;
