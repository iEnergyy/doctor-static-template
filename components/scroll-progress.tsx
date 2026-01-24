"use client"

import { useEffect, useRef } from "react"
import { scrollProgress } from "@/lib/animations"

export function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (progressRef.current) {
      scrollProgress(progressRef.current)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[100] pointer-events-none">
      <div
        ref={progressRef}
        className="h-full bg-gradient-to-r from-primary via-accent to-primary origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  )
}
