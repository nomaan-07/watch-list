import SeriesActions from "@/components/SeriesActions";
import { formatDuration } from "@/helpers";
import { CompletedSeriesType } from "@/types";
import SeriesTypeBadge from "../../components/ui/SeriesTypeBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

interface CompletedTableProps {
  series: CompletedSeriesType[];
}

function CompletedTable({ series }: CompletedTableProps) {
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
            <TableHead className="text-center">Episode Duration</TableHead>
            <TableHead className="text-center">Type</TableHead>
            <TableHead className="min-w-52">Genres</TableHead>
            <TableHead className="text-center">Watched Time</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {series.map((item, index) => (
            <TableRow key={item.name}>
              <TableCell className="text-center font-medium tabular-nums">
                {index + 1}
              </TableCell>

              <TableCell className="font-medium">{item.name}</TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Total Episodes"
              >
                {item.total_episodes}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Episode Duration"
              >
                {item.episode_duration} min
              </TableCell>

              <TableCell className="text-center">
                <SeriesTypeBadge type={item.type} />
              </TableCell>

              <TableCell className="capitalize">{item.genres}</TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Watched Time"
              >
                {formatDuration(item.watched_time)}
              </TableCell>

              <TableCell>
                <SeriesActions id={item.id} name={item.name} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default CompletedTable;
