
import { NextResponse } from "next/server";

import {
  getTripDetails,
  removeTrip,
} from "@/lib/server/mock-db";

interface RouteContext {
  params: Promise<{
    tripId: string;
  }>;
}

export async function GET(
  _request: Request,
  context: RouteContext
) {
  const { tripId } = await context.params;
  const tripDetails = getTripDetails(tripId);

  if (!tripDetails) {
    return NextResponse.json(
      {
        success: false,
        message: "Trip details not found.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: tripDetails,
  });
}

export async function DELETE(
  _request: Request,
  context: RouteContext
) {
  const { tripId } = await context.params;
  const deleted = removeTrip(tripId);

  if (!deleted) {
    return NextResponse.json(
      {
        success: false,
        message: "Trip not found.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Trip deleted successfully.",
  });
}
