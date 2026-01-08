"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  className?: string
  variant?: "desktop" | "mobile"
}

export function SearchBar({ className = "", variant = "desktop" }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery("")
    }
  }

  if (variant === "mobile") {
    return (
      <Button variant="ghost" size="icon" className="md:hidden h-10 w-10 hover:bg-gray-100">
        <Search className="h-5 w-5 text-gray-600" />
      </Button>
    )
  }

  return (
    <div className={`hidden md:flex flex-1 max-w-2xl mx-8 ${className}`}>
      <form onSubmit={handleSearch} className="w-full">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <Input
            placeholder="Rechercher un produit, une marque..."
            className="w-full h-12 pl-11 pr-4 bg-gray-50 border-gray-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </form>
    </div>
  )
}

