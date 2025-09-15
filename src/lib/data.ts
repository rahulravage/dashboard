import { DollarSign, Users, Activity, BarChart } from 'lucide-react';

export const kpiData = [
  {
    title: 'Total Realized Value',
    value: '$45,231.89',
    description: 'from last month',
    icon: DollarSign,
    change: 20.1,
  },
  {
    title: 'Active Customers',
    value: '+2350',
    description: 'from last month',
    icon: Users,
    change: 180.1,
  },
  {
    title: 'Adoption Rate',
    value: '82.4%',
    description: 'from last month',
    icon: BarChart,
    change: 12.2,
  },
  {
    title: 'Customer Health',
    value: '91%',
    description: 'since last quarter',
    icon: Activity,
    change: -2.3,
  },
];

export const trendData = [
    { month: "January", realized: 18600, target: 20000 },
    { month: "February", realized: 30500, target: 28000 },
    { month: "March", realized: 23700, target: 25000 },
    { month: "April", realized: 27800, target: 29000 },
    { month: "May", realized: 18900, target: 22000 },
    { month: "June", realized: 23900, target: 24000 },
    { month: "July", realized: 34900, target: 32000 },
    { month: "August", realized: 36200, target: 35000 },
    { month: "September", realized: 31200, target: 33000 },
    { month: "October", realized: 41300, target: 40000 },
    { month: "November", realized: 45231, target: 43000 },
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
