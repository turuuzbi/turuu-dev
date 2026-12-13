"use client";

import { useEffect, useState } from "react";

function ubTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ulaanbaatar",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

export default function UbClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(ubTime());
    const id = setInterval(() => setTime(ubTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return <span>Ulaanbaatar, UTC+8</span>;
  return (
    <span>
      It&apos;s {time} in Ulaanbaatar right now
    </span>
  );
}
