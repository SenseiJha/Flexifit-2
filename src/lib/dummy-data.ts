export const DUMMY_STATS = {
  todayBookings: 84,
  todayRevenue: 1250,
  activeMembers: 312,
};

export const DUMMY_BOOKINGS_CHART_DATA = [
  { day: 'Mon', bookings: Math.floor(Math.random() * 50) + 20 },
  { day: 'Tue', bookings: Math.floor(Math.random() * 50) + 25 },
  { day: 'Wed', bookings: Math.floor(Math.random() * 50) + 30 },
  { day: 'Thu', bookings: Math.floor(Math.random() * 50) + 40 },
  { day: 'Fri', bookings: Math.floor(Math.random() * 50) + 50 },
  { day: 'Sat', bookings: Math.floor(Math.random() * 50) + 70 },
  { day: 'Sun', bookings: Math.floor(Math.random() * 50) + 65 },
];

export const DUMMY_RECENT_BOOKINGS = [
  {
    id: 1,
    name: 'Liam Johnson',
    email: 'liam@example.com',
    amount: 15.0,
    time: '9:30 AM',
    avatarUrl: 'https://picsum.photos/seed/101/40/40',
  },
  {
    id: 2,
    name: 'Olivia Smith',
    email: 'olivia@example.com',
    amount: 25.0,
    time: '10:00 AM',
    avatarUrl: 'https://picsum.photos/seed/102/40/40',
  },
  {
    id: 3,
    name: 'Noah Williams',
    email: 'noah@example.com',
    amount: 15.0,
    time: '10:15 AM',
    avatarUrl: 'https://picsum.photos/seed/103/40/40',
  },
  {
    id: 4,
    name: 'Emma Brown',
    email: 'emma@example.com',
    amount: 20.0,
    time: '11:00 AM',
    avatarUrl: 'https://picsum.photos/seed/104/40/40',
  },
  {
    id: 5,
    name: 'Ava Jones',
    email: 'ava@example.com',
    amount: 15.0,
    time: '11:30 AM',
    avatarUrl: 'https://picsum.photos/seed/105/40/40',
  },
];
