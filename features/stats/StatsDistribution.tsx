import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import StatsDistributionItem from "./StatsDistributionItem";

type DistributionItemType = { name: string; count: number; color: string };

interface StatsDistributionProps {
  title: string;
  icon: LucideIcon;
  items: DistributionItemType[];
  totalSeries: number;
}

function StatsDistribution({
  title,
  icon: Icon,
  items,
  totalSeries,
}: StatsDistributionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className="text-muted-foreground size-4" />
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {items.map((item) => (
          <StatsDistributionItem
            key={item.name}
            totalSeries={totalSeries}
            {...item}
          />
        ))}
      </CardContent>
    </Card>
  );
}

export default StatsDistribution;
