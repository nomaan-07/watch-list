import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface StatsProgressProps {
  watchedEpisodes: number;
  totalEpisodes: number;
}

function StatsProgress({ watchedEpisodes, totalEpisodes }: StatsProgressProps) {
  const overallProgress =
    totalEpisodes > 0 ? Math.round((watchedEpisodes / totalEpisodes) * 100) : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Collection Progress</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground text-sm">
            Episodes watched
          </span>
          <span className="font-semibold tabular-nums">{overallProgress}%</span>
        </div>

        <Progress value={overallProgress} />

        <div className="text-muted-foreground flex flex-wrap justify-between gap-3 text-xs">
          <span>
            {watchedEpisodes.toLocaleString()} out of{" "}
            {totalEpisodes.toLocaleString()} watched
          </span>
          <span>
            {(totalEpisodes - watchedEpisodes).toLocaleString()} remaining
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default StatsProgress;
