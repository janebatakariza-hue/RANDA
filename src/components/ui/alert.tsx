import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Alert({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="status" className={cn("relative w-full rounded-lg border border-border p-4 text-sm", className)} {...props} />;
}
