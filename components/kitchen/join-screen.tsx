"use client"

import { useState } from "react"
import { Refrigerator, Users, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface JoinScreenProps {
  onJoin: (name: string, kitchenName: string, code: string) => void
  onCreate: (name: string, kitchenName: string) => void
}

export function JoinScreen({ onJoin, onCreate }: JoinScreenProps) {
  const [displayName, setDisplayName] = useState("")
  const [roomCode, setRoomCode] = useState("")
  const [kitchenName, setKitchenName] = useState("")
  const [mode, setMode] = useState<"idle" | "join" | "create">("idle")

  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Refrigerator className="h-8 w-8 text-primary" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Kitchen Sync</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Keep your shared kitchen in sync
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="display-name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Display Name
              </label>
              <Input
                id="display-name"
                placeholder="What should we call you?"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="h-12 rounded-xl bg-secondary/50 text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {mode === "idle" && (
              <div className="flex flex-col gap-3 pt-2">
                <Button
                  onClick={() => setMode("create")}
                  disabled={!displayName.trim()}
                  className="h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  Create Kitchen
                </Button>
                <Button
                  onClick={() => setMode("join")}
                  disabled={!displayName.trim()}
                  variant="secondary"
                  className="h-12 rounded-xl"
                  size="lg"
                >
                  <Users className="mr-2 h-5 w-5" />
                  Join Kitchen
                </Button>
              </div>
            )}

            {mode === "join" && (
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <label htmlFor="room-code" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Room Code
                  </label>
                  <Input
                    id="room-code"
                    placeholder="Enter room code"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    className="h-12 rounded-xl bg-secondary/50 text-center font-mono text-lg tracking-widest text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    className="h-12 flex-1 rounded-xl"
                    onClick={() => setMode("idle")}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => onJoin(displayName, "", roomCode)}
                    disabled={!displayName.trim() || !roomCode.trim()}
                    className="h-12 flex-1 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Join
                  </Button>
                </div>
              </div>
            )}

            {mode === "create" && (
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <label htmlFor="kitchen-name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Kitchen Name
                  </label>
                  <Input
                    id="kitchen-name"
                    placeholder="e.g. Apt 4B"
                    value={kitchenName}
                    onChange={(e) => setKitchenName(e.target.value)}
                    className="h-12 rounded-xl bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    className="h-12 flex-1 rounded-xl"
                    onClick={() => setMode("idle")}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => onCreate(displayName, kitchenName)}
                    disabled={!displayName.trim() || !kitchenName.trim()}
                    className="h-12 flex-1 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Create
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Share your room code with roommates to stay in sync
        </p>
      </div>
    </main>
  )
}
