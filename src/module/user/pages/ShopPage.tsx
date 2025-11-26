import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, ShoppingBag, SlidersHorizontal, LayoutGrid, Film, Heart, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock Data
const categories = [
  { id: 'featured', name: 'Featured Product', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVrXuocbpzWRR603aOapgbYPwEeBHaFAojBw&s' }, // Makeup brushes
  { id: 'hair', name: 'Hair', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=200' },
  { id: 'face', name: 'Face', image: 'https://www.skincenterofsouthmiami.com/wp-content/uploads/2018/06/Skin-Center-of-South-Miami-Facials-and-Skin-Care.jpg' },
  { id: 'eye', name: 'Eye', image: 'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&q=80&w=200' },
  { id: 'lips', name: 'Lips', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=200' },
];

const allProducts = [
  {
    id: 1,
    name: 'Skull Shaver',
    description: 'Skull Shaver Beast Clipper Pro - Men\'s Electric Hair Clipper',
    price: 5499,
    ispPrice: 5379,
    likes: 31,
    image: 'https://cdn.shopify.com/s/files/1/0459/6563/9834/files/Copyof6copy_1_6dedd685-9198-4a67-a3d9-e32e291c1c52.webp?v=1744358166&width=648', // Electric Shaver
    category: 'hair',
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Baby Beast Trimmer',
    description: 'Skull Shaver Baby Beast Trimmer with Precision Blade',
    price: 3799,
    ispPrice: 3679,
    likes: 86,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=500',
    category: 'hair',
    isFeatured: true,
  },
  {
    id: 3,
    name: 'Hydrating Face Wash',
    description: 'Gentle cleanser for all skin types, removes impurities.',
    price: 499,
    ispPrice: 450,
    likes: 120,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=500',
    category: 'face',
    isFeatured: true,
  },
  {
    id: 4,
    name: 'Vitamin C Serum',
    description: 'Brightening serum for radiant skin.',
    price: 1299,
    ispPrice: 1199,
    likes: 245,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=500',
    category: 'face',
    isFeatured: false,
  },
  {
    id: 5,
    name: 'Volumizing Mascara',
    description: 'Long-lasting volume and curl for your lashes.',
    price: 899,
    ispPrice: 849,
    likes: 95,
    image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&q=80&w=500',
    category: 'eye',
    isFeatured: true,
  },
  {
    id: 6,
    name: 'Liquid Eyeliner',
    description: 'Waterproof precision eyeliner in jet black.',
    price: 649,
    ispPrice: 599,
    likes: 150,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=500',
    category: 'eye',
    isFeatured: false,
  },
  {
    id: 7,
    name: 'Matte Lipstick Red',
    description: 'Velvet matte finish, long-wearing formula.',
    price: 999,
    ispPrice: 949,
    likes: 310,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=500',
    category: 'lips',
    isFeatured: true,
  },
  {
    id: 8,
    name: 'Lip Gloss',
    description: 'High shine lip gloss with moisturizing oils.',
    price: 599,
    ispPrice: 549,
    likes: 88,
    image: 'https://www.makeupbymario.com/cdn/shop/files/mbm-sslg-packshot-sunlit-6750c831dae0e.jpg?crop=center&height=480&v=1733347615&width=480',
    category: 'lips',
    isFeatured: false,
  },
  {
    id: 9,
    name: 'Argan Hair Oil',
    description: 'Nourishing oil for smooth and shiny hair.',
    price: 799,
    ispPrice: 749,
    likes: 200,
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=500',
    category: 'hair',
    isFeatured: false,
  },
  {
    id: 10,
    name: 'Charcoal Face Mask',
    description: 'Deep cleansing mask to remove blackheads.',
    price: 399,
    ispPrice: 349,
    likes: 150,
    image: 'https://m.media-amazon.com/images/I/71R8cvyPvPL._AC_UF1000,1000_QL80_.jpg', // Face mask/cream
    category: 'face',
    isFeatured: true,
  },
  {
    id: 11,
    name: 'Hair Dryer',
    description: 'Professional grade hair dryer with cool shot.',
    price: 2499,
    ispPrice: 2399,
    likes: 400,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=500',
    category: 'hair',
    isFeatured: true,
  },
  {
    id: 12,
    name: 'Eyeshadow Palette',
    description: '12 shades of highly pigmented eyeshadows.',
    price: 1499,
    ispPrice: 1399,
    likes: 320,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=500',
    category: 'eye',
    isFeatured: true,
  },
];

export function ShopPage() {
  const [viewMode, setViewMode] = useState<'list' | 'reel'>('list');
  const [activeCategory, setActiveCategory] = useState('featured');

  const filteredProducts = activeCategory === 'featured'
    ? allProducts.filter(p => p.isFeatured)
    : allProducts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground">
      {/* Custom Shop Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between px-4 h-16">
          {/* Logo Area */}
          <div className="flex items-center gap-1">
            <span className="text-2xl font-bold text-primary font-serif">Billu</span>
            <ShoppingBag className="w-5 h-5 text-primary" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <ShoppingBag className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <Search className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <SlidersHorizontal className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="space-y-6 pt-4">
        {/* Categories */}
        <div className="px-4">
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="flex flex-col items-center gap-2 min-w-[70px] group"
              >
                <div className={cn(
                  "w-16 h-16 rounded-xl overflow-hidden border-2 transition-all",
                  activeCategory === cat.id ? "border-primary scale-105" : "border-transparent group-hover:border-muted"
                )}>
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className={cn(
                  "text-xs font-medium text-center whitespace-pre-wrap leading-tight",
                  activeCategory === cat.id ? "text-primary" : "text-muted-foreground"
                )}>
                  {cat.name}
                </span>
                {activeCategory === cat.id && (
                  <div className="w-full h-0.5 bg-primary rounded-full mt-1" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* View Toggle */}
        <div className="px-4 flex justify-end">
          <button
            onClick={() => setViewMode(prev => prev === 'list' ? 'reel' : 'list')}
            className="flex flex-col items-center gap-1 text-xs font-medium text-foreground p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {viewMode === 'list' ? (
              <>
                <LayoutGrid className="w-5 h-5" />
                <span>List View</span>
              </>
            ) : (
              <>
                <Film className="w-5 h-5" />
                <span>Reel View</span>
              </>
            )}
          </button>
        </div>

        {/* Product List View */}
        {viewMode === 'list' && (
          <div className="px-4 grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="space-y-3">
                <div className="aspect-square bg-white rounded-xl overflow-hidden p-4 relative group">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm">{product.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-primary font-bold">₹{product.price}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Heart className="w-3 h-3" /> {product.likes}
                  </div>
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-medium text-green-500">Pay with ISP ₹{product.ispPrice}</p>
                    <Button variant="outline" className="w-full h-8 text-xs border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      Add To Bag
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-2 text-center py-10 text-muted-foreground">
                No products found in this category.
              </div>
            )}
          </div>
        )}

        {/* Product Reel View */}
        {viewMode === 'reel' && (
          <div className="space-y-8 px-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-white group">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />

                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold">{product.name}</h3>
                    <p className="text-sm text-gray-200 line-clamp-2">{product.description}</p>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                        <p className="text-xs text-green-400">Pay with ISP ₹{product.ispPrice}</p>
                      </div>
                      <div className="flex flex-col gap-4">
                        <button className="flex flex-col items-center gap-1">
                          <Heart className="w-6 h-6" />
                          <span className="text-xs">{product.likes}</span>
                        </button>
                        <button className="flex flex-col items-center gap-1">
                          <Send className="w-6 h-6" />
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                        Add to Cart
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent border-white text-white hover:bg-white/20">
                        View Detail
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredProducts.length === 0 && (
              <div className="text-center py-10 text-muted-foreground">
                No products found in this category.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
