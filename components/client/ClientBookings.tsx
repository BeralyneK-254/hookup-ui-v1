"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Clock, Star, MessageCircle, Navigation } from "lucide-react"

interface Booking {
  id: string
  providerId: string
  providerName: string
  providerImage?: string
  date: string
  time: string
  duration: number
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled"
  location: string
  bnb?: {
    name: string
    address: string
  }
  totalCost: number
  notes?: string
}

export function ClientBookings() {
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockBookings: Booking[] = [
      {
        id: "1",
        providerId: "1",
        providerName: "Sarah Johnson",
        date: "2024-01-15",
        time: "14:00",
        duration: 2,
        status: "confirmed",
        location: "Roysambu",
        bnb: {
          name: "Cozy Downtown Apartment",
          address: "123 Main St, Roysambu",
        },
        totalCost: 1700,
        notes: "Relaxing massage session",
      },
      {
        id: "2",
        providerId: "2",
        providerName: "Mike Wilson",
        date: "2024-01-12",
        time: "10:00",
        duration: 1,
        status: "completed",
        location: "Westlands",
        totalCost: 200,
      },
      {
        id: "3",
        providerId: "3",
        providerName: "Emma Davis",
        date: "2024-01-20",
        time: "16:00",
        duration: 1,
        status: "pending",
        location: "Karen",
        totalCost: 200,
      },
    ]
    setBookings(mockBookings)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const activeBookings = bookings.filter((b) => ["pending", "confirmed", "active"].includes(b.status))
  const pastBookings = bookings.filter((b) => ["completed", "cancelled"].includes(b.status))

  const BookingCard = ({ booking }: { booking: Booking }) => (
    <Card key={booking.id}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={booking.providerImage || "/placeholder.svg"} />
            <AvatarFallback>
              {booking.providerName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">{booking.providerName}</h3>
              <Badge className={getStatusColor(booking.status)}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </Badge>
            </div>

            <div className="space-y-1 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>
                  {booking.date} at {booking.time} ({booking.duration}h)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{booking.location}</span>
              </div>
              {booking.bnb && (
                <div className="flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  <span>{booking.bnb.name}</span>
                </div>
              )}
            </div>

            {booking.notes && <p className="text-sm text-gray-600 mb-3">{booking.notes}</p>}

            <div className="flex items-center justify-between">
              <span className="font-medium">{booking.totalCost} KES</span>

              <div className="flex gap-2">
                {booking.status === "confirmed" && (
                  <Button size="sm" variant="outline">
                    <Navigation className="h-4 w-4 mr-1" />
                    Track
                  </Button>
                )}
                {["confirmed", "active", "completed"].includes(booking.status) && (
                  <Button size="sm" variant="outline">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Chat
                  </Button>
                )}
                {booking.status === "completed" && (
                  <Button size="sm">
                    <Star className="h-4 w-4 mr-1" />
                    Review
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active ({activeBookings.length})</TabsTrigger>
          <TabsTrigger value="past">Past ({pastBookings.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4 mt-4">
          {activeBookings.length > 0 ? (
            activeBookings.map((booking) => <BookingCard key={booking.id} booking={booking} />)
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500">No active bookings</p>
                <Button className="mt-4">Find Providers</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4 mt-4">
          {pastBookings.length > 0 ? (
            pastBookings.map((booking) => <BookingCard key={booking.id} booking={booking} />)
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500">No past bookings</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
