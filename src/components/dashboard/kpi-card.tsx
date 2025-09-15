import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type KpiCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  change: number;
  cardIndex: number;
}

const cardColors = [
  "bg-blue-100 dark:bg-blue-900/50",
  "bg-green-100 dark:bg-green-900/50",
  "bg-yellow-100 dark:bg-yellow-900/50",
  "bg-red-100 dark:bg-red-900/50",
]

const iconColors = [
  "text-blue-500",
  "text-green-500",
  "text-yellow-500",
  "text-red-500",
]

export default function KpiCard({ title, value, description, icon: Icon, change, cardIndex }: KpiCardProps) {
  return (
    <Card className={cn("border-none shadow-sm", cardColors[cardIndex % cardColors.length])}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        <div className="relative">
          <div className={cn("absolute inset-0 rounded-full opacity-30", cardColors[cardIndex % cardColors.length])} style={{ filter: 'blur(8px)' }}></div>
          <div className={cn("relative h-8 w-8 rounded-full flex items-center justify-center", iconColors[cardIndex % iconColors.length])}>
             <div className="absolute inset-0 bg-current opacity-20 rounded-full"></div>
            <Icon className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        <p className={cn(
          "text-xs text-muted-foreground",
        )}>
          {change > 0 ? '+' : ''}{change}% {description}
        </p>
      </CardContent>
    </Card>
  )
}
