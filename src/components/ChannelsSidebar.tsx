"use client"

import { Hash, Plus } from "lucide-react";
import { mockProjects, mockRecentUsers } from "@/data/mockData";
import { Button } from "@/components/ui/headless-button";
import { ScrollArea } from "@/components/ui/headless-scroll-area";

interface ChannelsSidebarProps {
  selectedProjectId: string;
  selectedChannelId: string;
  onChannelSelect: (channelId: string) => void;
}

export function ChannelsSidebar({ selectedProjectId, selectedChannelId, onChannelSelect }: ChannelsSidebarProps) {
  const project = mockProjects.find(p => p.id === selectedProjectId);
  
  if (!project) return null;

  const textChannels = project.channels.filter(c => c.type === 'text');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="w-60 bg-muted border-r border-border flex flex-col">
      {/* Project Header */}
      <div className="p-4 border-b border-border">
        <h2 className="font-bold text-foreground flex items-center">
          <div className={`w-3 h-3 rounded mr-2 ${project.color}`} />
          {project.name}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">{project.members} members</p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">
          {/* Text Channels */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Text Channels
              </h3>
              <Button variant="ghost" size="sm" className="h-4 w-4 p-0">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            
            <div className="space-y-1">
              {textChannels.map((channel) => (
                <Button
                  key={channel.id}
                  variant="ghost"
                  className={`w-full justify-start h-8 px-2 ${
                    selectedChannelId === channel.id 
                      ? 'bg-accent text-accent-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                  }`}
                  onClick={() => onChannelSelect(channel.id)}
                >
                  <Hash className="h-3 w-3 mr-2" />
                  <span className="text-sm">{channel.name}</span>
                  {channel.unread > 0 && (
                    <span className="ml-auto bg-destructive text-destructive-foreground text-xs rounded-full px-1.5 py-0.5 min-w-[16px] h-4 flex items-center justify-center">
                      {channel.unread}
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </div>

          {/* Recent Users */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Recent Active Users
              </h3>
            </div>
            
            <div className="space-y-1">
              {mockRecentUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center px-2 py-1.5 hover:bg-accent/50 rounded cursor-pointer"
                >
                  <div className="relative">
                    <div className="w-6 h-6 bg-purple-200 text-purple-700 rounded text-xs font-semibold flex items-center justify-center mr-2">
                      {user.avatar}
                    </div>
                    <div className={`absolute -bottom-0 -right-0.5 w-2 h-2 rounded-full border border-background ${getStatusColor(user.status)}`} />
                  </div>
                  <span className="text-sm text-muted-foreground">{user.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}