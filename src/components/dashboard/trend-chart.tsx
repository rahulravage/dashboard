"use client"

import { Bar, BarChart, Line, LineChart, XAxis, YAxis, Tooltip } from "recharts"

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

type TrendChartProps = {
  data: { month: string; realized: number; target: number }[]
}

const chartConfig = {
  realized: {
    label: "Realized Value",
    color: "hsl(var(--chart-1))",
  },
  target: {
    label: "Target Value",
    color: "hsl(var(--chart-2))",
  },
}

export default function TrendChart({ data }: TrendChartProps) {
  return (
    <Card className="xl:col-span-2">
      <CardHeader>
        <CardTitle>Value Realization Trends</CardTitle>
        <CardDescription>Monthly realized vs. target value.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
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
              tickFormatter={(value) => `$${value/1000}k`}
            />
            <Tooltip cursor={false} content={<ChartTooltipContent indicator="line" formatter={(value, name) => `$${(Number(value)/1000).toFixed(0)}k`}/>} />
            <Line
              dataKey="realized"
              type="monotone"
              stroke="var(--color-realized)"
              strokeWidth={2}
              dot={true}
            />
            <Line
              dataKey="target"
              type="monotone"
              stroke="var(--color-target)"
              strokeWidth={2}
              dot={false}
              strokeDasharray="4 4"
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
