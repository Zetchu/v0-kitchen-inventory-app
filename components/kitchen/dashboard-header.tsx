"use client"

import { useState } from "react"
import { Refrigerator, Copy, Check, LogOut } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface DashboardHeaderProps {
  kitchenName: string
  roomCode: string
  onLogout?: () => void
}

export function DashboardHeader({ kitchenName, roomCode, onLogout }: DashboardHeaderProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(roomCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <header className="flex items-center justify-between px-4 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <Refrigerator className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground">{kitchenName}</h1>
          <p className="text-xs text-muted-foreground">Kitchen Sync</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={handleCopy} className="focus:outline-none" aria-label="Copy room code">
          <Badge
            variant="secondary"
            className="flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs transition-colors hover:bg-secondary/80"
          >
            {copied ? (
              <Check className="h-3 w-3 text-primary" />
            ) : (
              <Copy className="h-3 w-3 text-muted-foreground" />
            )}
            <span className="font-mono text-foreground">#{roomCode}</span>
          </Badge>
        </button>
        {onLogout && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onLogout}
            className="h-9 w-9"
            aria-label="Logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        )}
      </div>
    </header>
  )
}
