import { ChevronDown, ShoppingCart, Bell } from 'lucide-react';
import { useUserStore } from '../store/useUserStore';
import { Button } from '@/components/ui/button';

export function Header() {
  const { location, points, cartCount, notificationsCount } = useUserStore();

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          {/* Left side - Profile and Location */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
              <span className="text-xl">👤</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-muted-foreground leading-tight">Hi</span>
              <button className="flex items-center gap-1 text-sm font-medium leading-tight hover:opacity-80 transition-opacity">
                {location}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent hover:bg-yellow-500/10 text-yellow-400 border-yellow-500 font-bold text-[10px] px-2 h-7 whitespace-nowrap rounded-md"
            >
              REFER &<br />EARN
            </Button>
            <button className="relative p-1 hover:opacity-80 transition-opacity">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-yellow-500 text-gray-900 text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold border-2 border-card">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="relative p-1 hover:opacity-80 transition-opacity">
              <Bell className="w-6 h-6" />
              {notificationsCount > 0 && (
                <span className="absolute top-0 right-0 bg-yellow-500 text-gray-900 text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold border-2 border-card">
                  {notificationsCount}
                </span>
              )}
            </button>
            <div className="w-9 h-9 rounded-full border-2 border-yellow-500 flex items-center justify-center bg-transparent">
              <div className="flex flex-col items-center justify-center leading-none">
                <span className="text-[10px] font-bold text-yellow-400">
                  {points > 999 ? `${(points / 1000).toFixed(0)}k` : points}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

