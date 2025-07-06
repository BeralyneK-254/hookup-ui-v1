"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: Date
  type: "text" | "image" | "location"
}

interface Chat {
  id: string
  participants: string[]
  lastMessage?: Message
  unreadCount: number
}

interface ChatContextType {
  chats: Chat[]
  activeChat: Chat | null
  messages: Message[]
  sendMessage: (chatId: string, content: string, type?: "text" | "image" | "location") => void
  setActiveChat: (chat: Chat) => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [chats, setChats] = useState<Chat[]>([])
  const [activeChat, setActiveChat] = useState<Chat | null>(null)
  const [messages, setMessages] = useState<Message[]>([])

  const sendMessage = (chatId: string, content: string, type: "text" | "image" | "location" = "text") => {
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: "current-user-id", // This would come from auth context
      receiverId: "other-user-id",
      content,
      timestamp: new Date(),
      type,
    }

    setMessages((prev) => [...prev, newMessage])

    // In real app, send via WebSocket or API
    // websocket.send(JSON.stringify(newMessage))
  }

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeChat,
        messages,
        sendMessage,
        setActiveChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error("useChat must be used within ChatProvider")
  }
  return context
}
