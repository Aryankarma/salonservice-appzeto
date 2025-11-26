import { Building2, House, Calendar, ShoppingBag } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/', label: 'IndiStylo', isBrand: true },
  { path: '/at-salon', icon: Building2, label: 'At Salon' },
  { path: '/at-home', icon: House, label: 'At Home' },
  { path: '/bookings', icon: Calendar, label: 'Bookings' },
  { path: '/shop', icon: ShoppingBag, label: 'Shop' },
]

export function BottomNav() {
  const location = useLocation()
  const normalizedPathname = location.pathname.replace(/\/$/, '') || '/'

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
          const Icon = item.icon
          const isActive =
            item.path === '/'
              ? normalizedPathname === '/'
              : normalizedPathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center gap-1 flex-1 h-14 mx-1 rounded-none transition-all duration-200 ease-out',
                isActive
                  ? 'bg-yellow-400/10 text-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.2)]'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
              )}
            >
              {item.isBrand ? (
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg font-serif transition-all duration-200',
                    isActive
                      ? 'bg-yellow-400 text-black shadow-[0_0_10px_rgba(250,204,21,0.4)]'
                      : 'text-yellow-400'
                  )}
                >
                  IS
                </div>
              ) : (
                Icon && (
                  <Icon
                    className={cn(
                      'w-5 h-5 transition-all',
                      isActive ? 'text-yellow-400' : ''
                    )}
                  />
                )
              )}
              <span
                className={cn(
                  'text-[11px] font-medium transition-colors duration-150',
                  isActive ? 'text-yellow-400' : ''
                )}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
