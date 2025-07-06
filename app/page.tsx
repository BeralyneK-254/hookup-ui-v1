"use client"

import { useAuth } from "@/contexts/AuthContext"
import { AuthScreen } from "@/components/auth/AuthScreen"
import { ClientDashboard } from "@/components/client/ClientDashboard"
import { ProviderDashboard } from "@/components/provider/ProviderDashboard"
import { BnBOwnerDashboard } from "@/components/bnb/BnBOwnerDashboard"

export default function Home() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <AuthScreen />
  }

  switch (user?.role) {
    case "client":
      return <ClientDashboard />
    case "provider":
      return <ProviderDashboard />
    case "bnb_owner":
      return <BnBOwnerDashboard />
    default:
      return <AuthScreen />
  }
}
