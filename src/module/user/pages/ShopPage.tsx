import { Header } from '../components/Header';
import { mockProducts } from '../services/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, ShoppingCart, Filter } from 'lucide-react';

export function ShopPage() {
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
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" size="icon" className="w-10 h-10">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Hair Care', 'Skin Care', 'Grooming', 'Makeup'].map((category) => (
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

        {/* Products Grid */}
        <section>
          <h3 className="text-lg font-semibold mb-4">All Products</h3>
          <div className="grid grid-cols-2 gap-4">
            {mockProducts.map((product) => (
              <Card key={product.id} className="cursor-pointer hover:bg-muted transition-colors">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted rounded-t-lg flex items-center justify-center">
                    <span className="text-4xl">🛍️</span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                    <CardTitle className="text-sm mb-2 line-clamp-2">{product.name}</CardTitle>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold">₹{product.price}</span>
                      <Button size="sm" variant="outline">
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Section */}
        <section>
          <Card className="bg-primary/10 border-primary/30">
            <CardContent className="p-4 text-center">
              <p className="text-sm font-medium mb-2">New Arrivals Coming Soon!</p>
              <p className="text-xs text-muted-foreground mb-4">
                Explore our latest collection of premium beauty products
              </p>
              <Button variant="outline" className="w-full">
                Notify Me
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}

