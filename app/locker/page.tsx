"use client"

import { useState } from "react"
import CameraCapture from "@/components/camera-capture"

async function post(path: string, body: any) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  return res.json()
}

export default function LockerPage() {
  const [userId, setUserId] = useState("")
  const [pin, setPin] = useState("")
  const [otp, setOtp] = useState("")
  const [serverOtp, setServerOtp] = useState<string | null>(null)
  const [verified, setVerified] = useState(false)
  const [granted, setGranted] = useState<boolean | null>(null)

  const handleVerifyFace = async (dataUrl: string) => {
    const data = await post("/api/locker/request-access", { image: dataUrl })
    if (data.ok && data.verified) {
      setVerified(true)
      setUserId(data.user_id)
      setServerOtp(data.otp)
      setOtp(data.otp) // auto-fill for testing UX
    } else {
      setVerified(false)
    }
  }

  const confirm = async () => {
    const data = await post("/api/locker/confirm", { user_id: userId, pin, otp })
    if (data.ok) setGranted(true)
    else setGranted(false)
  }

  return (
    <main className="max-w-xl mx-auto p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Locker Access</h1>
      <section className="p-4 border rounded flex flex-col gap-3">
        <h2 className="text-lg font-medium">1) Face Verification</h2>
        <CameraCapture onCapture={handleVerifyFace} />
        {verified ? (
          <p className="text-green-700">Face verified. OTP generated.</p>
        ) : (
          <p className="text-gray-600">Capture to verify.</p>
        )}
        {serverOtp && <p className="text-sm text-gray-500">Testing OTP: {serverOtp}</p>}
      </section>

      <section className="p-4 border rounded flex flex-col gap-3">
        <h2 className="text-lg font-medium">2) Confirm PIN + OTP</h2>
        <input
          className="border rounded px-3 py-2"
          placeholder="PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
        <button className="px-3 py-2 rounded bg-blue-600 text-white w-fit" onClick={confirm}>
          Unlock
        </button>
        {granted === true && <p className="text-green-700">Unlocked! 🔓</p>}
        {granted === false && <p className="text-red-700">Access denied.</p>}
      </section>
    </main>
  )
}
