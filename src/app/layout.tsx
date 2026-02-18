import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { TooltipProvider } from '@/components/ui/tooltip'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Nimbus HR — AI-powered HR платформа',
  description: 'Голосовые опросы и AI-аналитика для стартапов',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans antialiased`}>
        <TooltipProvider>
          <SidebarProvider 
            style={{ "--sidebar-width": "220px" } as React.CSSProperties}
          >
            <AppSidebar />
            <main className="flex-1 min-h-screen bg-white">
              
              {/* HEADER */}
              <header className="h-11 bg-white border-b border-[#E5E7EB] 
                                flex items-center px-4 gap-3 
                                sticky top-0 z-10">
                <SidebarTrigger className="text-slate-400 
                                          hover:text-slate-600" />
                <div className="flex-1" />
                {/* Bell */}
                <div className="relative">
                  <button className="w-7 h-7 flex items-center 
                                    justify-center rounded-lg 
                                    hover:bg-slate-100 transition-colors">
                    <svg width="15" height="15" viewBox="0 0 24 24" 
                         fill="none" stroke="currentColor" 
                         strokeWidth="2" className="text-slate-400">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                  </button>
                  <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 
                                  bg-red-500 rounded-full text-white 
                                  text-[8px] flex items-center 
                                  justify-center font-medium">
                    3
                  </span>
                </div>
                {/* Avatar */}
                <div className="w-6 h-6 rounded-full overflow-hidden 
                               bg-slate-200">
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=elenaf"
                    alt="Елена Фомина"
                    className="w-full h-full object-cover"
                  />
                </div>
              </header>

              {/* CONTENT */}
              <div className="p-6">
                {children}
              </div>

            </main>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  )
}
