import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { GrowthChartConfig } from "@/data/books";

export default function GrowthChart({ chart }: { chart: GrowthChartConfig }) {
  return (
    <figure className="not-prose my-10 rounded-lg border border-border bg-card p-5 md:p-8">
      <figcaption className="mb-6">
        <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{chart.title}</h3>
        <p className="font-mono text-xs text-muted-foreground">{chart.caption}</p>
      </figcaption>
      <div className="h-72 md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chart.data} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="year"
              stroke="hsl(var(--muted-foreground))"
              tick={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
              tickLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              tick={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
              tickLine={false}
              tickFormatter={(v) => `$${v}B`}
              width={48}
            />
            <Tooltip
              formatter={(value: number, name: string) => [`$${value}B`, name]}
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Legend
              wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: "12px", paddingTop: "12px" }}
            />
            {chart.series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={s.color}
                strokeWidth={2.5}
                dot={{ r: 3, fill: s.color, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
