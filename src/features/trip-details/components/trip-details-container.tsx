
"use client";

import Link from "next/link";

import { useTripDetails } from "@/features/trip-details/hooks/use-trip-details";
import { TripDetailsPage } from "./trip-details-page";

type TripDetailsContainerProps = {
  tripId: string;
};

export function TripDetailsContainer({
  tripId,
}: TripDetailsContainerProps) {
  const { data, isLoading, isError, error } = useTripDetails(tripId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F1E8] p-8">
        <div className="mx-auto max-w-5xl animate-pulse">
          <div className="h-8 w-64 rounded bg-[#D8D1C2]" />
          <div className="mt-6 h-32 rounded-2xl bg-white" />
          <div className="mt-4 h-40 rounded-2xl bg-white" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#F5F1E8] p-8 text-center">
        <h1 className="text-2xl font-semibold text-[#3D3428]">
          Trip details unavailable
        </h1>

        <p className="text-[#756B5D]">
          {error instanceof Error
            ? error.message
            : "We couldn't find the requested trip details."}
        </p>

        <Link
          href="/trips"
          className="rounded-full bg-[#3D3428] px-6 py-3 text-white transition hover:bg-[#554838]"
        >
          Back to trips
        </Link>
      </div>
    );
  }

  if (data.trip.status !== "completed") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#F5F1E8] p-8 text-center">
        <h1 className="text-2xl font-semibold text-[#3D3428]">
          This trip is not ready yet
        </h1>

        <p className="text-[#756B5D]">
          Your itinerary will be available once trip planning is completed.
        </p>

        <Link
          href="/trips"
          className="rounded-full bg-[#3D3428] px-6 py-3 text-white transition hover:bg-[#554838]"
        >
          Back to trips
        </Link>
      </div>
    );
  }

  return (
    <TripDetailsPage
      trip={data.trip}
      itinerary={data.itinerary}
    />
  );
}
