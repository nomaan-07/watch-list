const types = {
  Anime: "text-purple-700",
  Animation: "text-amber-600",
  Series: "text-blue-500",
  KDrama: "text-red-700",
  Donghua: "text-emerald-600",
};

interface SeriesTypeProps {
  type: "Anime" | "Animation" | "Series" | "KDrama" | "Donghua";
}

function SeriesType({ type }: SeriesTypeProps) {
  return <span className={types[type]}>{type}</span>;
}

export default SeriesType;
