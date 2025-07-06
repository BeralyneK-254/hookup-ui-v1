"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SearchProviders } from "./SearchProviders"
import { ClientProfile } from "./ClientProfile"
import { ClientBookings } from "./ClientBookings"
import { ClientChat } from "./ClientChat"
import { ClientWallet } from "./ClientWallet"
import { Home, Calendar, MessageCircle, Wallet, User } from "lucide-react"

export function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="min-h-screen bg-gray-50">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <div className="flex-1 overflow-auto">
          <TabsContent value="home" className="m-0">
            <SearchProviders />
          </TabsContent>
          <TabsContent value="bookings" className="m-0">
            <ClientBookings />
          </TabsContent>
          <TabsContent value="chat" className="m-0">
            <ClientChat />
          </TabsContent>
          <TabsContent value="wallet" className="m-0">
            <ClientWallet />
          </TabsContent>
          <TabsContent value="profile" className="m-0">
            <ClientProfile />
          </TabsContent>
        </div>

        <TabsList className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t grid grid-cols-5">
          <TabsTrigger value="home" className="flex flex-col gap-1">
            <Home size={20} />
            <span className="text-xs">Home</span>
          </TabsTrigger>
          <TabsTrigger value="bookings" className="flex flex-col gap-1">
            <Calendar size={20} />
            <span className="text-xs">Bookings</span>
          </TabsTrigger>
          <TabsTrigger value="chat" className="flex flex-col gap-1">
            <MessageCircle size={20} />
            <span className="text-xs">Chat</span>
          </TabsTrigger>
          <TabsTrigger value="wallet" className="flex flex-col gap-1">
            <Wallet size={20} />
            <span className="text-xs">Wallet</span>
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex flex-col gap-1">
            <User size={20} />
            <span className="text-xs">Profile</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
