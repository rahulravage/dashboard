import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import KpiCard from '@/components/dashboard/kpi-card';
import { kpiData, trendData } from '@/lib/data';
import TrendChart from '@/components/dashboard/trend-chart';
import CurrentVisitsChart from '@/components/dashboard/current-visits-chart';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="sidebar">
        <AppSidebar />
      </Sidebar>
      <SidebarInset>
        <div className="flex min-h-screen w-full flex-col">
          <Header />
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
              {kpiData.map((kpi, index) => (
                <KpiCard key={kpi.title} {...kpi} cardIndex={index} />
              ))}
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
              <TrendChart data={trendData} className="lg:col-span-3"/>
              <CurrentVisitsChart className="lg:col-span-2"/>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
