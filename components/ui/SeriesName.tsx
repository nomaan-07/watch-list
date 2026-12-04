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
  downloaded: "yes" | "partially" | "no";
}

function SeriesName({ name, downloaded }: SeriesNameProps) {
  return (
    <span
      className={cn("font-medium capitalize", downloadedClasses[downloaded])}
      title={downloadedTitles[downloaded]}
    >
      {name}
    </span>
  );
}

export default SeriesName;
