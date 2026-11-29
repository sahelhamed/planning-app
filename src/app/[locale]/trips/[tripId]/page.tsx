
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { getTripById } from "@/lib/mock-db";
import { mockItineraries } from "@/features/trip-details/data/mock-itineraries";
import { TripDetailsPage } from "@/features/trip-details/components/trip-details-page";

type TripDetailsRouteProps = {
  params: Promise<{
    locale: string;
    tripId: string;
  }>;
};

async function TripDetailsContent({ params }: TripDetailsRouteProps) {
  const { tripId } = await params;
  const trip = getTripById(tripId);

  if (!trip || trip.status !== "completed") {
    notFound();
  }

  const itineraryTemplate = mockItineraries[0];

  if (!itineraryTemplate) {
    notFound();
  }

  const itinerary = {
    ...itineraryTemplate,
    tripId,
  };

  return (
    <AppShell>
      <TripDetailsPage trip={trip} itinerary={itinerary} />
    </AppShell>
  );
}

export default function TripDetailsRoute({
  params,
}: TripDetailsRouteProps) {
  return (
    <Suspense
      fallback={
        <AppShell>
          <div className="min-h-screen bg-[#F5F1E8] p-8">
            <div className="mx-auto max-w-5xl animate-pulse">
              <div className="h-8 w-64 rounded bg-[#D8D1C2]" />
              <div className="mt-6 h-32 rounded-2xl bg-white" />
              <div className="mt-4 h-40 rounded-2xl bg-white" />
            </div>
          </div>
        </AppShell>
      }
    >
      <TripDetailsContent params={params} />
    </Suspense>
  );
}
