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
import SeriesName from "./ui/SeriesName";
import StatusBadge from "./ui/StatusBadge";
import SeriesType from "./ui/SeriesType";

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
    type: "Anime",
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
    type: "Anime",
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
    type: "Anime",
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
    type: "Anime",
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
    type: "Anime",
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
    type: "Donghua",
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
    type: "KDrama",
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
    type: "Series",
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
    type: "Animation",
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
    type: "Anime",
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
    type: "Anime",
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
    type: "Anime",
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
    type: "Anime",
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
    type: "Anime",
  },
] as const;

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
                <SeriesName downloaded={item.downloaded} name={item.name} />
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
                <StatusBadge status={item.status} />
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

              <TableCell className="text-center">
                <SeriesType type={item.type} />
              </TableCell>

              <TableCell>{item.genres}</TableCell>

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
