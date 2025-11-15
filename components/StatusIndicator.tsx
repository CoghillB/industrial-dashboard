// components/StatusIndicator.tsx
import type { MachineStatus } from "@/types/equipment.types";

const statusColors: Record<MachineStatus, string> = {
    running: "bg-green-500",
    idle: "bg-yellow-500",
    error: "bg-red-500",
};

// 1. Rename 'status' to 'machineStatus' here
interface Props {
    machineStatus: MachineStatus;
}

// 2. Rename 'status' to 'machineStatus' in the destructuring
export const StatusIndicator = ({ machineStatus }: Props) => {

    // 3. Rename 'status' to 'machineStatus' for the lookup
    const color = statusColors[machineStatus] || "bg-gray-400";

    return (
        <div className="flex items-center space-x-2">
            <div className={`h-3 w-3 rounded-full ${color}`} />

            {/* 4. Rename 'status' to 'machineStatus' for the text */}
            <span className="text-sm capitalize">{machineStatus}</span>
        </div>
    );
};