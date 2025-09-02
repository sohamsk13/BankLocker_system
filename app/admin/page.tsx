"use client"

import { useState } from "react"

async function api(path: string, body: any) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  return res.json()
}

export default function AdminPage() {
  const [userId, setUserId] = useState("")
  const [decision, setDecision] = useState<"approve" | "reject">("approve")
  const [reason, setReason] = useState("")
  const [result, setResult] = useState<any>(null)

  const submit = async () => {
    const data = await api("/api/admin/decision", { user_id: userId, decision, reason })
    setResult(data)
  }

  return (
    <main className="max-w-xl mx-auto p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Admin Panel</h1>
      <div className="flex gap-2">
        <input
          className="border rounded px-3 py-2 w-full"
          placeholder="User ID (mobile)"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <select
          className="border rounded px-3 py-2"
          value={decision}
          onChange={(e) => setDecision(e.target.value as any)}
        >
          <option value="approve">Approve</option>
          <option value="reject">Reject</option>
        </select>
      </div>
      {decision === "reject" && (
        <input
          className="border rounded px-3 py-2 w-full"
          placeholder="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      )}
      <button className="px-3 py-2 rounded bg-blue-600 text-white w-fit" onClick={submit}>
        Submit Decision
      </button>
      {result && (
        <pre className="text-sm bg-gray-50 border rounded p-3 overflow-auto">{JSON.stringify(result, null, 2)}</pre>
      )}
    </main>
  )
}
