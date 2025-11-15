"use client";

import type { Machine } from "@/types/equipment.types";
import useSWR from "swr";
import { StatusIndicator } from "./StatusIndicator";
import { DashboardKPIs } from "./DashboardKPIs";

// Define a fetcher function for SWR
// It takes a URL, fetches it and returns the parsed JSON response
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const Dashboard = () => {
    // Use SWR to fetch machine data from the API endpoint
    const { data, error, isLoading } = useSWR<Machine[]>(
        'api/equipment',
        fetcher,
        {
            refreshInterval: 5000, // Refresh data every 5 seconds
        }
    );

    // Handle error state
    if (error) {
        return (
            <div className="text-red-500">Error loading machine data.</div>
        );
    }

    // Handle loading state
    if (isLoading) {
        return (
            <div className="text-gray-500">Loading machine data...</div>
        );
    }

    // Handle no data state for good practice
    if (!data || data.length === 0) {
        return (
            <div className="text-gray-500">No machine data available.</div>
        );
    }

    // Handle successful data state
    return (
        <div>
            <DashboardKPIs machines={data} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.map((machine) => (
                    <div
                        key={machine.id}
                        className="border rounded-lg p-4 shadow-md bg-black"
                    >
                        <h3 className="text-lg font-semibold mb-2">{machine.name}</h3>
                        <StatusIndicator machineStatus={machine.status} />
                        <div className="mt-2 text-white">
                            <p>Production: {machine.productionRate} units/hour</p>
                            <p>Total Units: {machine.totalUnits}</p>
                            <p>Defects: {machine.defectiveUnits}</p>
                        </div>
                    </div>

                ))}
            </div>
        </div>
    )
}
