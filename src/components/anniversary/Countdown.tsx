import { useEffect, useState } from "react";

import { getCountdownParts, type CountdownParts } from "@/lib/anniversary-time";

const emptyCountdown: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  complete: false,
};

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = now === null ? emptyCountdown : getCountdownParts(now);
  const units: Array<[string, number]> = [
    ["days", countdown.days],
    ["hours", countdown.hours],
    ["minutes", countdown.minutes],
    ["seconds", countdown.seconds],
  ];

  return (
    <div className="countdown-row" aria-label="Countdown to January 1, 2027" aria-live="off">
      {units.map(([label, amount]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-value">{String(amount).padStart(2, "0")}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}