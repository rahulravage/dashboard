"use client"

import { Line, LineChart, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Legend } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

type TrendChartProps = {
  data: { month: string; realized: number; target: number }[],
  className?: string;
}

const chartConfig = {
  realized: {
    label: "Team A",
    color: "hsl(var(--chart-1))",
  },
  target: {
    label: "Team B",
    color: "hsl(var(--chart-2))",
  },
}

export default function TrendChart({ data, className }: TrendChartProps) {
  return (
    <Card className={cn("shadow-sm border-none", className)}>
      <CardHeader>
        <CardTitle>Website Visits</CardTitle>
        <CardDescription>Monthly unique visitors</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
             <Legend content={({ payload }) => {
              return (
                <div className="flex justify-end gap-4">
                  {payload?.map((item) => (
                     <div key={item.value} className="flex items-center gap-2 text-sm">
                       <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                       {item.value}
                     </div>
                   ))}
                </div>
              )
            }} />
            <Bar
              dataKey="target"
              fill="var(--color-target)"
              radius={4}
              barSize={10}
              name="Team B"
            />
            <Bar
              dataKey="realized"
              fill="var(--color-realized)"
              radius={4}
              barSize={10}
              name="Team A"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
