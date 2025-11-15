import { Dashboard } from "@/components/Dashboard";
import { Metadata } from "next";

// New in Next.js 13, we can define metadata for the page
export const metadata: Metadata = {
  title: "Industrial Monitoring Dashboard",
  description: "Real-time monitoring of factory equipment status and performance.",
}
export default function Home() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">
        Industrial Monitoring Dashboard
      </h1>
      <Dashboard />
    </main>
  );
}
