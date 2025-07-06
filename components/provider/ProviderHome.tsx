"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/AuthContext"
import { Clock, MapPin, Star, DollarSign, Users, Calendar, CheckCircle, XCircle } from "lucide-react"

interface BookingRequest {
  id: string
  clientName: string
  clientImage?: string
  date: string
  time: string
  duration: number
  location: string
  notes?: string
  bnb?: {
    name: string
    address: string
  }
  totalAmount: number
  timestamp: string
}

export function ProviderHome() {
  const { user, updateProfile } = useAuth()
  const [isActive, setIsActive] = useState(user?.isActive || false)
  const [bookingRequests, setBookingRequests] = useState<BookingRequest[]>([])
  const [stats, setStats] = useState({
    todayEarnings: 1200,
    weeklyBookings: 8,
    rating: 4.8,
    totalClients: 45,
  })

  useEffect(() => {
    // Mock booking requests
    const mockRequests: BookingRequest[] = [
      {
        id: "1",
        clientName: "Alice Cooper",
        date: "2024-01-16",
        time: "14:00",
        duration: 2,
        location: "Roysambu",
        notes: "Looking for a relaxing massage session",
        bnb: {
          name: "Cozy Downtown Apartment",
          address: "123 Main St, Roysambu",
        },
        totalAmount: 1700,
        timestamp: "5 minutes ago",
      },
      {
        id: "2",
        clientName: "John Smith",
        date: "2024-01-17",
        time: "10:00",
        duration: 1,
        location: "Westlands",
        totalAmount: 200,
        timestamp: "12 minutes ago",
      },
    ]
    setBookingRequests(mockRequests)
  }, [])

  const handleToggleActive = async (active: boolean) => {
    setIsActive(active)
    try {
      await updateProfile({ isActive: active })
      // In real app, this would also start/stop location sharing
    } catch (error) {
      console.error("Failed to update status:", error)
    }
  }

  const handleBookingResponse = (requestId: string, accept: boolean) => {
    // In real app, send response to backend
    setBookingRequests((prev) => prev.filter((req) => req.id !== requestId))

    if (accept) {
      // Add to confirmed bookings
      console.log("Booking accepted:", requestId)
    } else {
      console.log("Booking rejected:", requestId)
    }
  }

  return (
    <div className="p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.fullName?.split(" ")[0]}!</h1>
          <p className="text-gray-600">Manage your bookings and availability</p>
        </div>
        <Avatar className="h-12 w-12">
          <AvatarImage src={user?.profileImage || "/placeholder.svg"} />
          <AvatarFallback>
            {user?.fullName
              ?.split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Availability Toggle */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Availability Status</h3>
              <p className="text-sm text-gray-600">
                {isActive ? "You are visible to clients" : "You are not accepting bookings"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={isActive ? "default" : "secondary"}>{isActive ? "Active" : "Inactive"}</Badge>
              <Switch checked={isActive} onCheckedChange={handleToggleActive} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-full">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Today's Earnings</p>
                <p className="text-xl font-bold">{stats.todayEarnings} KES</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">This Week</p>
                <p className="text-xl font-bold">{stats.weeklyBookings} Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-full">
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rating</p>
                <p className="text-xl font-bold">{stats.rating}/5.0</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-full">
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Clients</p>
                <p className="text-xl font-bold">{stats.totalClients}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Booking Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Booking Requests</span>
            <Badge variant="secondary">{bookingRequests.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {bookingRequests.length > 0 ? (
            <div className="space-y-4">
              {bookingRequests.map((request) => (
                <div key={request.id} className="border rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={request.clientImage || "/placeholder.svg"} />
                      <AvatarFallback>
                        {request.clientName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{request.clientName}</h4>
                        <span className="text-sm text-gray-500">{request.timestamp}</span>
                      </div>

                      <div className="space-y-1 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>
                            {request.date} at {request.time} ({request.duration}h)
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{request.location}</span>
                        </div>
                        {request.bnb && (
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>BnB: {request.bnb.name}</span>
                          </div>
                        )}
                      </div>

                      {request.notes && <p className="text-sm text-gray-600 mb-3 italic">"{request.notes}"</p>}

                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-green-600">{request.totalAmount} KES</span>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleBookingResponse(request.id, false)}>
                            <XCircle className="h-4 w-4 mr-1" />
                            Decline
                          </Button>
                          <Button size="sm" onClick={() => handleBookingResponse(request.id, true)}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Accept
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No pending booking requests</p>
              <p className="text-sm text-gray-400">
                {isActive ? "New requests will appear here" : "Turn on availability to receive requests"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
