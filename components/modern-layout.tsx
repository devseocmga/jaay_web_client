'use client'

import React, { useState } from 'react'
import { Header } from './header'
import { CategorySidebar } from './category-sidebar'
import { cn } from '@/lib/utils'

interface ModernLayoutProps {
  children: React.ReactNode
  showSidebar?: boolean
  className?: string
}

export function ModernLayout({ 
  children, 
  showSidebar = true, 
  className 
}: ModernLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      
      <div className="flex">
        {showSidebar && (
          <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
              <CategorySidebar />
            </aside>
            
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
              <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setSidebarOpen(false)}>
                <aside className="w-64 bg-white h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="p-4 border-b">
                    <button 
                onClick={() => setSidebarOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
              >
                      ✕
                    </button>
            </div>
                  <CategorySidebar />
          </aside>
              </div>
            )}
          </>
        )}
        
        <main className={cn(
          "flex-1 min-h-screen",
          showSidebar ? "lg:ml-0" : "",
          className
        )}>
            {children}
        </main>
      </div>
    </div>
  )
}