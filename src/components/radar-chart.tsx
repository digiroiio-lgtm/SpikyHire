"use client";

import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

export interface RadarMetric {
  metric: string;
  value: number;
}

export function RadarChart({ data }: { data: RadarMetric[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={data} margin={{ top: 10, bottom: 10, left: 0, right: 0 }}>
          <PolarGrid stroke="rgba(255,255,255,0.25)" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: "currentColor", fontSize: 11 }}
          />
          <Radar
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.35}
            strokeWidth={2}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
