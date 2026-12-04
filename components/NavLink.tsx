"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const types = {
  watching: "bg-green-500/10 text-green-600",
  completed: "bg-blue-500/10 text-blue-600",
};

interface NavLinkProps {
  type: "watching" | "completed";
}

function NavLink({ type }: NavLinkProps) {
  const pathname = usePathname();

  const href = type === "watching" ? "/" : "/completed";
  const label = type === "watching" ? "Currently Watching" : "Completed";

  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-colors",
        isActive
          ? types[type]
          : "text-muted-foreground hover:bg-background/70 hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
}

export default NavLink;
