"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  // Remplacez ce numéro par votre numéro WhatsApp Business
  const phoneNumber = "221XXXXXXXXX" // Format: code pays + numéro sans espaces
  const message = encodeURIComponent("Bonjour, j'ai une question concernant vos produits.")

  const handleClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] p-0 shadow-lg transition-all hover:bg-[#20BA5A] hover:scale-110"
      aria-label="Contacter sur WhatsApp"
    >
      <MessageCircle className="h-6 w-6 text-white" />
    </Button>
  )
}
