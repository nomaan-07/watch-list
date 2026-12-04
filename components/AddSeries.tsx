import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "./ui/textarea";

function AddSeries() {
  return (
    <Sheet>
      <SheetTrigger render={<Button>Add New Show</Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add New Show</SheetTitle>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="show-name">Show Name</Label>
            <Input id="show-name" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="total-episodes">total Episodes</Label>
            <Input type="number" id="total-episodes" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="watched-episodes">Watched Episodes</Label>
            <Input type="number" id="watched-episodes" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="release-status">release status</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="select release status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="completed">completed</SelectItem>
                <SelectItem value="ongoing">ongoing</SelectItem>
                <SelectItem value="airing">airing</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-3">
            <Label htmlFor="episode-duration">Episode Duration (minutes)</Label>
            <Input type="number" id="episode-duration" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="genres">Genres (space separated)</Label>
            <Input id="genres" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="description">description</Label>
            <Textarea id="description" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="downloaded">Downloaded</Label>
            <Select>
              <SelectTrigger id="downloaded">
                <SelectValue placeholder="Select download status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="partially">Partially</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <SheetFooter>
          <Button type="submit">Add Show</Button>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export default AddSeries;
