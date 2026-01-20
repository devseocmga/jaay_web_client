'use client'

import React, { useState } from 'react'
import { Header } from '@/components/header'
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
    <div className="h-screen bg-gray-50 overflow-hidden flex flex-col">
      {/* Header as Card */}
      <div className="px-16 pt-2 pb-0">
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
          <Header 
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            sidebarOpen={sidebarOpen}
          />
        </div>
      </div>
      <div className="flex flex-1 min-h-0">
        {showSidebar && (
          <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-72 px-4 pt-6">
              <div className="sticky top-20 max-h-full overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                <CategorySidebar />
              </div>
            </aside>
            
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
              <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setSidebarOpen(false)}>
                <aside
                  className="w-72 h-full overflow-y-auto bg-transparent"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="p-4 border-b">
                    <button 
                onClick={() => setSidebarOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
              >
                      ✕
                    </button>
                  </div>
                  <div className="m-3 rounded-2xl border border-gray-200 bg-white shadow-sm h-[calc(100%-4rem)] overflow-y-auto">
                    <CategorySidebar />
                  </div>
                </aside>
              </div>
            )}
          </>
        )}
        
        <main className={cn(
          "flex-1 min-h-0 overflow-y-auto",
          showSidebar ? "lg:ml-0" : "",
          className
        )}>
            {children}
        </main>
      </div>
    </div>
  )
}