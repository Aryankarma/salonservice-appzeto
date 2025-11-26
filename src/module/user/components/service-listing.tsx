"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useState } from "react"

interface Service {
  id: string
  title: string
  description: string
  price: number
  duration: number
  image: string
}

const mockServices: Service[] = [
  {
    id: "1",
    title: "Haircut + Beard Trimming + Charcoal Facial",
    description: "Professional styling",
    price: 999,
    duration: 110,
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "2",
    title: "Haircut + Beard Trimming + 03+ Shave & Other Facial",
    description: "Complete grooming",
    price: 1349,
    duration: 125,
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "3",
    title: "Haircut",
    description: "Classic haircut",
    price: 299,
    duration: 30,
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "4",
    title: "Haircut + Shaving + 15 Minutes Head Massage",
    description: "Relaxation package",
    price: 549,
    duration: 60,
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=200",
  },
]

export function ServiceListing() {
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const handleQuantityChange = (id: string, change: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + change),
    }))
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Haircut & styling (13)</h2>

      <div className="space-y-3">
        {mockServices.map((service) => (
          <div
            key={service.id}
            className="flex gap-4 bg-card border border-gray-700 rounded-lg p-4 hover:border-yellow-400/50 transition-colors"
          >
            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-100 mb-1">{service.title}</h3>
              <p className="text-xs text-gray-400 mb-3">{service.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8 my-2">
                  <span className="text-lg font-bold text-yellow-400">₹{service.price}</span>
                  <span className="text-xs text-gray-400">{service.duration} mins</span>
                </div>

                 <br />

              </div>


                {/* Quantity Controls */}
                <div className="flex items-center gap-4 mb-2">
                  <button
                    onClick={() => handleQuantityChange(service.id, 1)}
                    className="py-0 px-1 rounded-sm text-xs !bg-background transition-colors"
                  >
                    Add
           
                  </button>
                </div>
              <div className="text-yellow-400 hover:text-yellow-300 text-md mt-3 font-medium mt-2 transition-colors">
                View Details
              </div>
            </div>

            {/* Image */}
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
              <img
                src={service.image || "/placeholder.svg"}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
