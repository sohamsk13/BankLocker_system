"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [mobile, setMobile] = useState("")
  const [pin, setPin] = useState("")
  const [password, setPassword] = useState("")
  const [requireReset, setRequireReset] = useState(false)
  const router = useRouter()

  const login = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile, pin, password }),
    })
    const data = await res.json()
    if (data.ok) {
      if (data.requireReset) {
        setRequireReset(true)
      } else {
        router.push("/dashboard")
      }
    }
  }

  const setCreds = async () => {
    const res = await fetch("/api/auth/set-credentials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile, pin, password }),
    })
    const data = await res.json()
    if (data.ok) router.push("/dashboard")
  }

  return (
    <main className="max-w-sm mx-auto p-6 flex flex-col gap-3">
      <h1 className="text-2xl font-semibold">Login</h1>
      <input
        className="border rounded px-3 py-2"
        placeholder="Mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />
      <input
        className="border rounded px-3 py-2"
        placeholder="PIN"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />
      <input
        className="border rounded px-3 py-2"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {!requireReset ? (
        <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={login}>
          Login
        </button>
      ) : (
        <button className="px-3 py-2 rounded bg-emerald-600 text-white" onClick={setCreds}>
          Set PIN & Password
        </button>
      )}
    </main>
  )
}
