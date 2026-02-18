'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, ClipboardList, Users, ChevronDown 
} from 'lucide-react'
import { currentUser } from '@/data/mock'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const navigation = [
  { name: 'Главная',  href: '/',        icon: LayoutDashboard },
  { name: 'Опросы',   href: '/surveys', icon: ClipboardList },
  { name: 'Команда',  href: '/team',    icon: Users },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-[#E5E7EB]">

      {/* HEADER — логотип компании */}
      <SidebarHeader className="px-3 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              size="lg"
              className="hover:bg-sidebar-accent rounded-lg 
                         data-[state=open]:bg-sidebar-accent h-9"
            >
              <div className="w-5 h-5 rounded-[4px] bg-[#5E6AD2] 
                             flex items-center justify-center 
                             flex-shrink-0">
                <span className="text-white font-bold text-[10px]">
                  N
                </span>
              </div>
              <span className="font-semibold text-[13px] 
                              text-sidebar-foreground">
                Nimbus HR
              </span>
              <ChevronDown className="ml-auto w-3.5 h-3.5 
                                     text-sidebar-foreground/40" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* NAVIGATION */}
      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel 
            className="text-[11px] font-medium 
                       text-sidebar-foreground/40 
                       uppercase tracking-wider px-2 mb-1"
          >
            Меню
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className="h-7 text-[13px] rounded-[5px] 
                                 gap-2 px-2
                                 text-sidebar-foreground/60
                                 hover:text-sidebar-foreground
                                 hover:bg-sidebar-accent
                                 data-[active=true]:bg-sidebar-accent
                                 data-[active=true]:text-sidebar-foreground
                                 data-[active=true]:font-medium"
                    >
                      <Link href={item.href}>
                        <item.icon 
                          className="w-[14px] h-[14px]" 
                          strokeWidth={1.8} 
                        />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* FOOTER — пользователь */}
      <SidebarFooter className="px-2 py-3 
                                border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              size="lg"
              className="h-9 hover:bg-sidebar-accent rounded-lg"
            >
              <Avatar className="w-6 h-6 rounded-[4px]">
                <AvatarImage 
                  src={currentUser.avatarUrl} 
                  alt={currentUser.name}
                />
                <AvatarFallback 
                  className="rounded-[4px] text-[10px] bg-[#5E6AD2] 
                             text-white"
                >
                  ЕФ
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col leading-none gap-0.5">
                <span className="text-[12px] font-medium 
                                text-sidebar-foreground">
                  {currentUser.name}
                </span>
                <span className="text-[11px] 
                                text-sidebar-foreground/50">
                  {currentUser.role}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

    </Sidebar>
  )
}
