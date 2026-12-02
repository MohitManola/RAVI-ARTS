import React from "react";
import { getRotatedHeading } from "@/lib/headingRotation";

interface RotatingHeadingProps {
  pageKey: string;
  headings: readonly string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function RotatingHeading({
  pageKey,
  headings,
  className,
  as: Tag = "h1",
}: RotatingHeadingProps) {
  const activeHeading = getRotatedHeading(headings, pageKey);
  return <Tag className={className}>{activeHeading}</Tag>;
}

