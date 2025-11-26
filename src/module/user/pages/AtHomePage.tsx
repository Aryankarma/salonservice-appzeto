import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Header } from '../components/Header';

// Mock Data
const categories = [
  { id: 1, name: 'Haircut & styling', image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=200' },
  { id: 2, name: 'Facials & Cleanups', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=200' },
  { id: 3, name: 'Shave & Beard', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d6d4e84?auto=format&fit=crop&q=80&w=200' },
  { id: 4, name: 'Hand & Feet', image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=200' },
];

const packages = [
  {
    id: 1,
    title: 'Premium Grooming',
    subtitle: 'Haircut & Beard/Shaving\n15 Minutes Head Massage\n( Aromamagic Olive Oil).',
    price: 549,
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 2,
    title: 'Gentleman Special',
    subtitle: 'Haircut\nHair Color\nTouchup',
    price: 849,
    image: 'https://images.unsplash.com/photo-1593702295094-aea8c5c13d73?auto=format&fit=crop&q=80&w=200',
  },
];

export function AtHomePage() {
  const [gender, setGender] = useState<'male' | 'female'>('male');

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground">
      <Header />
      {/* Banner Section */}
      <div className="relative w-full h-64 overflow-hidden bg-gradient-to-r from-background to-secondary/20">
        <div className="absolute inset-0 flex items-center justify-between px-6">
          <div className="z-10 max-w-[60%] space-y-2">
            <h1 className="text-3xl font-bold leading-tight">
              Transform your look <span className="text-primary">At-Home !</span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Get professional grooming services with Billu's Salon App.
            </p>
          </div>
          <div className="relative w-[40%] h-full">
            {/* Placeholder for the barber image from screenshot */}
            <img
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=400"
              alt="Barber"
              className="object-cover w-full h-full opacity-90 mask-image-gradient"
              style={{ maskImage: 'linear-gradient(to right, transparent, black 20%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%)' }}
            />
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-8">
        {/* Gender Selection */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-medium">Select Gender</span>
          <div className="flex items-center gap-3 bg-card p-1 rounded-full border border-border">
            <button
              onClick={() => setGender('male')}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                gender === 'male' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Male
            </button>
            <button
              onClick={() => setGender('female')}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                gender === 'female' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Female
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <div key={cat.id} className="flex flex-col items-center gap-2 min-w-[100px] cursor-pointer group">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-card border border-border group-hover:border-primary transition-colors">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className={cn("text-xs text-center font-medium", cat.id === 1 ? "text-primary" : "text-muted-foreground")}>
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Packages */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Grab Exciting Packages</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {packages.map((pkg) => (
              <Card key={pkg.id} className="min-w-[300px] bg-card border-border">
                <CardContent className="p-4 flex gap-4">
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-base">{pkg.title}</h3>
                    <p className="text-xs text-muted-foreground whitespace-pre-line leading-relaxed">
                      {pkg.subtitle}
                    </p>
                    <button className="text-xs text-primary font-medium hover:underline">
                      Offer Details
                    </button>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-bold text-green-500">₹ {pkg.price}</span>
                      <Button size="sm" className="h-8 bg-primary text-primary-foreground hover:bg-primary/90">
                        Buy Now
                      </Button>
                    </div>
                  </div>
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="pt-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search"
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-card border border-border focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
