// Define possible state for a machine
export type MachineStatus = 'running' | 'idle' | 'error';

// Define the structure for a single sensor reading
export interface SensorReading {
    timestamp: number; // Unix timestamp
    temperature: number; // in Celsius
    pressure: number; // in psi
}

// Define the main machine data structure
export interface Machine {
    id: string;
    name: string;
    status: MachineStatus;
    lastOnline: number;
    productionRate: number; // units produced per hour
    defectiveUnits: number; // count of defective units
    totalUnits: number; // total units produced
    sensorHistory: SensorReading[]; // array of sensor readings 
}