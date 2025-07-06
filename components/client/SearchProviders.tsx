"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MapPin, Star, Filter } from "lucide-react"
import { useLocation } from "@/contexts/LocationContext"
import { BookingModal } from "./BookingModal"

interface Provider {
  id: string
  name: string
  bio: string
  location: string
  rating: number
  profileImage?: string
  interests: string[]
  isActive: boolean
  distance?: number
}

export function SearchProviders() {
  const [providers, setProviders] = useState<Provider[]>([])
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([])
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const { searchLocation, setSearchLocation } = useLocation()

  // Mock data - in real app, fetch from API
  useEffect(() => {
    const mockProviders: Provider[] = [
      {
        id: "1",
        name: "Sarah Johnson",
        bio: "Professional massage therapist with 5 years experience",
        location: "Roysambu",
        rating: 4.8,
        interests: ["wellness", "fitness", "music"],
        isActive: true,
        distance: 2.5,
      },
      {
        id: "2",
        name: "Mike Wilson",
        bio: "Personal trainer and lifestyle coach",
        location: "Westlands",
        rating: 4.6,
        interests: ["fitness", "nutrition", "sports"],
        isActive: true,
        distance: 5.2,
      },
      {
        id: "3",
        name: "Emma Davis",
        bio: "Yoga instructor and meditation guide",
        location: "Karen",
        rating: 4.9,
        interests: ["yoga", "meditation", "wellness"],
        isActive: false,
        distance: 8.1,
      },
    ]
    setProviders(mockProviders)
    setFilteredProviders(mockProviders)
  }, [])

  const handleSearch = () => {
    if (!searchLocation.trim()) {
      setFilteredProviders(providers)
      return
    }

    const filtered = providers.filter(
      (provider) =>
        provider.location.toLowerCase().includes(searchLocation.toLowerCase()) ||
        provider.name.toLowerCase().includes(searchLocation.toLowerCase()) ||
        provider.interests.some((interest) => interest.toLowerCase().includes(searchLocation.toLowerCase())),
    )
    setFilteredProviders(filtered)
  }

  const handleBookProvider = (provider: Provider) => {
    setSelectedProvider(provider)
    setShowBookingModal(true)
  }

  return (
    <div className="p-4 pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4">Find Service Providers</h1>

        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by location, name, or interests..."
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="pl-10"
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch}>
            <Search size={16} />
          </Button>
          <Button variant="outline">
            <Filter size={16} />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredProviders.map((provider) => (
          <Card key={provider.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={provider.profileImage || "/placeholder.svg"} />
                  <AvatarFallback>
                    {provider.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{provider.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{provider.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-2">{provider.bio}</p>

                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{provider.location}</span>
                    {provider.distance && <span className="text-sm text-gray-500">• {provider.distance}km away</span>}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {provider.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${provider.isActive ? "bg-green-500" : "bg-gray-400"}`} />
                      <span className="text-sm text-gray-600">{provider.isActive ? "Available" : "Busy"}</span>
                    </div>

                    <Button onClick={() => handleBookProvider(provider)} disabled={!provider.isActive} size="sm">
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showBookingModal && selectedProvider && (
        <BookingModal
          provider={selectedProvider}
          onClose={() => setShowBookingModal(false)}
          onBook={(bookingData) => {
            console.log("Booking:", bookingData)
            setShowBookingModal(false)
          }}
        />
      )}
    </div>
  )
}
