import { Building2, House, Calendar, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'Billu', isBrand: true },
  { path: '/at-salon', icon: Building2, label: 'At Salon' },
  { path: '/at-home', icon: House, label: 'At Home' },
  { path: '/bookings', icon: Calendar, label: 'Bookings' },
  { path: '/shop', icon: ShoppingBag, label: 'Shop' },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav
      className={cn(
        'fixed left-0 right-0 z-50 bg-card safe-area-bottom',
        'bottom-0 md:bottom-auto md:top-0',
        'border-t md:border-t-0 md:border-b border-border'
      )}
    >
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors',
                isActive
                  ? 'text-yellow-400'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {item.isBrand ? (
                <div
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center font-bold text-lg font-serif transition-colors',
                    isActive
                      ? 'text-yellow-400'
                      : 'text-muted-foreground'
                  )}
                >
                  B
                </div>
              ) : (
                Icon && <Icon className={cn('w-5 h-5', isActive && 'text-yellow-400')} />
              )}
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

