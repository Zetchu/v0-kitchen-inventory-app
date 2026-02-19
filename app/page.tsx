"use client"

import { useState, useEffect } from "react"
import { JoinScreen } from "@/components/kitchen/join-screen"
import { KitchenDashboard } from "@/components/kitchen/kitchen-dashboard"
import { authService } from "@/lib/auth"
import { kitchenService } from "@/lib/kitchen-service"

interface KitchenState {
  id: number
  name: string
  code: string
  userName: string
}

export default function Page() {
  const [kitchen, setKitchen] = useState<KitchenState | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Default password that meets backend requirements:
  // - At least 8 characters
  // - Upper case letter
  // - Lower case letter
  // - Number
  // - Special symbol
  const DEFAULT_PASSWORD = "Kitchen123!"

  // Load saved session on mount
  useEffect(() => {
    const loadSession = async () => {
      try {
        // Check if user is authenticated
        if (authService.isAuthenticated()) {
          // Try to get current user from backend
          const user = await authService.getCurrentUser()
          
          // Load kitchen info from localStorage
          const savedKitchen = localStorage.getItem('currentKitchen')
          if (savedKitchen) {
            const kitchenData = JSON.parse(savedKitchen)
            setKitchen(kitchenData)
          } else if (user.kitchen_id) {
            // Fetch kitchen details if not in localStorage
            const kitchenData = await kitchenService.getById(user.kitchen_id)
            const kitchenState = {
              id: kitchenData.id,
              name: kitchenData.name,
              code: kitchenData.code,
              userName: user.display_name,
            }
            setKitchen(kitchenState)
            localStorage.setItem('currentKitchen', JSON.stringify(kitchenState))
          }
        }
      } catch (err) {
        console.error('Failed to restore session:', err)
        // Clear invalid session
        authService.logout()
        localStorage.removeItem('currentKitchen')
      } finally {
        setLoading(false)
      }
    }

    loadSession()
  }, [])

  // Save kitchen to localStorage whenever it changes
  useEffect(() => {
    if (kitchen) {
      localStorage.setItem('currentKitchen', JSON.stringify(kitchen))
    }
  }, [kitchen])

  const handleLogout = () => {
    authService.logout()
    localStorage.removeItem('currentKitchen')
    setKitchen(null)
  }

  const handleCreate = async (name: string, kitchenName: string) => {
    try {
      setLoading(true)
      setError(null)

      // Create the kitchen first
      const newKitchen = await kitchenService.create({ name: kitchenName })
      console.log('Created kitchen:', newKitchen)

      // Register the user with the kitchen code
      const registerData = {
        display_name: name,
        kitchen_code: newKitchen.code,
        password: DEFAULT_PASSWORD,
      }
      console.log('Registering with data:', registerData)
      
      const authResponse = await authService.register(registerData)
      console.log('Registration successful:', authResponse)

      setKitchen({
        id: newKitchen.id,
        name: newKitchen.name,
        code: newKitchen.code,
        userName: name,
      })
    } catch (err) {
      console.error("Failed to create kitchen:", err)
      const errorMessage = err instanceof Error ? err.message : "Failed to create kitchen"
      setError(errorMessage)
      alert(`Error: ${errorMessage}`) // Show popup for visibility
    } finally {
      setLoading(false)
    }
  }

  const handleJoin = async (name: string, _kitchenName: string, code: string) => {
    try {
      setLoading(true)
      setError(null)

      // Get kitchen by code to verify it exists
      const existingKitchen = await kitchenService.getByCode(code)

      // Try to login first (existing user)
      try {
        await authService.login({
          display_name: name,
          kitchen_code: code,
          password: DEFAULT_PASSWORD,
        })
      } catch {
        // If login fails, register as new user
        await authService.register({
          display_name: name,
          kitchen_code: code,
          password: DEFAULT_PASSWORD,
        })
      }

      setKitchen({
        id: existingKitchen.id,
        name: existingKitchen.name,
        code: existingKitchen.code,
        userName: name,
      })
    } catch (err) {
      console.error("Failed to join kitchen:", err)
      const errorMessage = err instanceof Error ? err.message : "Failed to join kitchen"
      setError(errorMessage)
      alert(`Error: ${errorMessage}`) // Show popup for visibility
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!kitchen) {
    return (
      <>
        <JoinScreen onJoin={handleJoin} onCreate={handleCreate} />
        {error && (
          <div className="fixed bottom-4 left-4 right-4 bg-red-500 text-white p-4 rounded-lg">
            {error}
          </div>
        )}
      </>
    )
  }

  return (
    <KitchenDashboard
      kitchenName={kitchen.name}
      roomCode={kitchen.code}
      userName={kitchen.userName}
      kitchenId={kitchen.id}
      onLogout={handleLogout}
    />
  )
}
