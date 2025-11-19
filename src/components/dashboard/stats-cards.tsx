import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarCheck2, Users, Wallet, TrendingUp } from 'lucide-react';
import { DUMMY_STATS } from '@/lib/dummy-data';

const statItems = [
  {
    title: "Today's Bookings",
    value: DUMMY_STATS.todayBookings,
    change: "+15%",
    icon: CalendarCheck2,
    color: "text-accent",
  },
  {
    title: "Today's Revenue",
    value: `$${DUMMY_STATS.todayRevenue.toLocaleString()}`,
    change: "+8%",
    icon: Wallet,
    color: "text-green-500",
  },
  {
    title: 'Active Members',
    value: DUMMY_STATS.activeMembers,
    change: "+2 new",
    icon: Users,
    color: "text-blue-500",
  },
];

export function StatsCards() {
  return (
    <>
      {statItems.map((item) => (
        <Card key={item.title} className="shadow-md transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
            <item.icon className={`h-5 w-5 ${item.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-green-500"/>
                <span className="text-green-500 font-semibold">{item.change}</span>
                &nbsp;from last week
            </p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
