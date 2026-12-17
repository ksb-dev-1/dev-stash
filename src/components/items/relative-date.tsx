"use client";

import { startTransition, useEffect, useState } from "react";

const DAY = 24 * 60 * 60 * 1000;

function formatRelativeDate(date: Date) {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  if (date >= startOfToday) return "Today";
  if (date.getTime() >= startOfToday.getTime() - DAY) return "Yesterday";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year:
      date.getFullYear() === startOfToday.getFullYear() ? undefined : "numeric",
  });
}

export function RelativeDate({ date }: { date: Date }) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    startTransition(() => setLabel(formatRelativeDate(date)));
  }, [date]);

  return <time dateTime={date.toISOString()}>{label}</time>;
}
