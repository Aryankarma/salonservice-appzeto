export interface Salon {
  id: string;
  name: string;
  location: string;
  distance: number;
  rating: number;
  image?: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  salon: Salon;
  discount: string;
  color: string;
  dayInfo?: string;
}

export interface Booking {
  id: string;
  salonName: string;
  service: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  type: 'at-salon' | 'at-home';
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  category: string;
}

export const mockDeals: Deal[] = [
  {
    id: '1',
    title: 'UPTO 80% OFF on Hair Services',
    description: 'Get amazing discounts on all hair services',
    salon: {
      id: 's1',
      name: 'Dasho Sapphire Sec 90 Gurugram',
      location: 'Dasho Sapphire Sector 90, Gurugram',
      distance: 639.86,
      rating: 5,
    },
    discount: '80% OFF',
    color: 'bg-slate-500', // Grey
  },
  {
    id: '2',
    title: 'UPTO 80% OFF on Skin Services',
    description: 'Pamper yourself with skin treatments',
    salon: {
      id: 's2',
      name: 'Dasho Urbana',
      location: 'Dasho Urbana, Sector 67, Gurugram',
      distance: 640.75,
      rating: 0,
    },
    discount: '80% OFF',
    color: 'bg-yellow-600', // Gold/Brown
  },
  {
    id: '3',
    title: 'FREE HAIRCUT Monday to Friday For Womens',
    description: 'Special offer for women',
    salon: {
      id: 's3',
      name: 'Dasho Bhutani City Center',
      location: 'Dasho Bhutani City Center, Sector 150',
      distance: 654.03,
      rating: 4.8,
    },
    discount: 'FREE',
    color: 'bg-rose-400', // Pinkish
    dayInfo: 'Mon-Fri',
  },
];

export const mockSalons: Salon[] = [
  {
    id: 's1',
    name: 'Dasho Sapphire',
    location: 'Sector 90, Gurugram',
    distance: 2.5,
    rating: 5,
  },
  {
    id: 's2',
    name: 'Dasho Urbana',
    location: 'Sector 67, Gurugram',
    distance: 3.2,
    rating: 4.5,
  },
  {
    id: 's3',
    name: 'Dasho Bhutani City Center',
    location: 'Sector 150',
    distance: 5.1,
    rating: 4.8,
  },
  {
    id: 's4',
    name: 'Dasho Downtown',
    location: 'Sector 29, Gurugram',
    distance: 1.8,
    rating: 4.7,
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    salonName: 'indistylo Sapphire',
    service: 'Haircut & Styling',
    date: '2024-01-20',
    time: '10:00 AM',
    status: 'upcoming',
    type: 'at-salon',
  },
  {
    id: 'b2',
    salonName: 'Home Service',
    service: 'Facial & Clean-up',
    date: '2024-01-18',
    time: '2:00 PM',
    status: 'completed',
    type: 'at-home',
  },
  {
    id: 'b3',
    salonName: 'indistylo Urbana',
    service: 'Hair Spa',
    date: '2024-01-15',
    time: '11:00 AM',
    status: 'completed',
    type: 'at-salon',
  },
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Premium Hair Serum',
    price: 599,
    category: 'Hair Care',
  },
  {
    id: 'p2',
    name: 'Face Cleanser',
    price: 349,
    category: 'Skin Care',
  },
  {
    id: 'p3',
    name: 'Hair Trimmer',
    price: 1299,
    category: 'Grooming',
  },
  {
    id: 'p4',
    name: 'Moisturizer',
    price: 449,
    category: 'Skin Care',
  },
];

export const userLocation = 'New Palasia';

