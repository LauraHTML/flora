"use client";
import { Link as LinkPrimitive } from "react-aria-components";
import { cx } from "@/lib/primitive"

export function Link({
  className,
  ref,
  ...props
}) {
  return (
    <LinkPrimitive
      ref={ref}
      className={cx([
        "font-medium text-(--text)",
        "outline-0 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring forced-colors:outline-[Highlight]",
        "disabled:cursor-default disabled:opacity-50 forced-colors:disabled:text-[GrayText]",
        "href" in props && "cursor-pointer",
      ], className)}
      {...props} />
  );
}
