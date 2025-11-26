import { Header } from '../components/Header';
import { mockDeals } from '../services/mockData';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />

      <main className="px-4 py-4 space-y-5">
        {/* Hero Banner - Dark Theme with Yellow */}
        <div className="relative rounded-2xl overflow-hidden bg-gray-900 min-h-[180px] w-full shadow-lg border border-yellow-500/20">
          {/* Background Pattern/Gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gray-800 to-gray-900 opacity-100"></div>

          {/* People Image on Left (Placeholder) */}
          <div className="absolute left-0 bottom-0 w-40 h-full flex items-end">
            {/* Using emoji as placeholder for the two men */}
            <div className="relative w-full h-full flex items-end justify-start pl-2 pb-0">
              <span className="text-[5rem] leading-none z-10 opacity-80">🧔</span>
              <span className="text-[5rem] leading-none -ml-8 z-0 opacity-80">👨</span>
            </div>
          </div>

          {/* Text Content on Right */}
          <div className="relative z-10 ml-32 pr-3 py-4 h-full flex flex-col justify-center items-end text-right">
            <div className="flex flex-col items-end leading-none mb-2">
              <span className="text-yellow-400 text-sm font-black italic tracking-wider">GO GO! FREE</span>
              <span className="text-white text-lg font-black italic tracking-wide">GIVE ONE</span>
              <span className="text-yellow-400 text-[10px] font-bold tracking-widest mb-1">AND</span>
              <span className="text-white text-lg font-black italic tracking-wide">GET ONE</span>
              <span className="text-yellow-400 text-xl font-black italic tracking-wider mt-1">FREE HAIRCUT</span>
            </div>

            <div className="flex items-center gap-2 mt-1 w-full justify-end">
              <div className="bg-yellow-500 px-1.5 py-0.5 rounded-sm">
                <span className="text-gray-900 font-bold text-[10px] tracking-widest">DASHO</span>
              </div>
              <div className="bg-yellow-600/80 px-2 py-0.5 rounded-sm skew-x-[-10deg]">
                <span className="text-white text-[8px] font-bold skew-x-[10deg] block whitespace-nowrap">* PLATFORM FEE ₹10 WILL APPLY</span>
              </div>
            </div>
          </div>
        </div>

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
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
            {mockDeals.map((deal) => (
              <div
                key={deal.id}
                className={`${deal.color} min-w-[260px] max-w-[260px] flex-shrink-0 rounded-xl text-white shadow-lg overflow-hidden relative`}
              >
                {/* Background Texture/Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/20 pointer-events-none"></div>

                <div className="p-4 relative z-10 flex flex-col h-full min-h-[160px] justify-between">
                  {/* Top Section: Discount */}
                  <div className="flex flex-col items-center mb-2">
                    <div className="bg-white text-black px-3 py-1 rounded-sm shadow-sm mb-1">
                      <span className="font-bold text-lg leading-none block">{deal.discount}</span>
                    </div>
                    <span className="text-sm font-medium text-white/90">
                      {deal.title.replace(deal.discount, '').replace('UPTO', '').replace('on', '').trim()}
                    </span>
                    <span className="text-xs text-white/80 mt-0.5">on {deal.title.includes('Hair') ? 'Hair Services' : deal.title.includes('Skin') ? 'Skin Services' : 'Services'}</span>
                  </div>

                  {/* Logo */}
                  <div className="flex justify-center my-1">
                    <div className="bg-black px-1.5 py-0.5 rounded-sm border border-white/20">
                      <span className="text-white font-bold text-[10px] tracking-widest">DASHO</span>
                    </div>
                  </div>

                  {/* Bottom Section: Details */}
                  <div className="mt-auto text-center">
                    <p className="text-[10px] text-white/90 leading-tight px-2 mb-2 line-clamp-2">
                      {deal.salon.location}
                    </p>

                    <div className="flex items-center justify-between text-[10px] font-medium px-1">
                      <span>{deal.salon.distance.toFixed(2)} Km</span>
                      {deal.salon.rating > 0 && (
                        <div className="flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>{deal.salon.rating}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Explore Products Section - Dark Theme with Yellow */}
        <section>
          <div className="bg-gray-800/50 border border-yellow-500/20 rounded-xl overflow-hidden shadow-sm backdrop-blur-sm">
            <div className="p-5 flex items-center justify-between relative">
              {/* Text */}
              <div className="flex-1 z-10">
                <h3 className="text-yellow-400 text-lg font-bold leading-tight mb-1">
                  Explore range of<br />
                  <span className="text-foreground font-normal">Products, offers & deals</span>
                </h3>
                <Link to="/shop" className="inline-flex items-center gap-1 mt-2 group">
                  <span className="text-yellow-400 font-bold text-sm tracking-wide border-b border-yellow-400 pb-0.5">SHOP NOW</span>
                  <ArrowRight className="w-4 h-4 text-yellow-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Image */}
              <div className="w-24 h-32 flex items-end justify-center relative z-0">
                {/* Placeholder for bottles/trimmer */}
                <div className="absolute right-0 bottom-0 flex items-end">
                  <span className="text-5xl drop-shadow-md z-10 opacity-80">🧴</span>
                  <span className="text-4xl drop-shadow-md -ml-4 z-0 opacity-80">💄</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

