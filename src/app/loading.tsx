import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      {/* Sidebar Skeleton */}
      <div className="fixed inset-y-0 left-0 z-10 hidden w-16 flex-col border-r bg-background sm:flex p-4 gap-4">
         <Skeleton className="h-8 w-8 rounded-full" />
         <div className="flex flex-col items-center gap-2 border-y border-border/10 py-4">
            <Skeleton className="h-16 w-16 rounded-full" />
         </div>
         <div className="flex flex-col gap-2">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-8 w-8 rounded-lg" />
         </div>
         <div className="mt-auto flex flex-col gap-2">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-8 w-8 rounded-lg" />
         </div>
      </div>

      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-20">
        {/* Header Skeleton */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <div className="flex-1">
            <Skeleton className="h-6 w-48" />
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          {/* KPI Cards Skeleton */}
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="border-none">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    <Skeleton className="h-4 w-24" />
                  </CardTitle>
                  <Skeleton className="h-8 w-8 rounded-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-20 mb-2" />
                  <Skeleton className="h-3 w-28" />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Skeleton */}
          <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
            <Card className="lg:col-span-3 border-none">
              <CardHeader>
                <CardTitle><Skeleton className="h-6 w-32" /></CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <Skeleton className="h-[300px] w-full" />
              </CardContent>
            </Card>
            <Card className="lg:col-span-2 border-none">
              <CardHeader>
                <CardTitle><Skeleton className="h-6 w-24" /></CardTitle>
              </CardHeader>
              <CardContent>
                 <Skeleton className="h-[300px] w-full" />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
