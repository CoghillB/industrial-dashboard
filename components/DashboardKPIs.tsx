import type { Machine } from "@/types/equipment.types";
import { KPICard } from "./KPICard";

interface DashboardKPIsProps {
    machines: Machine[];
}

export const DashboardKPIs = ({ machines }: DashboardKPIsProps) => {
    // --- MATH & DATA CALCULATIONS ---

    // 1. Calculate machines online usint .filter
    const machinesOnline = machines.filter(
        (machine) => machine.status === 'running').length;

    // 2. Calculate total production (using .reduce)
    const totalProduction = machines.reduce(
        (accumulator, machine) => accumulator + machine.productionRate, 0
    );

    // 3. Calculate overall quality (a key OEE metric)
    const totalUnits = machines.reduce((acc, machine) => acc + machine.totalUnits, 0);
    const totalDefects = machines.reduce((acc, machine) => acc + machine.defectiveUnits, 0);

    // Avoid division by zero
    const quality = totalUnits > 0 ? ((totalUnits - totalDefects) / totalUnits) : 0;

    return (
        <div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <KPICard
                title="Machines Online"
                value={`${machinesOnline} / ${machines.length}`}
            />
            <KPICard
                title="Total Production Rate"
                value={totalProduction.toLocaleString()} // Format to show one decimal place
                unit="units/hr"
            />
            <KPICard
                title="Overall Quality"
                value={(quality * 100).toFixed(2)} // Format to show two decimal places
                unit="%"
            />
        </div>
    )



}
