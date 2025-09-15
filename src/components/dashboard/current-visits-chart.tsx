"use client"

import { Pie, PieChart, Cell } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

const data = [
  { name: 'Mobile', value: 400, color: 'hsl(var(--chart-1))' },
  { name: 'Desktop', value: 300, color: 'hsl(var(--chart-2))' },
  { name: 'Tablet', value: 300, color: 'hsl(var(--chart-3))' },
  { name: 'Other', value: 200, color: 'hsl(var(--chart-4))' },
];

export default function CurrentVisitsChart({ className }: { className?: string }) {
  return (
    <Card className={cn("shadow-sm border-none", className)}>
      <CardHeader>
        <CardTitle>Current Visits</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[300px] w-full">
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                >
                    {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
            </PieChart>
        </ChartContainer>
        <div className="grid grid-cols-2 gap-4 mt-4">
            {data.map(item => (
                <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}
