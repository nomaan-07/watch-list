import { cn } from "cn";

const downloadedClasses = {
  Yes: "text-green-600",
  Partially: "text-yellow-600",
  No: "text-red-600",
};

const downloadedTitles = {
  Yes: "Downloaded",
  Partially: "Partially Downloaded",
  No: "Not Downloaded",
};

interface SeriesNameProps {
  name: string;
  downloaded: "Yes" | "Partially" | "No";
}

function SeriesName({ name, downloaded }: SeriesNameProps) {
  return (
    <span
      className={cn("font-medium", downloadedClasses[downloaded])}
      title={downloadedTitles[downloaded]}
    >
      {name}
    </span>
  );
}

export default SeriesName;
