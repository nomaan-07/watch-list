import { EllipsisVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import SeriesType from "./ui/SeriesType";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const series = [
  {
    name: "Redo of Healer",
    episodes: 12,
    duration: 24,
    watchedTime: "1h 36m",
    genres: "Anime, Adventure, Fantasy",
    type: "Anime",
  },
  {
    name: "Dying for Sex",
    episodes: 8,
    duration: 32,
    watchedTime: "32m",
    genres: "Drama, Comedy, Romance",
    type: "Anime",
  },
  {
    name: "The Case Study of Vanitas",
    episodes: 24,
    duration: 24,
    watchedTime: "8h",
    genres: "Anime, Fantasy, Sci-Fi",
    type: "Anime",
  },
  {
    name: "Extraordinary Attorney Woo",
    episodes: 16,
    duration: 70,
    watchedTime: "14h",
    genres: "Donghua, Romance, Comedy",
    type: "Anime",
  },
  {
    name: "Hell's Paradise",
    episodes: 25,
    duration: 24,
    watchedTime: "5h 12m",
    genres: "Anime, Fantasy",
    type: "Anime",
  },
  {
    name: "Noragami",
    episodes: 25,
    duration: 24,
    watchedTime: "4h 48m",
    genres: "Anime, Comedy, Fantasy",
    type: "Anime",
  },
  {
    name: "Genie, Make a Wish",
    episodes: 13,
    duration: 59,
    watchedTime: "6h 53m",
    genres: "Fantasy, Drama, Comedy, Romance",
    type: "Anime",
  },
  {
    name: "All of Us Are Dead",
    episodes: 12,
    duration: 61,
    watchedTime: "7h 7m",
    genres: "Horror, Thriller",
    type: "Anime",
  },
  {
    name: "Goblin",
    episodes: 16,
    duration: 77,
    watchedTime: "14h 7m",
    genres: "Fantasy, Drama, Comedy, Romance",
    type: "Anime",
  },
  {
    name: "Poong, the Joseon Psychiatrist",
    episodes: 22,
    duration: 67,
    watchedTime: "17h 52m",
    genres: "Drama, Comedy, Historical",
    type: "Anime",
  },
  {
    name: "Not Others",
    episodes: 12,
    duration: 60,
    watchedTime: "5h",
    genres: "Drama, Comedy",
    type: "Series",
  },
  {
    name: "Carnival Row",
    episodes: 18,
    duration: 55,
    watchedTime: "9h 10m",
    genres: "Mystery, Thriller",
    type: "Animation",
  },
  {
    name: "Assassination Classroom",
    episodes: 47,
    duration: 23,
    watchedTime: "10h 21m",
    genres: "Anime, Comedy, Action",
    type: "Donghua",
  },
  {
    name: "Secret Royal Inspector & Joy",
    episodes: 16,
    duration: 61,
    watchedTime: "7h 7m",
    genres: "Drama, Comedy, Romance",
    type: "KDrama",
  },
] as const;

function CompletedTable() {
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
                {item.episodes}
              </TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Episode Duration"
              >
                {item.duration} min
              </TableCell>

              <TableCell className="text-center">
                <SeriesType type={item.type} />
              </TableCell>
              <TableCell>{item.genres}</TableCell>

              <TableCell
                className="text-center tabular-nums"
                title="Watched Time"
              >
                {item.watchedTime}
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

export default CompletedTable;
