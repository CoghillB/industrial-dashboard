import { NextResponse } from 'next/server';
import type { Machine } from '../../../types/equipment.types';

const generateMockData = (): Machine[] => {
    const now = Date.now();

    return [
        {
            id: 'line-1-welder-001',
            name: 'Welding Robot 1',
            status: 'running',
            lastOnline: now - 10000, // 10 seconds ago
            productionRate: 60,
            defectiveUnits: 2,
            totalUnits: 150,
            sensorHistory: [
                { timestamp: now - 30000, temperature: 85.2, pressure: 300 },
                { timestamp: now - 20000, temperature: 85.5, pressure: 302 },
                { timestamp: now - 10000, temperature: 86.1, pressure: 301 },
            ],
        },
        {
            id: 'line-1-assembler-002',
            name: 'Assembly Unit 2',
            status: 'idle',
            lastOnline: now - 120000, // 2 minutes ago
            productionRate: 120,
            defectiveUnits: 4,
            totalUnits: 310,
            sensorHistory: [
                { timestamp: now - 30000, temperature: 40.0, pressure: 100 },
                { timestamp: now - 20000, temperature: 40.1, pressure: 100 },
                { timestamp: now - 10000, temperature: 39.9, pressure: 99 },
            ],
        },
        {
            id: 'line-1-packer-003',
            name: 'Packaging Station 3',
            status: 'error',
            lastOnline: now - 5000, // 5 seconds ago
            productionRate: 200,
            defectiveUnits: 1,
            totalUnits: 80,
            sensorHistory: [
                { timestamp: now - 30000, temperature: 35.0, pressure: 50 },
                { timestamp: now - 20000, temperature: 35.0, pressure: 51 },
                { timestamp: now - 10000, temperature: 45.0, pressure: 50 }, // Temp spike!
            ],
        },
    ];
};

// New App router syntax
// We export a function named after the HTTP method (GET, POST, etc.)
export async function GET(request: Request) {
    const data = generateMockData();

    // NextResponse.json() automatically sets the Content-Type header to application/json and handles status 200
    return NextResponse.json(data);
}