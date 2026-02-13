"use client"

import { Milk, Egg, Apple, Wheat, Carrot, ShoppingCart } from "lucide-react"
import type { InventoryItem } from "@/lib/kitchen-types"

const categoryIcons: Record<string, React.ElementType> = {
  dairy: Milk,
  produce: Apple,
  pantry: Wheat,
  protein: Egg,
  other: Carrot,
}

function getBarColor(remaining: number): string {
  if (remaining > 50) return "bg-emerald-500"
  if (remaining > 20) return "bg-amber-400"
  return "bg-red-500"
}

function getBarBg(remaining: number): string {
  if (remaining > 50) return "bg-emerald-500/15"
  if (remaining > 20) return "bg-amber-400/15"
  return "bg-red-500/15"
}

interface InventoryListProps {
  items: InventoryItem[]
  onItemClick: (item: InventoryItem) => void
}

export function InventoryList({ items, onItemClick }: InventoryListProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
          <ShoppingCart className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="mt-4 text-sm font-medium text-foreground">No items in stock</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Tap the + button to add your first item
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2 pb-24">
      {items.map((item) => {
        const Icon = categoryIcons[item.category] || Carrot
        return (
          <button
            key={item.id}
            onClick={() => onItemClick(item)}
            className="flex w-full items-center gap-4 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:bg-secondary/50 active:scale-[0.98]"
            aria-label={`${item.name}, ${item.remaining}% remaining`}
          >
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getBarBg(item.remaining)}`}>
              <Icon className={`h-5 w-5 ${item.remaining > 50 ? "text-emerald-500" : item.remaining > 20 ? "text-amber-400" : "text-red-500"}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <span className={`text-xs font-semibold tabular-nums ${item.remaining > 50 ? "text-emerald-500" : item.remaining > 20 ? "text-amber-400" : "text-red-500"}`}>
                  {item.remaining}%
                </span>
              </div>
              {/* Progress bar */}
              <div className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${getBarBg(item.remaining)}`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getBarColor(item.remaining)}`}
                  style={{ width: `${item.remaining}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Added by {item.addedBy}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
