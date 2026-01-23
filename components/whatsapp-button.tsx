"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/1234567890?text=Hello%20Dr.%20Mitchell,%20I%20would%20like%20to%20schedule%20an%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-medium text-sm">Chat with us</span>
    </a>
  )
}
