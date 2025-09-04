"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function LoginPage() {
  const [mobile, setMobile] = useState("")
  const [pin, setPin] = useState("")
  const [password, setPassword] = useState("")
  const [requireReset, setRequireReset] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const login = async () => {
    try {
      setLoading(true)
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
          router.push("/locker")
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const setCreds = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/auth/set-credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, pin, password }),
      })
      const data = await res.json()
      if (data.ok) router.push("/dashboard")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg border rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-indigo-700">Secure Login</CardTitle>
          <p className="text-sm text-gray-500 mt-1">
            Access your account securely with your credentials
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          <Input
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="rounded-lg"
          />
          <Input
            placeholder="PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="rounded-lg"
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg"
          />
        </CardContent>

        <CardFooter>
          {!requireReset ? (
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              onClick={login}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Login"}
            </Button>
          ) : (
            <Button
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
              onClick={setCreds}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Set PIN & Password"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </main>
  )
}
