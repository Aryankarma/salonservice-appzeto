"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronDown, ShoppingCart, Bell } from "lucide-react"
import { useUserStore } from "../store/useUserStore"
import { Button } from "@/components/ui/button"

export function Header() {
  const { location, points, cartCount, notificationsCount } = useUserStore()
  const [isScrolled, setIsScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-[env(safe-area-inset-top)] md:top-16 z-40 transition-colors duration-300  ${
        isScrolled ? "bg-card/60 backdrop-blur-md border-b border-border/50" : "md:bg-transparent bg-card/60"
      }`}
    >
      <div className="w-full">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-5 md:px-6 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 min-w-0">
            {/* Left - Profile & Location */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                onClick={() => navigate("/profile")}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-400 flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
                aria-label="Open profile"
              >
                <span className="text-base sm:text-lg">👤</span>
              </button>

              <div className="flex flex-col min-w-0">
                <span className="text-[14px] sm:text-xs text-left pl-5  text-foreground/90 hover:text-foreground">
                  Hi
                </span>

                <Button
                  variant="outline"
                  className="h-auto m-0 !bg-transparent p-0 gap-1 text-muted-foreground text-[12px] sm:text-base font-medium leading-tight  truncate"
                >
                  <span className="truncate max-w-[46vw] sm:max-w-[280px]">
                    {location}
                  </span>
                  <ChevronDown className="size-3.5 sm:size-4 shrink-0" />
                </Button>
              </div>
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
              {/* Refer CTA (hide on very small screens) */}
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:inline-flex bg-transparent hover:bg-yellow-400/10 text-yellow-400 font-semibold rounded-sm"
              >
                REFER & EARN
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                className="relative h-10 w-10 sm:h-10 sm:w-10 md:h-11 md:w-11 hover:opacity-90 text-foreground/80 hover:text-yellow-400"
                aria-label="Open cart"
              >
                <ShoppingCart className="size-5 sm:size-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-yellow-400 text-gray-900 text-[10px] sm:text-[11px] rounded-full min-w-4 h-4 px-1 flex items-center justify-center font-bold leading-none">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Button>

              {/* Notifications */}
              <Button
                variant="ghost"
                className="relative h-10 w-10 sm:h-10 sm:w-10 md:h-11 md:w-11 hover:opacity-90 text-foreground/80 hover:text-yellow-400"
                aria-label="Open notifications"
              >
                <Bell className="size-5 sm:size-6" />
                {notificationsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-yellow-400 text-gray-900 text-[10px] sm:text-[11px] rounded-full min-w-4 h-4 px-1 flex items-center justify-center font-bold leading-none">
                    {notificationsCount > 99 ? "99+" : notificationsCount}
                  </span>
                )}
              </Button>

              {/* Points */}
              <div
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-yellow-400 flex items-center justify-center bg-transparent"
                aria-label={`Points: ${points}`}
              >
                <span className="text-[10px] sm:text-[11px] font-bold text-yellow-400 leading-none">
                  {points > 999 ? `${(points / 1000).toFixed(points >= 995 ? 0 : 1)}k` : points}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
