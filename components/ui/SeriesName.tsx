import { DownloadedType } from "@/types";
import { cn } from "cn";

const downloadedClasses = {
  yes: "text-green-600",
  partially: "text-yellow-600",
  no: "text-red-600",
};

const downloadedTitles = {
  yes: "Downloaded",
  partially: "Partially Downloaded",
  no: "Not Downloaded",
};

interface SeriesNameProps {
  name: string;
  downloaded: DownloadedType;
  isCompleted: boolean;
}

function SeriesName({ name, downloaded, isCompleted }: SeriesNameProps) {
  return (
    <span
      className={cn(
        "font-medium capitalize",
        isCompleted ? "text-gray-500" : downloadedClasses[downloaded],
      )}
      title={isCompleted ? "Completed" : downloadedTitles[downloaded]}
    >
      {name}
    </span>
  );
}

export default SeriesName;
