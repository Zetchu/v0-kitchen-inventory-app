"use client"

import { useState } from "react"
import { JoinScreen } from "@/components/kitchen/join-screen"
import { KitchenDashboard } from "@/components/kitchen/kitchen-dashboard"

export default function Page() {
  const [kitchen, setKitchen] = useState<{
    name: string
    code: string
    userName: string
  } | null>(null)

  const generateCode = () =>
    Math.floor(1000 + Math.random() * 9000).toString()

  const handleCreate = (name: string, kitchenName: string) => {
    setKitchen({
      name: kitchenName,
      code: generateCode(),
      userName: name,
    })
  }

  const handleJoin = (name: string, _kitchenName: string, code: string) => {
    setKitchen({
      name: `Kitchen ${code}`,
      code,
      userName: name,
    })
  }

  if (!kitchen) {
    return <JoinScreen onJoin={handleJoin} onCreate={handleCreate} />
  }

  return (
    <KitchenDashboard
      kitchenName={kitchen.name}
      roomCode={kitchen.code}
      userName={kitchen.userName}
    />
  )
}
