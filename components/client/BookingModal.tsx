"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, DollarSign } from "lucide-react"
import { BnBSelectionModal } from "./BnBSelectionModal"

interface Provider {
  id: string
  name: string
  bio: string
  location: string
  rating: number
  profileImage?: string
  interests: string[]
}

interface BookingModalProps {
  provider: Provider
  onClose: () => void
  onBook: (bookingData: any) => void
}

export function BookingModal({ provider, onClose, onBook }: BookingModalProps) {
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    duration: "1",
    notes: "",
    includeBnB: false,
    selectedBnB: null,
  })
  const [showBnBModal, setShowBnBModal] = useState(false)
  const [step, setStep] = useState(1)

  const handleNext = () => {
    if (step === 1) {
      setShowBnBModal(true)
    }
  }

  const handleBnBSelection = (bnb: any) => {
    setBookingData((prev) => ({
      ...prev,
      includeBnB: bnb !== null,
      selectedBnB: bnb,
    }))
    setShowBnBModal(false)
    setStep(2)
  }

  const handleConfirmBooking = () => {
    const totalCost = 200 + (bookingData.selectedBnB ? bookingData.selectedBnB.price : 0)
    onBook({
      ...bookingData,
      providerId: provider.id,
      totalCost,
    })
  }

  const platformFee = 200
  const bnbCost = bookingData.selectedBnB ? bookingData.selectedBnB.price : 0
  const totalCost = platformFee + bnbCost

  return (
    <>
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Book {provider.name}</DialogTitle>
          </DialogHeader>

          {step === 1 && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{provider.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-2">{provider.bio}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{provider.location}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {provider.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={bookingData.date}
                      onChange={(e) => setBookingData((prev) => ({ ...prev, date: e.target.value }))}
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={bookingData.time}
                      onChange={(e) => setBookingData((prev) => ({ ...prev, time: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="duration">Duration (hours)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="1"
                    max="8"
                    value={bookingData.duration}
                    onChange={(e) => setBookingData((prev) => ({ ...prev, duration: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Special Requests (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special requests or notes..."
                    value={bookingData.notes}
                    onChange={(e) => setBookingData((prev) => ({ ...prev, notes: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button onClick={handleNext} className="flex-1">
                  Next: Choose Location
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Booking Summary</h3>
              </div>

              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Service Provider:</span>
                      <span className="font-medium">{provider.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date & Time:</span>
                      <span>
                        {bookingData.date} at {bookingData.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span>{bookingData.duration} hour(s)</span>
                    </div>
                    {bookingData.selectedBnB && (
                      <div className="flex justify-between">
                        <span>BnB Location:</span>
                        <span className="font-medium">{bookingData.selectedBnB.name}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign size={20} />
                    Payment Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Platform Fee:</span>
                      <span>200 KES</span>
                    </div>
                    {bookingData.selectedBnB && (
                      <div className="flex justify-between">
                        <span>BnB Cost:</span>
                        <span>{bnbCost} KES</span>
                      </div>
                    )}
                    <hr />
                    <div className="flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>{totalCost} KES</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleConfirmBooking} className="flex-1">
                  Confirm & Pay
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {showBnBModal && <BnBSelectionModal onSelect={handleBnBSelection} onClose={() => setShowBnBModal(false)} />}
    </>
  )
}
