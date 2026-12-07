"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const styles = {
  watching: "bg-green-500/10 text-green-600",
  completed: "bg-blue-500/10 text-blue-600",
  stats: "bg-pink-500/10 text-pink-600",
};

const links = {
  watching: "/",
  completed: "/completed",
  stats: "/stats",
};

const labels = {
  watching: "currently watching",
  completed: "completed",
  stats: "stats",
};
interface NavLinkProps {
  type: "watching" | "completed" | "stats";
}

function NavLink({ type }: NavLinkProps) {
  const pathname = usePathname();

  const href = links[type];

  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors",
        isActive
          ? styles[type]
          : "text-muted-foreground hover:bg-background/70 hover:text-foreground",
      )}
    >
      {labels[type]}
    </Link>
  );
}

export default NavLink;
