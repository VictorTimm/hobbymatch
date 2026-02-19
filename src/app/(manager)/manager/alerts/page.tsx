"use client";

import { useRouter } from "next/navigation";
import { AlertsPanel, type ManagerAlert } from "@/components/manager/AlertsPanel";

const pageAlerts: ManagerAlert[] = [
  {
    id: "alert-low-participation",
    title: "Low participation detected",
    description:
      "Participation has dropped below target in Community Clubs over the current period.",
    relatedInitiativeId: "community-clubs",
    category: "participation",
    severity: "high",
  },
  {
    id: "alert-budget-overspend",
    title: "Budget overspend risk",
    description:
      "Hack Labs spend is approaching the allocated ceiling. Review initiative details.",
    relatedInitiativeId: "hack-labs",
    category: "budget",
    severity: "medium",
  },
  {
    id: "alert-satisfaction-decline",
    title: "Satisfaction declining",
    description:
      "Wellness Week sentiment trend is down versus previous period benchmark.",
    relatedInitiativeId: "wellness-week",
    category: "satisfaction",
    severity: "low",
  },
];

export default function ManagerAlertsPage() {
  const router = useRouter();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Alerts</h1>
        <p className="text-sm text-gray-700">
          Review unusual trends, acknowledge alerts, and open related initiatives.
        </p>
      </div>

      <AlertsPanel
        alerts={pageAlerts}
        onOpenInitiative={(initiativeId) =>
          router.push(
            `/manager/initiatives/${initiativeId}?timePeriod=monthly&initiativeType=all`,
          )
        }
      />
    </section>
  );
}
