"use client"

import { useState, useCallback } from "react"
import { Package, ShoppingCart } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardHeader } from "./dashboard-header"
import { InventoryList } from "./inventory-list"
import { ShoppingList } from "./shopping-list"
import { AddItemDrawer } from "./add-item-drawer"
import { ItemDetailDrawer } from "./item-detail-drawer"
import type { InventoryItem, ShoppingItem } from "@/lib/kitchen-types"

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: "1", name: "Whole Milk", category: "dairy", remaining: 75, addedBy: "Alex" },
  { id: "2", name: "Eggs (dozen)", category: "protein", remaining: 40, addedBy: "Jordan" },
  { id: "3", name: "Spinach", category: "produce", remaining: 15, addedBy: "Alex" },
  { id: "4", name: "Sourdough Bread", category: "pantry", remaining: 60, addedBy: "Sam" },
  { id: "5", name: "Avocados", category: "produce", remaining: 30, addedBy: "Jordan" },
  { id: "6", name: "Greek Yogurt", category: "dairy", remaining: 90, addedBy: "Sam" },
  { id: "7", name: "Chicken Breast", category: "protein", remaining: 10, addedBy: "Alex" },
]

const INITIAL_SHOPPING: ShoppingItem[] = [
  { id: "s1", name: "Olive Oil", category: "pantry", addedBy: "Sam" },
  { id: "s2", name: "Bananas", category: "produce", addedBy: "Jordan" },
  { id: "s3", name: "Cheddar Cheese", category: "dairy", addedBy: "Alex" },
]

interface KitchenDashboardProps {
  kitchenName: string
  roomCode: string
  userName: string
}

export function KitchenDashboard({ kitchenName, roomCode, userName }: KitchenDashboardProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY)
  const [shopping, setShopping] = useState<ShoppingItem[]>(INITIAL_SHOPPING)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("stock")

  const handleItemClick = useCallback((item: InventoryItem) => {
    setSelectedItem(item)
    setDetailOpen(true)
  }, [])

  const handleUpdateRemaining = useCallback((id: string, remaining: number) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, remaining } : item))
    )
    setSelectedItem((prev) => (prev?.id === id ? { ...prev, remaining } : prev))
  }, [])

  const handleMarkEmpty = useCallback((id: string) => {
    const item = inventory.find((i) => i.id === id)
    if (item) {
      setShopping((prev) => [
        ...prev,
        { id: `s-${Date.now()}`, name: item.name, category: item.category, addedBy: userName },
      ])
      setInventory((prev) => prev.filter((i) => i.id !== id))
      setDetailOpen(false)
      setSelectedItem(null)
    }
  }, [inventory, userName])

  const handleToggleShopping = useCallback((id: string) => {
    setShopping((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const handleAddItem = useCallback(
    (name: string, category: string) => {
      if (activeTab === "stock") {
        setInventory((prev) => [
          ...prev,
          {
            id: `i-${Date.now()}`,
            name,
            category,
            remaining: 100,
            addedBy: userName,
          },
        ])
      } else {
        setShopping((prev) => [
          ...prev,
          { id: `s-${Date.now()}`, name, category, addedBy: userName },
        ])
      }
    },
    [activeTab, userName]
  )

  return (
    <div className="mx-auto min-h-dvh max-w-lg">
      <DashboardHeader kitchenName={kitchenName} roomCode={roomCode} />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
        <TabsList className="grid w-full grid-cols-2 rounded-xl bg-secondary p-1">
          <TabsTrigger
            value="stock"
            className="flex items-center gap-2 rounded-lg text-sm data-[state=active]:bg-card data-[state=active]:text-emerald-500 data-[state=active]:shadow-sm"
          >
            <Package className="h-4 w-4" />
            <span>In Stock</span>
            <span className="ml-1 rounded-md bg-secondary px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-500">
              {inventory.length}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="shopping"
            className="flex items-center gap-2 rounded-lg text-sm data-[state=active]:bg-card data-[state=active]:text-orange-400 data-[state=active]:shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Shopping</span>
            <span className="ml-1 rounded-md bg-secondary px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground data-[state=active]:bg-orange-400/10 data-[state=active]:text-orange-400">
              {shopping.length}
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stock" className="mt-4">
          <InventoryList items={inventory} onItemClick={handleItemClick} />
        </TabsContent>

        <TabsContent value="shopping" className="mt-4">
          <ShoppingList items={shopping} onToggle={handleToggleShopping} />
        </TabsContent>
      </Tabs>

      <AddItemDrawer onAdd={handleAddItem} />

      <ItemDetailDrawer
        item={selectedItem}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onUpdateRemaining={handleUpdateRemaining}
        onMarkEmpty={handleMarkEmpty}
      />
    </div>
  )
}
