import { Header } from '../components/Header';
import { mockSalons } from '../services/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Search, Filter } from 'lucide-react';

export function AtSalonPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />

      <main className="px-4 py-4 space-y-4">
        {/* Search and Filter */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search salons..."
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" size="icon" className="w-10 h-10">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Hair', 'Skin', 'Nails', 'Spa'].map((category) => (
            <Button
              key={category}
              variant={category === 'All' ? 'default' : 'outline'}
              size="sm"
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Salons List */}
        <section>
          <h3 className="text-lg font-semibold mb-4">Nearby Salons</h3>
          <div className="space-y-4">
            {mockSalons.map((salon) => (
              <Card key={salon.id} className="cursor-pointer hover:bg-muted transition-colors">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">💇</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base mb-1">{salon.name}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{salon.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{salon.rating}</span>
                          </div>
                          <span className="text-muted-foreground">
                            {salon.distance} km away
                          </span>
                        </div>
                        <Button size="sm">Book</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Popular Services */}
        <section>
          <h3 className="text-lg font-semibold mb-4">Popular Services</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              'Haircut & Styling',
              'Hair Spa',
              'Facial',
              'Hair Color',
              'Manicure',
              'Pedicure',
            ].map((service) => (
              <Card key={service} className="cursor-pointer hover:bg-muted transition-colors">
                <CardContent className="p-3 text-center">
                  <p className="text-sm font-medium">{service}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

