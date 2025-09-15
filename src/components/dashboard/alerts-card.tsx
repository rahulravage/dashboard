import { Bell, AlertTriangle, CheckCircle2 } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "../ui/button";

type Alert = {
  title: string;
  description: string;
  type: 'warning' | 'info';
};

type AlertsCardProps = {
  alerts: Alert[];
};

const alertIcons = {
  warning: <AlertTriangle className="h-4 w-4 text-accent" />,
  info: <CheckCircle2 className="h-4 w-4 text-green-500" />,
};

export default function AlertsCard({ alerts }: AlertsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle>Alerts</CardTitle>
            <CardDescription>
                Key performance indicators and system notifications.
            </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
            <a href="#">
                View All
                <Bell className="h-4 w-4" />
            </a>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-4">
        {alerts.map((alert, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="rounded-full bg-background p-2 border">
                {alertIcons[alert.type]}
            </div>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">
                {alert.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {alert.description}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
