import { connectDB } from "@/lib/mongodb";
import { connect } from "http2";
import { NextResponse } from "next/server";

export async function GET() {
    await connectDB()
  return NextResponse.json({ message: "Connection Successful" });
}