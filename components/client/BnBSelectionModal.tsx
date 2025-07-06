"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, DollarSign } from "lucide-react"

interface BnB {
  id: string
  name: string
  location: string
  price: number
  rating: number
  images: string[]
  amenities: string[]
  distance: number
}

interface BnBSelectionModalProps {
  onSelect: (bnb: BnB | null) => void
  onClose: () => void
}

export function BnBSelectionModal({ onSelect, onClose }: BnBSelectionModalProps) {
  const [bnbs, setBnbs] = useState<BnB[]>([])

  useEffect(() => {
    // Mock data - in real app, fetch nearby BnBs from API
    const mockBnbs: BnB[] = [
      {
        id: "1",
        name: "Cozy Downtown Apartment",
        location: "Roysambu",
        price: 1500,
        rating: 4.7,
        images: ["/placeholder.svg?height=200&width=300"],
        amenities: ["WiFi", "AC", "Kitchen", "Parking"],
        distance: 0.5,
      },
      {
        id: "2",
        name: "Modern Studio",
        location: "Westlands",
        price: 2200,
        rating: 4.9,
        images: ["/placeholder.svg?height=200&width=300"],
        amenities: ["WiFi", "AC", "Gym", "Pool"],
        distance: 1.2,
      },
      {
        id: "3",
        name: "Luxury Suite",
        location: "Karen",
        price: 3500,
        rating: 4.8,
        images: ["/placeholder.svg?height=200&width=300"],
        amenities: ["WiFi", "AC", "Kitchen", "Balcony", "Parking"],
        distance: 2.1,
      },
    ]
    setBnbs(mockBnbs)
  }, [])

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Choose a Location (Optional)</DialogTitle>
          <p className="text-sm text-gray-600">Select a nearby BnB for your meeting or proceed without one</p>
        </DialogHeader>

        <div className="space-y-4">
          <Button variant="outline" onClick={() => onSelect(null)} className="w-full">
            Skip - No BnB Needed
          </Button>

          <div className="space-y-3">
            {bnbs.map((bnb) => (
              <Card key={bnb.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <img
                      src={bnb.images[0] || "/placeholder.svg"}
                      alt={bnb.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-medium text-sm">{bnb.name}</h4>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{bnb.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mb-2">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{bnb.location}</span>
                        <span className="text-xs text-gray-500">• {bnb.distance}km</span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-2">
                        {bnb.amenities.slice(0, 3).map((amenity) => (
                          <Badge key={amenity} variant="secondary" className="text-xs px-1 py-0">
                            {amenity}
                          </Badge>
                        ))}
                        {bnb.amenities.length > 3 && (
                          <Badge variant="secondary" className="text-xs px-1 py-0">
                            +{bnb.amenities.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3 text-gray-400" />
                          <span className="text-sm font-medium">{bnb.price} KES</span>
                        </div>
                        <Button size="sm" onClick={() => onSelect(bnb)} className="text-xs px-3 py-1">
                          Select
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
