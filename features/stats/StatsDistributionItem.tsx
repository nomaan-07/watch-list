import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface StatsDistributionItemProps {
  name: string;
  count: number;
  color: string;
  totalSeries: number;
}

function StatsDistributionItem({
  name,
  count,
  color,
  totalSeries,
}: StatsDistributionItemProps) {
  const percentage =
    totalSeries > 0 ? Math.round((count / totalSeries) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="capitalize">{name}</span>

        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-xs">{percentage}%</span>
          <Badge variant="secondary">{count}</Badge>
        </div>
      </div>

      <Progress indicatorClassName={color} value={percentage} />
    </div>
  );
}

export default StatsDistributionItem;
