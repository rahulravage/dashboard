import { DollarSign, Users, Activity, TrendingUp } from 'lucide-react';

export const kpiData = [
  {
    title: 'Monthly Sales',
    value: '714k',
    description: 'vs. last month',
    icon: TrendingUp,
    change: 12,
  },
  {
    title: 'Total Sales',
    value: '1.35m',
    description: 'vs. last month',
    icon: DollarSign,
    change: -2.1,
  },
  {
    title: 'Total Order',
    value: '1.72m',
    description: 'vs. last month',
    icon: Users,
    change: 5.6,
  },
  {
    title: 'New Customer',
    value: '234',
    description: 'vs. last month',
    icon: Activity,
    change: -1.2,
  },
];

export const trendData = [
    { month: "Jan", realized: 186, target: 80 },
    { month: "Feb", realized: 305, target: 200 },
    { month: "Mar", realized: 237, target: 120 },
    { month: "Apr", realized: 278, target: 180 },
    { month: "May", realized: 189, target: 100 },
    { month: "Jun", realized: 239, target: 150 },
    { month: "Jul", realized: 349, target: 220 },
    { month: "Aug", realized: 200, target: 180 },
    { month: "Sep", realized: 280, target: 250 },
    { month: "Oct", realized: 190, target: 150 },
    { month: "Nov", realized: 240, target: 200 },
    { month: "Dec", realized: 300, target: 280 },
];

export const tableData = [
  {
    project: 'Project Phoenix',
    status: 'On Track',
    realizedValue: 250000,
    targetValue: 300000,
  },
  {
    project: 'Project Titan',
    status: 'Completed',
    realizedValue: 500000,
    targetValue: 500000,
  },
  {
    project: 'Project Nova',
    status: 'At Risk',
    realizedValue: 50000,
    targetValue: 150000,
  },
  {
    project: 'Project Galaxy',
    status: 'On Track',
    realizedValue: 120000,
    targetValue: 150000,
  },
   {
    project: 'Project Comet',
    status: 'Completed',
    realizedValue: 75000,
    targetValue: 75000,
  },
];

export const alerts = [
  {
    title: 'Customer Health Score Drop',
    description: 'Enterprise client "Innovate Inc." health score dropped by 15 points.',
    type: 'warning' as const,
  },
  {
    title: 'Value Gap Identified',
    description: 'Product usage for "Data Analytics Suite" is 30% below target for Q4.',
    type: 'warning' as const,
  },
  {
    title: 'Renewal Success',
    description: 'Global Tech successfully renewed their contract, realizing 110% of target value.',
    type: 'info' as const,
  },
];
