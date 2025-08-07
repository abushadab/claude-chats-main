"use client"

import { Settings } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/headless-sidebar";
import { mockProjects } from "@/data/mockData";

interface AppSidebarProps {
  selectedProjectId: string;
  onProjectSelect: (projectId: string) => void;
}

export function AppSidebar({ selectedProjectId, onProjectSelect }: AppSidebarProps) {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  const getProjectInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  return (
    <Sidebar className={collapsed ? "w-14" : "w-64"} collapsible="icon">
      <SidebarContent className="bg-sidebar">
        <SidebarGroup>
          {!collapsed ? (
            <SidebarGroupLabel className="text-sidebar-foreground font-bold text-lg px-3 py-4 mb-4">
              Wisdom Network
            </SidebarGroupLabel>
          ) : (
            <div className="mb-4 flex justify-center">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                WN
              </div>
            </div>
          )}
          
          <SidebarGroupContent>
            <SidebarMenu>
              {mockProjects.map((project) => {
                const isSelected = selectedProjectId === project.id;
                const initials = getProjectInitials(project.name);
                
                return (
                  <SidebarMenuItem key={project.id}>
                    <SidebarMenuButton 
                      className={`w-full justify-start ${
                        isSelected ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''
                      } group-data-[collapsible=icon]:!p-1`}
                      onClick={() => onProjectSelect(project.id)}
                    >
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded text-xs font-semibold flex items-center justify-center mr-3">
                          {initials}
                        </div>
                        {!collapsed && <span>{project.name}</span>}
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}