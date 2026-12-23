import { NextResponse } from "next/server";
import salesData from "../../../../public/data/sales-2022-2024.json";

export async function GET() {
  return NextResponse.json(salesData);
}