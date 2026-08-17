import { NextResponse } from "next/server"
import { getCategories } from "@/lib/marketplace-queries"
export async function GET() { return NextResponse.json(await getCategories()) }
