"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, CreditCard } from "lucide-react"

interface Transaction {
  id: string
  type: "payment" | "topup" | "refund"
  amount: number
  description: string
  date: string
  status: "completed" | "pending" | "failed"
  providerName?: string
}

export function ClientWallet() {
  const [balance, setBalance] = useState(2500)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [topupAmount, setTopupAmount] = useState("")

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockTransactions: Transaction[] = [
      {
        id: "1",
        type: "payment",
        amount: -1700,
        description: "Booking with Sarah Johnson + BnB",
        date: "2024-01-15",
        status: "completed",
        providerName: "Sarah Johnson",
      },
      {
        id: "2",
        type: "topup",
        amount: 5000,
        description: "M-Pesa top-up",
        date: "2024-01-14",
        status: "completed",
      },
      {
        id: "3",
        type: "payment",
        amount: -200,
        description: "Booking with Mike Wilson",
        date: "2024-01-12",
        status: "completed",
        providerName: "Mike Wilson",
      },
      {
        id: "4",
        type: "refund",
        amount: 200,
        description: "Cancelled booking refund",
        date: "2024-01-10",
        status: "completed",
      },
    ]
    setTransactions(mockTransactions)
  }, [])

  const handleTopup = () => {
    const amount = Number.parseFloat(topupAmount)
    if (amount > 0) {
      // In real app, integrate with M-Pesa API
      setBalance((prev) => prev + amount)
      setTopupAmount("")

      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: "topup",
        amount: amount,
        description: "M-Pesa top-up",
        date: new Date().toISOString().split("T")[0],
        status: "completed",
      }
      setTransactions((prev) => [newTransaction, ...prev])
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "payment":
        return <ArrowUpRight className="h-4 w-4 text-red-500" />
      case "topup":
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />
      case "refund":
        return <ArrowDownLeft className="h-4 w-4 text-blue-500" />
      default:
        return <Wallet className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold mb-6">Wallet</h1>

      {/* Balance Card */}
      <Card className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 mb-2">Available Balance</p>
              <h2 className="text-3xl font-bold">{balance.toLocaleString()} KES</h2>
            </div>
            <Wallet className="h-12 w-12 text-purple-200" />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="transactions" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="topup">Top Up</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4 mt-4">
          {transactions.map((transaction) => (
            <Card key={transaction.id}>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-full">{getTransactionIcon(transaction.type)}</div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium">{transaction.description}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                          {transaction.amount > 0 ? "+" : ""}
                          {transaction.amount.toLocaleString()} KES
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{transaction.date}</span>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="topup" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Top Up Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="amount">Amount (KES)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  min="100"
                  max="50000"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[500, 1000, 2000].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    onClick={() => setTopupAmount(amount.toString())}
                    className="text-sm"
                  >
                    {amount} KES
                  </Button>
                ))}
              </div>

              <Button
                onClick={handleTopup}
                className="w-full"
                disabled={!topupAmount || Number.parseFloat(topupAmount) < 100}
              >
                <Plus className="h-4 w-4 mr-2" />
                Top Up via M-Pesa
              </Button>

              <p className="text-sm text-gray-600 text-center">Minimum top-up: 100 KES • Maximum: 50,000 KES</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
