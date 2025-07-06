"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Send, ArrowLeft } from "lucide-react"
import { useChat } from "@/contexts/ChatContext"

interface ChatPreview {
  id: string
  participantName: string
  participantImage?: string
  lastMessage: string
  timestamp: string
  unreadCount: number
  isOnline: boolean
}

export function ClientChat() {
  const [chatPreviews, setChatPreviews] = useState<ChatPreview[]>([])
  const [selectedChat, setSelectedChat] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState("")
  const { messages, sendMessage } = useChat()

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockChats: ChatPreview[] = [
      {
        id: "1",
        participantName: "Sarah Johnson",
        lastMessage: "See you at 2 PM tomorrow!",
        timestamp: "10:30 AM",
        unreadCount: 2,
        isOnline: true,
      },
      {
        id: "2",
        participantName: "Mike Wilson",
        lastMessage: "Thanks for the great session!",
        timestamp: "Yesterday",
        unreadCount: 0,
        isOnline: false,
      },
    ]
    setChatPreviews(mockChats)
  }, [])

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedChat) {
      sendMessage(selectedChat, newMessage)
      setNewMessage("")
    }
  }

  if (selectedChat) {
    const chat = chatPreviews.find((c) => c.id === selectedChat)

    return (
      <div className="flex flex-col h-screen">
        {/* Chat Header */}
        <div className="bg-white border-b p-4 flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setSelectedChat(null)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Avatar className="h-10 w-10">
            <AvatarImage src={chat?.participantImage || "/placeholder.svg"} />
            <AvatarFallback>
              {chat?.participantName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{chat?.participantName}</h3>
            <p className="text-sm text-gray-500">{chat?.isOnline ? "Online" : "Last seen recently"}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.senderId === "current-user-id" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.senderId === "current-user-id" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"
                }`}
              >
                <p>{message.content}</p>
                <p className="text-xs mt-1 opacity-70">
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t p-4 pb-20">
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold mb-6">Messages</h1>

      <div className="space-y-2">
        {chatPreviews.map((chat) => (
          <Card
            key={chat.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedChat(chat.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={chat.participantImage || "/placeholder.svg"} />
                    <AvatarFallback>
                      {chat.participantName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {chat.isOnline && (
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold">{chat.participantName}</h3>
                    <span className="text-xs text-gray-500">{chat.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                </div>

                {chat.unreadCount > 0 && <Badge className="bg-blue-500 text-white">{chat.unreadCount}</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
