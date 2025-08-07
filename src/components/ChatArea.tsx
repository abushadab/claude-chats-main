"use client"

import { useState } from "react";
import { Hash, Users, Send, Paperclip, Smile } from "lucide-react";
import { mockMessages, mockProjects } from "@/data/mockData";
import { Button } from "@/components/ui/headless-button";
import { Input } from "@/components/ui/headless-input";
import { ScrollArea } from "@/components/ui/headless-scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/headless-avatar";
import { MessageReactions } from "@/components/MessageReactions";
import { ClientOnly } from "@/components/ClientOnly";

interface ChatAreaProps {
  selectedProjectId: string;
  selectedChannelId: string;
}

export function ChatArea({ selectedProjectId, selectedChannelId }: ChatAreaProps) {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  
  const project = mockProjects.find(p => p.id === selectedProjectId);
  const channel = project?.channels.find(c => c.id === selectedChannelId);
  const filteredMessages = messages.filter(m => m.channelId === selectedChannelId);

  if (!project || !channel) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-muted-foreground">
            Select a channel to start chatting
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Choose a project and channel from the sidebar to view messages
          </p>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReact = (messageId: string, emoji: string) => {
    setMessages(prevMessages => 
      prevMessages.map(msg => {
        if (msg.id !== messageId) return msg;
        
        const reactions = msg.reactions || [];
        const existingReaction = reactions.find(r => r.emoji === emoji);
        
        if (existingReaction) {
          // Add current user to existing reaction
          const userAlreadyReacted = existingReaction.users.some(u => u.id === 'current-user');
          if (!userAlreadyReacted) {
            existingReaction.users.push({ id: 'current-user', name: 'You' });
            existingReaction.count++;
          }
        } else {
          // Create new reaction
          reactions.push({
            emoji,
            users: [{ id: 'current-user', name: 'You' }],
            count: 1
          });
        }
        
        return { ...msg, reactions };
      })
    );
  };

  const handleRemoveReaction = (messageId: string, emoji: string) => {
    setMessages(prevMessages => 
      prevMessages.map(msg => {
        if (msg.id !== messageId) return msg;
        
        const reactions = (msg.reactions || [])
          .map(reaction => {
            if (reaction.emoji === emoji) {
              const updatedUsers = reaction.users.filter(u => u.id !== 'current-user');
              return {
                ...reaction,
                users: updatedUsers,
                count: updatedUsers.length
              };
            }
            return reaction;
          })
          .filter(reaction => reaction.count > 0);
        
        return { ...msg, reactions };
      })
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Chat Header */}
      <div className="h-14 border-b border-border bg-background px-6 flex items-center justify-between">
        <div className="flex items-center">
          <Hash className="h-5 w-5 text-muted-foreground mr-2" />
          <h2 className="font-semibold text-foreground">{channel.name}</h2>
          {channel.isPrivate && (
            <span className="ml-2 text-xs bg-muted px-2 py-1 rounded">Private</span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Users className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-4">
          {filteredMessages.map((message, index) => {
            const isConsecutive = 
              index > 0 && 
              filteredMessages[index - 1].author.name === message.author.name &&
              filteredMessages[index - 1].timestamp === message.timestamp;

            return (
              <div key={message.id} className={`group flex ${isConsecutive ? 'mt-1' : 'mt-4'}`}>
                {!isConsecutive && (
                  <Avatar className="h-8 w-8 mr-3 flex-shrink-0">
                    <AvatarFallback className={`text-xs font-semibold ${
                      message.author.type === 'claude' 
                        ? 'bg-primary text-primary-foreground' 
                        : message.author.type === 'agent'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {message.author.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`flex-1 ${isConsecutive ? 'ml-11' : ''}`}>
                  {!isConsecutive && (
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`font-semibold text-sm ${
                        message.author.type === 'claude' 
                          ? 'text-primary' 
                          : message.author.type === 'agent'
                          ? 'text-accent-foreground'
                          : 'text-foreground'
                      }`}>
                        {message.author.name}
                      </span>
                      {message.author.type === 'claude' && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                          AI
                        </span>
                      )}
                      {message.author.type === 'agent' && (
                        <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded">
                          Agent
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {message.timestamp}
                      </span>
                    </div>
                  )}
                  
                  <div className={`text-sm leading-relaxed ${
                    message.author.type === 'claude' 
                      ? 'text-foreground' 
                      : 'text-foreground'
                  }`}>
                    {message.content.split('\n').map((line, lineIndex) => (
                      <div key={lineIndex}>
                        {line}
                        {lineIndex < message.content.split('\n').length - 1 && <br />}
                      </div>
                    ))}
                  </div>
                  
                  <MessageReactions
                    messageId={message.id}
                    reactions={message.reactions || []}
                    currentUserId="current-user"
                    onReact={handleReact}
                    onRemoveReaction={handleRemoveReaction}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="border-t border-border bg-background p-4">
        <ClientOnly>
          <div className="relative">
            <div className="flex items-center bg-muted rounded-lg border border-border" suppressHydrationWarning>
              <Button variant="ghost" size="sm" className="ml-2 flex-shrink-0">
                <Paperclip className="h-4 w-4" />
              </Button>
              
              <Input
                placeholder={`Message #${channel.name}`}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-2"
                suppressHydrationWarning
              />
              
              <div className="flex items-center mr-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 w-6 p-0 mr-1"
                >
                  <Smile className="h-4 w-4" />
                </Button>
                
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  size="sm"
                  className="h-7 px-3"
                >
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </ClientOnly>
      </div>
    </div>
  );
}