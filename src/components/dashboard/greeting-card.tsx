'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { personalizedMotivationalGreeting } from '@/ai/flows/personalized-motivational-greeting';
import { Sparkles } from 'lucide-react';

export function GreetingCard() {
  const [greeting, setGreeting] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGreeting() {
      try {
        setLoading(true);
        // Mock provider data to fit the existing AI flow
        const providerData = {
          userName: 'Jane', // Center owner's name
          streak: 5, // Days logged in streak
          points: 12500, // Total revenue or a similar metric
          lastActivity: 'checking bookings',
          preferredActivity: 'managing slots',
        };
        const result = await personalizedMotivationalGreeting(providerData);
        setGreeting(result.greeting);
      } catch (error) {
        console.error('Error fetching motivational greeting:', error);
        // Fallback greeting
        setGreeting("Let's make today a great day for your business!");
      } finally {
        setLoading(false);
      }
    }

    fetchGreeting();
  }, []);

  return (
    <Card className="sm:col-span-2 lg:col-span-1 bg-primary text-primary-foreground overflow-hidden shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
            <h3 className="text-2xl font-headline">Welcome back, Jane!</h3>
            <Sparkles className="h-6 w-6 text-accent" />
        </div>
        
        {loading ? (
          <div className="mt-2 space-y-2">
            <Skeleton className="h-4 w-5/6 bg-primary-foreground/20" />
            <Skeleton className="h-4 w-3/4 bg-primary-foreground/20" />
          </div>
        ) : (
          <p className="mt-2 text-sm text-primary-foreground/80">{greeting}</p>
        )}
      </CardContent>
    </Card>
  );
}
