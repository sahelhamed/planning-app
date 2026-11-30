
import { Suspense } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { TripDetailsContainer } from "@/features/trip-details/components/trip-details-container";

type TripDetailsRouteProps = {
  params: Promise<{
    locale: string;
    tripId: string;
  }>;
};

async function TripDetailsContent({ params }: TripDetailsRouteProps) {
  const { tripId } = await params;

  return (
    <AppShell>
      <TripDetailsContainer tripId={tripId} />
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
