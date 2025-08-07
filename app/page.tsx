"use client"

import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/headless-sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import { ChannelsSidebar } from "@/components/ChannelsSidebar"
import { ChatArea } from "@/components/ChatArea"

export default function HomePage() {
  const [selectedProjectId, setSelectedProjectId] = useState('1')
  const [selectedChannelId, setSelectedChannelId] = useState('c2')

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        {/* Main sidebar with projects */}
        <AppSidebar 
          selectedProjectId={selectedProjectId}
          onProjectSelect={setSelectedProjectId}
        />
        
        {/* Global sidebar trigger */}
        <div className="flex flex-col flex-1">
          <header className="h-14 flex items-center border-b border-border bg-background px-4">
            <SidebarTrigger />
            <div className="ml-4">
              <h1 className="font-semibold text-foreground">DevTeam Chat</h1>
            </div>
          </header>
          
          <div className="flex flex-1">
            {/* Channels sidebar */}
            <ChannelsSidebar
              selectedProjectId={selectedProjectId}
              selectedChannelId={selectedChannelId}
              onChannelSelect={setSelectedChannelId}
            />
            
            {/* Chat area */}
            <ChatArea
              selectedProjectId={selectedProjectId}
              selectedChannelId={selectedChannelId}
            />
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}