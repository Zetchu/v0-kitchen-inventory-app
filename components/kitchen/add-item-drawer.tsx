"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface AddItemDrawerProps {
  onAdd: (name: string, category: string) => void
}

export function AddItemDrawer({ onAdd }: AddItemDrawerProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [category, setCategory] = useState("")

  const handleAdd = () => {
    if (name.trim() && category) {
      onAdd(name.trim(), category)
      setName("")
      setCategory("")
      setOpen(false)
    }
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95"
          aria-label="Add new item"
        >
          <Plus className="h-6 w-6" />
        </button>
      </DrawerTrigger>
      <DrawerContent className="rounded-t-2xl">
        <DrawerHeader className="text-left">
          <DrawerTitle className="text-foreground">Add Item</DrawerTitle>
          <DrawerDescription>Add a new item to your kitchen or shopping list.</DrawerDescription>
        </DrawerHeader>
        <div className="space-y-4 px-4">
          <div className="space-y-2">
            <label htmlFor="item-name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Item Name
            </label>
            <Input
              id="item-name"
              placeholder="e.g. Oat Milk"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-xl bg-secondary/50 text-foreground placeholder:text-muted-foreground"
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="item-category" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Category
            </label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="item-category" className="h-12 rounded-xl bg-secondary/50 text-foreground">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl bg-card text-foreground">
                <SelectItem value="dairy">Dairy</SelectItem>
                <SelectItem value="produce">Produce</SelectItem>
                <SelectItem value="pantry">Pantry</SelectItem>
                <SelectItem value="protein">Protein</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DrawerFooter>
          <Button
            onClick={handleAdd}
            disabled={!name.trim() || !category}
            className="h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add to List
          </Button>
          <DrawerClose asChild>
            <Button variant="secondary" className="h-12 rounded-xl">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
