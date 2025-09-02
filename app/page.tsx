"use client"

import { useState } from "react"
import CameraCapture from "@/components/camera-capture"

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, { ...init })
  return res.json()
}

export default function Home() {
  const [mobile, setMobile] = useState("")
  const [otp, setOtp] = useState("")
  const [email, setEmail] = useState("")
  const [otpSent, setOtpSent] = useState<boolean>(false)
  const [otpAccepted, setOtpAccepted] = useState<boolean>(false)
  const [emailLink, setEmailLink] = useState<string>("")
  const [emailVerified, setEmailVerified] = useState<boolean>(false)
  const [faceRegistered, setFaceRegistered] = useState<boolean>(false)
  const [submitted, setSubmitted] = useState<boolean>(false)

  const requestOtp = async () => {
    const data = await api("/api/auth/request-otp", {
      method: "POST",
      body: JSON.stringify({ mobile }),
      headers: { "Content-Type": "application/json" },
    })
    if (data.ok) {
      setOtp(data.otp)
      setOtpSent(true)
    }
  }

  const verifyOtp = async () => {
    const data = await api("/api/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({ mobile, otp }),
      headers: { "Content-Type": "application/json" },
    })
    if (data.ok) setOtpAccepted(true)
  }

  const requestEmailLink = async () => {
    const data = await api("/api/auth/request-email-link", {
      method: "POST",
      body: JSON.stringify({ email, mobile }),
      headers: { "Content-Type": "application/json" },
    })
    if (data.ok) setEmailLink(data.link)
  }

  const handleCapture = async (dataUrl: string) => {
    const data = await api("/api/face/register", {
      method: "POST",
      body: JSON.stringify({ user_id: mobile, image: dataUrl }),
      headers: { "Content-Type": "application/json" },
    })
    if (data.ok) setFaceRegistered(true)
  }

  const submitFinal = async () => {
    const data = await api("/api/users/submit", {
      method: "POST",
      body: JSON.stringify({ mobile }),
      headers: { "Content-Type": "application/json" },
    })
    if (data.ok) setSubmitted(true)
  }

  return (
    <main className="max-w-xl mx-auto p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-balance">User Onboarding & Verification</h1>

      <section className="p-4 border rounded">
        <h2 className="text-lg font-medium mb-2">1) Mobile OTP</h2>
        <div className="flex gap-2">
          <input
            className="border rounded px-3 py-2 w-full"
            placeholder="Enter mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={requestOtp}>
            Send OTP
          </button>
        </div>
        {otpSent && (
          <div className="mt-2 flex gap-2">
            <input
              className="border rounded px-3 py-2 w-full"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button className="px-3 py-2 rounded bg-green-600 text-white" onClick={verifyOtp}>
              Verify OTP
            </button>
          </div>
        )}
        {otpAccepted && <p className="text-green-700 mt-2">Mobile verified</p>}
      </section>

      <section className="p-4 border rounded">
        <h2 className="text-lg font-medium mb-2">2) Email Verification</h2>
        <div className="flex gap-2">
          <input
            className="border rounded px-3 py-2 w-full"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={requestEmailLink}>
            Get Link
          </button>
        </div>
        {emailLink && (
          <div className="mt-2">
            <a className="text-blue-700 underline" href={emailLink} target="_blank" rel="noreferrer">
              Open email link
            </a>
            <button className="ml-2 px-3 py-2 rounded bg-emerald-600 text-white" onClick={() => setEmailVerified(true)}>
              I clicked the link
            </button>
          </div>
        )}
        {emailVerified && <p className="text-green-700 mt-2">Email verified</p>}
      </section>

      <section className="p-4 border rounded">
        <h2 className="text-lg font-medium mb-2">3) Face Registration</h2>
        <CameraCapture onCapture={handleCapture} />
        {faceRegistered && <p className="text-green-700 mt-2">Face registered</p>}
      </section>

      <section className="p-4 border rounded">
        <h2 className="text-lg font-medium mb-2">4) Final Submission</h2>
        <button className="px-3 py-2 rounded bg-indigo-600 text-white" onClick={submitFinal}>
          Submit for Approval
        </button>
        {submitted && <p className="text-green-700 mt-2">Submitted. Status: PENDING_APPROVAL</p>}
      </section>

      <div className="text-sm text-gray-500">
        Note: For local development, set NEXT_PUBLIC_BASE_URL to your app URL so the email link opens correctly.
      </div>
    </main>
  )
}
