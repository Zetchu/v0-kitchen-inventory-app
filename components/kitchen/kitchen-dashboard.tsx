"use client"

import { useState, useCallback, useEffect } from "react"
import { Package, ShoppingCart } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardHeader } from "./dashboard-header"
import { InventoryList } from "./inventory-list"
import { ShoppingList } from "./shopping-list"
import { AddItemDrawer } from "./add-item-drawer"
import { ItemDetailDrawer } from "./item-detail-drawer"
import type { InventoryItem, ShoppingItem } from "@/lib/kitchen-types"
import { itemService, ItemStatus, type Item } from "@/lib/item-service"
import { authService } from "@/lib/auth"

interface KitchenDashboardProps {
  kitchenName: string
  roomCode: string
  userName: string
  kitchenId: number
  onLogout?: () => void
}

// Helper function to convert backend Item to frontend InventoryItem
function itemToInventoryItem(item: Item, addedBy: string): InventoryItem {
  return {
    id: item.id.toString(),
    name: item.name,
    category: "pantry", // Default category since backend doesn't have this
    remaining: item.quantity_percent,
    addedBy,
  }
}

export function KitchenDashboard({ kitchenName, roomCode, userName, kitchenId, onLogout }: KitchenDashboardProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [shopping, setShopping] = useState<ShoppingItem[]>([])
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("stock")
  const [loading, setLoading] = useState(true)

  // Load inventory from backend on mount
  useEffect(() => {
    async function loadInventory() {
      try {
        setLoading(true)
        const items = await itemService.getByKitchen(kitchenId)
        
        // Separate items into inventory (in_stock) and shopping list (needed)
        const inventoryItems: InventoryItem[] = []
        const shoppingItems: ShoppingItem[] = []
        
        items.forEach((item) => {
          const inventoryItem = itemToInventoryItem(item, userName)
          
          if (item.status === ItemStatus.IN_STOCK) {
            inventoryItems.push(inventoryItem)
          } else if (item.status === ItemStatus.NEEDED) {
            shoppingItems.push({
              id: inventoryItem.id,
              name: inventoryItem.name,
              category: inventoryItem.category,
              addedBy: inventoryItem.addedBy,
            })
          }
        })
        
        setInventory(inventoryItems)
        setShopping(shoppingItems)
      } catch (error) {
        console.error("Failed to load inventory:", error)
      } finally {
        setLoading(false)
      }
    }
    
    loadInventory()
  }, [kitchenId, userName])

  const handleItemClick = useCallback((item: InventoryItem) => {
    setSelectedItem(item)
    setDetailOpen(true)
  }, [])

  const handleUpdateRemaining = useCallback(async (id: string, remaining: number) => {
    try {
      // Update on backend
      await itemService.updateQuantity(Number(id), { quantity_percent: remaining })
      
      // Update local state
      setInventory((prev) =>
        prev.map((item) => (item.id === id ? { ...item, remaining } : item))
      )
      setSelectedItem((prev) => (prev?.id === id ? { ...prev, remaining } : prev))
    } catch (error) {
      console.error("Failed to update item:", error)
      // Could show error toast here
    }
  }, [])

  const handleMarkEmpty = useCallback(async (id: string) => {
    try {
      const item = inventory.find((i) => i.id === id)
      if (item) {
        // Mark as empty on backend (set quantity to 0, which will auto-update status to NEEDED)
        await itemService.updateQuantity(Number(id), { quantity_percent: 0 })
        
        // Move to shopping list
        setShopping((prev) => [
          ...prev,
          { id, name: item.name, category: item.category, addedBy: userName },
        ])
        setInventory((prev) => prev.filter((i) => i.id !== id))
        setDetailOpen(false)
        setSelectedItem(null)
      }
    } catch (error) {
      console.error("Failed to mark item as empty:", error)
    }
  }, [inventory, userName])

  const handleToggleShopping = useCallback(async (id: string) => {
    try {
      // When toggling off shopping list, we restock the item
      await itemService.restock(Number(id))
      
      // Move item from shopping back to inventory with 100% quantity
      const shoppingItem = shopping.find((item) => item.id === id)
      if (shoppingItem) {
        setInventory((prev) => [
          ...prev,
          {
            ...shoppingItem,
            remaining: 100,
          },
        ])
      }
      
      setShopping((prev) => prev.filter((item) => item.id !== id))
    } catch (error) {
      console.error("Failed to restock item:", error)
    }
  }, [shopping])

  const handleAddItem = useCallback(
    async (name: string, category: string) => {
      try {
        if (activeTab === "stock") {
          // Create item in backend with 100% quantity (will be IN_STOCK status)
          const newItem = await itemService.create({
            kitchen_id: kitchenId,
            name,
            quantity_percent: 100,
          })
          
          setInventory((prev) => [
            ...prev,
            itemToInventoryItem(newItem, userName),
          ])
        } else {
          // Create item in backend with 0% quantity (will be NEEDED status)
          const newItem = await itemService.create({
            kitchen_id: kitchenId,
            name,
            quantity_percent: 0,
          })
          
          setShopping((prev) => [
            ...prev,
            {
              id: newItem.id.toString(),
              name: newItem.name,
              category,
              addedBy: userName,
            },
          ])
        }
      } catch (error) {
        console.error("Failed to add item:", error)
      }
    },
    [activeTab, userName, kitchenId]
  )

  return (
    <div className="mx-auto min-h-dvh max-w-lg">
      <DashboardHeader kitchenName={kitchenName} roomCode={roomCode} onLogout={onLogout} />

      {loading ? (
        <div className="flex items-center justify-center p-8">
          <p className="text-muted-foreground">Loading inventory...</p>
        </div>
      ) : (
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
      )}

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
