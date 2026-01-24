"use client"

import { useEffect, useRef } from "react"
import { cursorFollower } from "@/lib/animations"

export function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (cursorRef.current) {
      cursorFollower(cursorRef.current)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="hidden lg:block fixed w-8 h-8 rounded-full border-2 border-primary/30 pointer-events-none z-[99] mix-blend-difference"
      style={{
        transform: "translate(-50%, -50%)",
        left: 0,
        top: 0,
      }}
    />
  )
}
