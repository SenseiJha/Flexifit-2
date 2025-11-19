import Image from 'next/image';
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Header } from '@/components/dashboard/header';
import { GreetingCard } from '@/components/dashboard/greeting-card';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { BookingsChart } from '@/components/dashboard/bookings-chart';
import { RecentBookings } from '@/components/dashboard/recent-bookings';
import { FlexiFitLogo } from '@/components/icons';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <a href="/" className="flex items-center gap-2">
            <FlexiFitLogo className="size-8 text-accent" />
            <h1 className="text-xl font-bold text-sidebar-foreground font-headline">FlexiFit</h1>
          </a>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter>
          {/* Footer content if any */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <GreetingCard />
            <StatsCards />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <BookingsChart />
            </div>
            <div className="xl:col-span-1">
              <RecentBookings />
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
