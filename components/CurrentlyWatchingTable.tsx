import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EllipsisVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react";

const series = [
  {
    name: "Redo of Healer",
    episodes: 12,
    watched: 4,
    remaining: 8,
    status: "Airing",
    downloaded: "Partially",
    duration: 24,
    minutes: 192,
    watchedTime: "1h 36m",
    genres: "Anime, Adventure, Fantasy",
    progress: 33,
    description: "",
  },
  {
    name: "Dying for Sex",
    episodes: 8,
    watched: 1,
    remaining: 7,
    status: "Ongoing",
    downloaded: "No",
    duration: 32,
    minutes: 224,
    watchedTime: "32m",
    genres: "Drama, Comedy, Romance",
    progress: 12,
    description: "",
  },
  {
    name: "The Case Study of Vanitas",
    episodes: 24,
    watched: 20,
    remaining: 4,
    status: "Ended",
    downloaded: "Yes",
    duration: 24,
    minutes: 96,
    watchedTime: "8h",
    genres: "Anime, Fantasy, Sci-Fi",
    progress: 83,
    description: "",
  },
  {
    name: "Extraordinary Attorney Woo",
    episodes: 16,
    watched: 12,
    remaining: 4,
    status: "Ended",
    downloaded: "Yes",
    duration: 70,
    minutes: 280,
    watchedTime: "14h",
    genres: "Donghua, Romance, Comedy",
    progress: 75,
    description: "",
  },
  {
    name: "Hell's Paradise",
    episodes: 25,
    watched: 13,
    remaining: 12,
    status: "Ended",
    downloaded: "Partially",
    duration: 24,
    minutes: 288,
    watchedTime: "5h 12m",
    genres: "Anime, Fantasy",
    progress: 52,
    description: "",
  },
  {
    name: "Noragami",
    episodes: 25,
    watched: 12,
    remaining: 13,
    status: "Ended",
    downloaded: "No",
    duration: 24,
    minutes: 312,
    watchedTime: "4h 48m",
    genres: "Anime, Comedy, Fantasy",
    progress: 48,
    description: "",
  },
  {
    name: "Genie, Make a Wish",
    episodes: 13,
    watched: 7,
    remaining: 6,
    status: "Ended",
    downloaded: "Yes",
    duration: 59,
    minutes: 354,
    watchedTime: "6h 53m",
    genres: "Fantasy, Drama, Comedy, Romance",
    progress: 53,
    description: "",
  },
  {
    name: "All of Us Are Dead",
    episodes: 12,
    watched: 7,
    remaining: 5,
    status: "Ended",
    downloaded: "Partially",
    duration: 61,
    minutes: 301,
    watchedTime: "7h 7m",
    genres: "Horror, Thriller",
    progress: 58,
    description: "",
  },
  {
    name: "Goblin",
    episodes: 16,
    watched: 11,
    remaining: 5,
    status: "Ended",
    downloaded: "Yes",
    duration: 77,
    minutes: 385,
    watchedTime: "14h 7m",
    genres: "Fantasy, Drama, Comedy, Romance",
    progress: 68,
    description: "",
  },
  {
    name: "Poong, the Joseon Psychiatrist",
    episodes: 22,
    watched: 16,
    remaining: 6,
    status: "Ended",
    downloaded: "No",
    duration: 67,
    minutes: 402,
    watchedTime: "17h 52m",
    genres: "Drama, Comedy, Historical",
    progress: 72,
    description: "",
  },
  {
    name: "Not Others",
    episodes: 12,
    watched: 5,
    remaining: 7,
    status: "Ended",
    downloaded: "Partially",
    duration: 60,
    minutes: 420,
    watchedTime: "5h",
    genres: "Drama, Comedy",
    progress: 41,
    description: "",
  },
  {
    name: "Carnival Row",
    episodes: 18,
    watched: 10,
    remaining: 8,
    status: "Ended",
    downloaded: "Yes",
    duration: 55,
    minutes: 440,
    watchedTime: "9h 10m",
    genres: "Mystery, Thriller",
    progress: 55,
    description: "",
  },
  {
    name: "Assassination Classroom",
    episodes: 47,
    watched: 27,
    remaining: 20,
    status: "Ended",
    downloaded: "Partially",
    duration: 23,
    minutes: 460,
    watchedTime: "10h 21m",
    genres: "Anime, Comedy, Action",
    progress: 57,
    description: "",
  },
  {
    name: "Secret Royal Inspector & Joy",
    episodes: 16,
    watched: 7,
    remaining: 9,
    status: "Ended",
    downloaded: "No",
    duration: 61,
    minutes: 549,
    watchedTime: "7h 7m",
    genres: "Drama, Comedy, Romance",
    progress: 43,
    description: "",
  },
];

function CurrentlyWatchingTable() {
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
            <TableHead className="text-center">Remaining Minutes</TableHead>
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

              <TableCell
                className={`font-medium ${
                  item.downloaded === "Yes"
                    ? "text-green-600"
                    : item.downloaded === "Partially"
                      ? "text-yellow-600"
                      : "text-red-600"
                }`}
                title={
                  item.downloaded === "Yes"
                    ? "Downloaded"
                    : item.downloaded === "Partially"
                      ? "Partially Downloaded"
                      : "Not Downloaded"
                }
              >
                {item.name}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Total Episodes"
              >
                {item.episodes}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Watched Episodes"
              >
                {item.watched}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Remaining Episodes"
              >
                {item.remaining}
              </TableCell>

              <TableCell className="text-center">
                <Badge
                  variant="outline"
                  className={
                    item.status === "Ended"
                      ? "border-green-500/50 bg-green-500/10 text-green-600"
                      : item.status === "Airing"
                        ? "border-blue-500/50 bg-blue-500/10 text-blue-600"
                        : item.status === "Ongoing"
                          ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-600"
                          : ""
                  }
                >
                  {item.status}
                </Badge>
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Episode Duration"
              >
                {item.duration} min
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Remaining Minutes"
              >
                {item.minutes} min
              </TableCell>

              <TableCell>{item.genres}</TableCell>

              <TableCell>
                <div className="flex items-center gap-2">
                  <Progress value={item.progress} className="w-20" />
                  <span className="text-xs tabular-nums text-muted-foreground">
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
