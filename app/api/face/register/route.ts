import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { faceRegister } from "@/lib/face-service"

export async function POST(req: Request) {
  const { user_id, image } = await req.json()
  if (!user_id || !image) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 })

  const res = await faceRegister(user_id, image)
  if (!res.success) return NextResponse.json({ ok: false, error: res.error || "Face register failed" }, { status: 400 })

  const { users } = await getCollections()
  await users.updateOne({ mobile: user_id }, { $set: { face_registered: true, updated_at: new Date() } })
  return NextResponse.json({ ok: true, message: res.message })
}
