import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type GradientHeadingProps = ComponentProps<"h2"> & {
  as?: "h1" | "h2" | "h3";
};

export function GradientHeading({
  as: Tag = "h2",
  className,
  ...props
}: GradientHeadingProps) {
  return <Tag className={cn("gradient-heading", className)} {...props} />;
}
