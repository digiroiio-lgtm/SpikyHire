"use client";

import * as React from "react";

interface TimerBarProps {
  durationMinutes: number;
  startedAt: number;
  onExpire?: () => void;
}

export function TimerBar({ durationMinutes, startedAt, onExpire }: TimerBarProps) {
  const [remaining, setRemaining] = React.useState(durationMinutes * 60);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const left = Math.max(durationMinutes * 60 - elapsed, 0);
      setRemaining(left);
      if (left === 0) {
        onExpire?.();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [durationMinutes, startedAt, onExpire]);

  const progress = (remaining / (durationMinutes * 60)) * 100;
  const minutes = Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
        <span>Time Remaining</span>
        <span>
          {minutes}:{seconds}
        </span>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div
          style={{ width: `${progress}%` }}
          className="h-full rounded-full bg-brand transition-[width] duration-500"
        />
      </div>
    </div>
  );
}
