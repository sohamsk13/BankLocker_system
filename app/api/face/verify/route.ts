import { NextResponse } from "next/server"
import { faceVerify } from "@/lib/face-service"

export async function POST(req: Request) {
  const { image } = await req.json()
  if (!image) return NextResponse.json({ ok: false, error: "Missing image" }, { status: 400 })
  const res = await faceVerify(image)
  return NextResponse.json({ ok: true, result: res })
}
