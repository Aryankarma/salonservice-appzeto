export interface Salon {
  id: string;
  name: string;
  location: string;
  distance: number;
  rating: number;
  image?: string;
  price: number;
  category?: string[];
  gender?: 'male' | 'female' | 'both';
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
  status: 'upcoming' | 'completed' | 'cancelled' | 'missed';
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
      price: 100,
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
      price: 100,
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
      price: 100,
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
    price: 100,
    category: ['Hair', 'Skin', 'Nails'],
    gender: 'both',
  },
  {
    id: 's2',
    name: 'Dasho Urbana',
    location: 'Sector 67, Gurugram',
    distance: 3.2,
    rating: 4.5,
    price: 150,
    category: ['Hair', 'Spa'],
    gender: 'female',
  },
  {
    id: 's3',
    name: 'Dasho Bhutani City Center',
    location: 'Sector 150',
    distance: 5.1,
    rating: 4.8,
    price: 120,
    category: ['Hair', 'Skin', 'Nails', 'Spa'],
    gender: 'both',
  },
  {
    id: 's4',
    name: 'Dasho Downtown',
    location: 'Sector 29, Gurugram',
    distance: 1.8,
    rating: 4.7,
    price: 200,
    category: ['Hair', 'Skin'],
    gender: 'male',
  },
  {
    id: 's5',
    name: 'Dasho Premium',
    location: 'Sector 43, Gurugram',
    distance: 4.2,
    rating: 4.9,
    price: 250,
    category: ['Hair', 'Skin', 'Spa'],
    gender: 'female',
  },
  {
    id: 's6',
    name: 'Dasho Elite',
    location: 'Sector 56, Gurugram',
    distance: 3.8,
    rating: 4.6,
    price: 180,
    category: ['Hair', 'Nails', 'Spa'],
    gender: 'both',
  },
  {
    id: 's7',
    name: 'Dasho Classic',
    location: 'Sector 15, Gurugram',
    distance: 2.1,
    rating: 4.4,
    price: 130,
    category: ['Hair', 'Skin', 'Nails'],
    gender: 'male',
  },
  {
    id: 's8',
    name: 'Dasho Luxe',
    location: 'Sector 102, Gurugram',
    distance: 6.5,
    rating: 5,
    price: 300,
    category: ['Hair', 'Skin', 'Nails', 'Spa'],
    gender: 'female',
  },
  {
    id: 's9',
    name: 'Dasho Express',
    location: 'Sector 18, Gurugram',
    distance: 1.5,
    rating: 4.3,
    price: 90,
    category: ['Hair', 'Nails'],
    gender: 'male',
  },
  {
    id: 's10',
    name: 'Dasho Signature',
    location: 'Sector 49, Gurugram',
    distance: 4.8,
    rating: 4.7,
    price: 220,
    category: ['Hair', 'Skin', 'Spa'],
    gender: 'both',
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    salonName: 'IndiStylo Sapphire',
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
    salonName: 'IndiStylo Urbana',
    service: 'Hair Spa',
    date: '2024-01-15',
    time: '11:00 AM',
    status: 'completed',
    type: 'at-salon',
  },
  {
    id: 'b4',
    salonName: 'IndiStylo City Center',
    service: 'Haircut & Beard Trim',
    date: '2024-01-12',
    time: '3:00 PM',
    status: 'cancelled',
    type: 'at-salon',
  },
  {
    id: 'b5',
    salonName: 'Home Service',
    service: 'Full Body Massage',
    date: '2024-01-10',
    time: '4:00 PM',
    status: 'missed',
    type: 'at-home',
  },
  {
    id: 'b6',
    salonName: 'IndiStylo Platinum',
    service: 'Keratin Treatment',
    date: '2024-02-05',
    time: '1:30 PM',
    status: 'upcoming',
    type: 'at-salon',
  },
  {
    id: 'b7',
    salonName: 'IndiStylo Elite',
    service: 'Bridal Makeup Trial',
    date: '2023-12-28',
    time: '9:00 AM',
    status: 'completed',
    type: 'at-salon',
  },
  {
    id: 'b8',
    salonName: 'Home Luxe Service',
    service: 'Spa Pedicure',
    date: '2024-01-25',
    time: '5:30 PM',
    status: 'cancelled',
    type: 'at-home',
  },
  {
    id: 'b9',
    salonName: 'IndiStylo Signature',
    service: 'Skin Glow Therapy',
    date: '2024-01-08',
    time: '12:00 PM',
    status: 'missed',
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

