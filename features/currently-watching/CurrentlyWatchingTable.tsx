import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import SeriesName from "@/components/ui/SeriesName";
import SeriesTypeBadge from "@/components/ui/SeriesTypeBadge";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDuration } from "@/helpers";
import { CurrentlyWatchingType } from "@/types";
import { EllipsisVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react";

interface CurrentlyWatchingTableProps {
  series: CurrentlyWatchingType[];
}

function CurrentlyWatchingTable({ series }: CurrentlyWatchingTableProps) {
  if (series.length === 0) {
    return <p>There is no series to display.</p>;
  }

  return (
    <div className="w-full overflow-x-auto rounded-md border">
      <Table className="min-w-350">
        <TableHeader>
          <TableRow>
            <TableHead className="w-14 text-center">#</TableHead>
            <TableHead className="min-w-56">Series Name</TableHead>
            <TableHead className="text-center">Total Episodes</TableHead>
            <TableHead className="text-center">Watched</TableHead>
            <TableHead className="text-center">Remaining</TableHead>
            <TableHead className="text-center">Release Status</TableHead>
            <TableHead className="text-center">Episode Duration</TableHead>
            <TableHead className="text-center">Remaining Time</TableHead>
            <TableHead className="text-center">Type</TableHead>
            <TableHead className="min-w-52">Genres</TableHead>
            <TableHead className="min-w-36">Progress</TableHead>
            <TableHead className="min-w-40">Description</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {series.map((item, index) => (
            <TableRow key={item.name}>
              <TableCell className="text-center font-medium tabular-nums">
                {index + 1}
              </TableCell>

              <TableCell>
                <SeriesName
                  downloaded={item.downloaded}
                  name={item.name}
                  isCompleted={item.total_episodes === item.watched_episodes}
                />
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Total Episodes"
              >
                {item.total_episodes}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Watched Episodes"
              >
                {item.watched_episodes}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Remaining Episodes"
              >
                {item.remaining_episodes}
              </TableCell>

              <TableCell className="text-center">
                <StatusBadge status={item.release_status} />
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Episode Duration"
              >
                {item.episode_duration} min
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Remaining Time"
              >
                {formatDuration(item.remaining_time)}
              </TableCell>

              <TableCell className="text-center">
                <SeriesTypeBadge type={item.type} />
              </TableCell>

              <TableCell className="capitalize">{item.genres}</TableCell>

              <TableCell>
                <div className="flex items-center gap-2">
                  <Progress value={item.progress} className="w-20" />
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {item.progress}%
                  </span>
                </div>
              </TableCell>

              <TableCell className="text-muted-foreground">
                {item.description || "—"}
              </TableCell>

              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button size="icon-sm" variant="ghost">
                        <EllipsisVerticalIcon />
                      </Button>
                    }
                  />
                  <DropdownMenuContent>
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <PencilIcon />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem variant="destructive">
                        <Trash2Icon />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default CurrentlyWatchingTable;
