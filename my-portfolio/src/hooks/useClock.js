import { useEffect, useState } from "react";

function getClockSnapshot(timeZone) {
  const now = new Date();
  const time = now.toLocaleTimeString("en-GB", { timeZone, hour12: false });
  const shortTime = time.slice(0, 5);
  const date = now.toLocaleDateString("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const hourStr = now.toLocaleTimeString("en-GB", {
    timeZone,
    hour: "2-digit",
    hour12: false,
  });
  const hour = Number.parseInt(hourStr, 10) % 24;

  let scene = "day";
  let greeting = "Good afternoon";
  if (hour >= 5 && hour < 8) {
    scene = "dawn";
    greeting = "Early morning build";
  } else if (hour >= 8 && hour < 17) {
    scene = "day";
    greeting = hour < 12 ? "Good morning" : "Good afternoon";
  } else if (hour >= 17 && hour < 20) {
    scene = "dusk";
    greeting = "Golden hour";
  } else {
    scene = "night";
    greeting = hour >= 20 ? "Good evening" : "Late night coding";
  }

  return { time, shortTime, date, hour, scene, greeting };
}

export default function useClock(timeZone) {
  const [snap, setSnap] = useState(() => getClockSnapshot(timeZone));

  useEffect(() => {
    setSnap(getClockSnapshot(timeZone));
    const id = setInterval(() => setSnap(getClockSnapshot(timeZone)), 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return snap;
}
