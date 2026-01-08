"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

interface AddToCartButtonProps {
  onClick: (e?: React.MouseEvent<HTMLButtonElement>) => void
  size?: "sm" | "default"
  className?: string
}

export function AddToCartButton({ onClick, size = "sm", className }: AddToCartButtonProps) {
  return (
    <Button
      size={size}
      className={`w-8 h-6 p-0 cursor-pointer ${className || ""}`}
      onClick={onClick}
    >
      <ShoppingCart className="h-2.5 w-2.5" />
    </Button>
  )
}

