"use client"

import { Milk, Egg, Apple, Wheat, Carrot, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import type { InventoryItem } from "@/lib/kitchen-types"

const categoryIcons: Record<string, React.ElementType> = {
  dairy: Milk,
  produce: Apple,
  pantry: Wheat,
  protein: Egg,
  other: Carrot,
}

function getColor(remaining: number): string {
  if (remaining > 50) return "text-emerald-500"
  if (remaining > 20) return "text-amber-400"
  return "text-red-500"
}

function getBg(remaining: number): string {
  if (remaining > 50) return "bg-emerald-500/15"
  if (remaining > 20) return "bg-amber-400/15"
  return "bg-red-500/15"
}

interface ItemDetailDrawerProps {
  item: InventoryItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateRemaining: (id: string, remaining: number) => void
  onMarkEmpty: (id: string) => void
}

export function ItemDetailDrawer({
  item,
  open,
  onOpenChange,
  onUpdateRemaining,
  onMarkEmpty,
}: ItemDetailDrawerProps) {
  if (!item) return null

  const Icon = categoryIcons[item.category] || Carrot

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="rounded-t-2xl">
        <DrawerHeader className="pb-2">
          <div className="flex flex-col items-center gap-3">
            <div className={`flex h-20 w-20 items-center justify-center rounded-2xl ${getBg(item.remaining)}`}>
              <Icon className={`h-10 w-10 ${getColor(item.remaining)}`} />
            </div>
            <DrawerTitle className="text-xl text-foreground">{item.name}</DrawerTitle>
            <DrawerDescription className="capitalize">{item.category} &middot; Added by {item.addedBy}</DrawerDescription>
          </div>
        </DrawerHeader>

        <div className="space-y-6 px-6 py-4">
          {/* Quantity label */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Remaining</span>
            <span className={`text-2xl font-bold tabular-nums ${getColor(item.remaining)}`}>
              {item.remaining}%
            </span>
          </div>

          {/* Slider */}
          <Slider
            value={[item.remaining]}
            max={100}
            step={5}
            onValueChange={(values) => onUpdateRemaining(item.id, values[0])}
            className="py-2"
          />

          {/* Quick actions */}
          <div className="grid grid-cols-4 gap-2">
            {[25, 50, 75, 100].map((val) => (
              <button
                key={val}
                onClick={() => onUpdateRemaining(item.id, val)}
                className={`rounded-xl py-2.5 text-xs font-medium transition-colors ${
                  item.remaining === val
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {val}%
              </button>
            ))}
          </div>
        </div>

        <DrawerFooter>
          <Button
            onClick={() => onMarkEmpty(item.id)}
            variant="destructive"
            className="h-12 rounded-xl"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Mark as Empty
          </Button>
          <DrawerClose asChild>
            <Button variant="secondary" className="h-12 rounded-xl">
              Done
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
