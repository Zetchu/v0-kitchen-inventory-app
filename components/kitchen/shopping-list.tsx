"use client"

import { useState } from "react"
import { Check, Circle, PackageOpen } from "lucide-react"
import type { ShoppingItem } from "@/lib/kitchen-types"

interface ShoppingListProps {
  items: ShoppingItem[]
  onToggle: (id: string) => void
}

export function ShoppingList({ items, onToggle }: ShoppingListProps) {
  const [animatingIds, setAnimatingIds] = useState<Set<string>>(new Set())

  const handleToggle = (id: string) => {
    setAnimatingIds((prev) => new Set(prev).add(id))
    setTimeout(() => {
      onToggle(id)
      setAnimatingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 400)
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
          <PackageOpen className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="mt-4 text-sm font-medium text-foreground">Shopping list is empty</p>
        <p className="mt-1 text-xs text-muted-foreground">
          All stocked up! Add items with the + button
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2 pb-24">
      {items.map((item) => {
        const isAnimating = animatingIds.has(item.id)
        return (
          <button
            key={item.id}
            onClick={() => handleToggle(item.id)}
            className={`flex w-full items-center gap-4 rounded-xl border border-border bg-card p-4 text-left transition-all duration-300 active:scale-[0.98] ${
              isAnimating ? "opacity-40 scale-95" : "opacity-100"
            }`}
            aria-label={`Mark ${item.name} as bought`}
          >
            <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
              isAnimating
                ? "border-primary bg-primary"
                : "border-muted-foreground/40 bg-transparent"
            }`}>
              {isAnimating && <Check className="h-4 w-4 text-primary-foreground" />}
              {!isAnimating && <Circle className="h-4 w-4 text-transparent" />}
            </div>
            <div className="flex-1 min-w-0">
              <span className={`text-sm font-medium transition-all duration-300 ${
                isAnimating ? "text-muted-foreground line-through" : "text-foreground"
              }`}>
                {item.name}
              </span>
              <p className="text-xs text-muted-foreground capitalize">{item.category}</p>
            </div>
            <span className="text-xs text-muted-foreground">{item.addedBy}</span>
          </button>
        )
      })}
    </div>
  )
}
