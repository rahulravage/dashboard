import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";

type TableData = {
  project: string;
  status: 'On Track' | 'At Risk' | 'Completed';
  realizedValue: number;
  targetValue: number;
};

type ValueRealizationTableProps = {
  data: TableData[];
};

const statusVariantMap: { [key: string]: "default" | "destructive" | "secondary" } = {
    'Completed': 'default',
    'On Track': 'secondary',
    'At Risk': 'destructive'
}


export default function ValueRealizationTable({ data }: ValueRealizationTableProps) {
  return (
    <Card className="xl:col-span-2">
      <CardHeader>
        <CardTitle>Project Value Realization</CardTitle>
        <CardDescription>
          An overview of value realization across key projects.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Realized Value</TableHead>
              <TableHead className="text-right">Progress</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.project}>
                <TableCell>
                  <div className="font-medium">{row.project}</div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariantMap[row.status] || 'default'}>{row.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  ${row.realizedValue.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                    {((row.realizedValue / row.targetValue) * 100).toFixed(0)}%
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
