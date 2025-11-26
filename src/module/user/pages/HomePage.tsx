import { Header } from '../components/Header';
import { mockDeals } from '../services/mockData';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import carousel1 from '@/assets/heropage/carousel/carousel1.png';
import carousel2 from '@/assets/heropage/carousel/carousel2.png';
import carousel3 from '@/assets/heropage/carousel/carousel3.png';
import ShopNowImage from '@/assets/heropage/shopnowimage.png';

export function HomePage() {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 1500, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  return (
    <div className="min-h-screen mx-auto">
      <Header />

      <main className="px-4 py-12 space-y-5 mx-auto ">
        {/* Hero Carousel */}
        <Carousel
          className="w-full"
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[autoplayPlugin.current]}
        >
          <CarouselContent>
            <CarouselItem>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={carousel1}
                  alt="Carousel 1"
                  className="w-full h-auto object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={carousel2}
                  alt="Carousel 2"
                  className="w-full h-auto object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={carousel3}
                  alt="Carousel 3"
                  className="w-full h-auto object-cover"
                />
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="left-2 md:-left-12" />
          <CarouselNext className="right-2 md:-right-12" />
        </Carousel>

        {/* Last Minute At Salon Deals Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-lg font-bold text-foreground">Last Minute At Salon Deals</h3>
            <Link
              to="/at-salon"
              className="text-yellow-400 text-sm font-semibold hover:text-yellow-500 transition-colors"
            >
              See all
            </Link>
          </div>

          {/* Horizontally Scrollable Deal Cards */}
{/* Horizontally Scrollable Deal Cards */}
<div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
  {mockDeals.map((deal, index) => {
    // Define visually appealing single-color gradients
    const gradientClasses = [
      "bg-gradient-to-br from-[#ff6b6b] to-[#c73866]", // vivid coral-red
      "bg-gradient-to-br from-[#8a4fff] to-[#512da8]", // deep violet-purple
      "bg-gradient-to-br from-[#1e3c72] to-[#2a5298]", // rich blue
      "bg-gradient-to-br from-[#ffb347] to-[#ff7b00]", // warm amber-orange
      "bg-gradient-to-br from-[#11998e] to-[#38ef7d]", // emerald-mint
      "bg-gradient-to-br from-[#141e30] to-[#243b55]", // dark steel-blue (luxury tone)
    ]
    
    const gradient = gradientClasses[index % gradientClasses.length]

    return (
      <div
      key={deal.id}
      className={`${gradient} min-w-[260px] max-w-[260px] flex-shrink-0 rounded-2xl text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] relative overflow-hidden`}
    >
      {/* Contrast overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/30 pointer-events-none" />
    
      <div className="relative z-10 p-4 flex flex-col h-full min-h-[180px] justify-between">
        {/* Top: Copy stack */}
        <div className="flex flex-col items-center text-center">
          {/* UPTO */}
          <span className="text-[18px] sm:text-xs uppercase tracking-[0.2em] font-medium text-white/90">
            UPTO
          </span>
    
          {/* 80% OFF badge */}
          <div className="mt-1 bg-white text-black rounded-[6px] px-3 py-1 shadow-sm">
            <span className="text-[18px] sm:text-lg font-extrabold leading-none tabular-nums">
              {deal.discount}
            </span>
          </div>
    
          {/* on */}
          <span className="mt-1 text-[11px] sm:text-xs text-white/85 leading-none">
            on
          </span>
    
          {/* Service line (Hair / Skin / Services) */}
          <span className="mt-0.5 text-[20px] sm:text-base font-semibold leading-tight">
            {deal.title.includes("Hair")
              ? "Hair Services"
              : deal.title.includes("Skin")
              ? "Skin Services"
              : "Services"}
          </span>
        </div>
    
        {/* Brand */}
        <div className="flex justify-center my-2">
          <div className="bg-black/75 px-2 py-0.5 rounded-[6px] border border-white/15 backdrop-blur-[2px] shadow-inner">
            <span className="text-white font-extrabold text-[10px] tracking-[0.25em]">
              DASHO
            </span>
          </div>
        </div>
    
        {/* Bottom: Location + Meta */}
        <div className="mt-auto text-start">
          <p className="text-[12px] text-white/95 leading-snug px-2 mb-2 line-clamp-2">
            {deal.salon.location}
          </p>
    
          <div className="flex items-center justify-between text-[11px] font-medium px-1 text-white/90">
            <span>{deal.salon.distance.toFixed(2)} Km</span>
    
            {deal.salon.rating > 0 && (
              <div className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5 fill-yellow-300 text-yellow-300"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 .587l3.668 7.435L24 9.753l-6 5.849L19.335 24 12 19.897 4.665 24 6 15.602 0 9.753l8.332-1.731z" />
                </svg>
                <span className="tabular-nums">{deal.salon.rating}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    
    )
  })}
</div>

        </section>

        {/* Explore Products Section - Dark Theme with Yellow */}
        <section>
        <div className="rounded-2xl overflow-hidden">
                <img
                  src={ShopNowImage}
                  alt="Carousel 2"
                  className="w-full h-auto object-cover"
                />
              </div>
        </section>
      </main>
    </div>
  );
}

