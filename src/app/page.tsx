import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import KpiCard from '@/components/dashboard/kpi-card';
import { kpiData, trendData, tableData, alerts } from '@/lib/data';
import TrendChart from '@/components/dashboard/trend-chart';
import ValueRealizationTable from '@/components/dashboard/value-realization-table';
import AlertsCard from '@/components/dashboard/alerts-card';
import PredictiveAnalysis from '@/components/dashboard/predictive-analysis';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebar />
      </Sidebar>
      <SidebarInset>
        <div className="flex min-h-screen w-full flex-col">
          <Header />
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
              {kpiData.map((kpi) => (
                <KpiCard key={kpi.title} {...kpi} />
              ))}
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
              <TrendChart data={trendData} />
              <div className="xl:col-span-1">
                <PredictiveAnalysis />
              </div>
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
              <ValueRealizationTable data={tableData} />
              <AlertsCard alerts={alerts} />
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
