import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { faceVerify } from "@/lib/face-service"
import { genOtp, addMinutes } from "@/lib/utils"

export async function POST(req: Request) {
  const { image } = await req.json()
  if (!image) return NextResponse.json({ ok: false, error: "Missing image" }, { status: 400 })

  const fv = await faceVerify(image)
  const verified = !!fv.verified
  if (!verified) {
    return NextResponse.json({ ok: true, verified: false, message: "Face not verified" })
  }

  const user_id = fv.user_id as string
  const { otp_logs } = await getCollections()
  const otp = genOtp(6)
  const now = new Date()
  await otp_logs.insertOne({ mobile: user_id, otp, expires_at: addMinutes(now, 5), created_at: now })

  // Return OTP directly for testing
  return NextResponse.json({ ok: true, verified: true, user_id, otp })
}
