import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DUMMY_RECENT_BOOKINGS } from '@/lib/dummy-data';
import { Button } from '../ui/button';
import { ArrowUpRight } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

export function RecentBookings() {
  return (
    <Card className="shadow-md h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>You have {DUMMY_RECENT_BOOKINGS.length} new bookings today.</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
                <a href="#">
                    View All
                    <ArrowUpRight className="h-4 w-4 ml-2" />
                </a>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[360px]">
            <div className="space-y-6">
            {DUMMY_RECENT_BOOKINGS.map((booking) => (
                <div key={booking.id} className="flex items-center gap-4">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={booking.avatarUrl} alt={booking.name} />
                    <AvatarFallback>{booking.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1 flex-1">
                    <p className="text-sm font-medium leading-none">{booking.name}</p>
                    <p className="text-sm text-muted-foreground">{booking.email}</p>
                </div>
                <div className="font-medium text-right">
                    <p>+${booking.amount.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">{booking.time}</p>
                </div>
                </div>
            ))}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
