import { NextResponse } from "next/server";
import { getAllCities } from "@/lib/server/city-service";

export async function GET() {
  try {
    const cities = getAllCities();

    return NextResponse.json({
      success: true,
      data: cities,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch cities.",
      },
      { status: 500 }
    );
  }
}