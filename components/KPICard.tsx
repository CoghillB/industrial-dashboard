import React from "react";

export interface KPICardProps {
    title: string;
    value: string;
    unit?: string; // Optional unit of measurement like %, $, etc.
}

export const KPICard = ({ title, value, unit }: KPICardProps) => {
    return (
        <div className="border rounded-lg p-4 shadow-md bg-black">
            <h4 className="text-sm font-medium text-gray-500 uppercase">
                {title}
            </h4>
            <p className="text-3xl font-bold mt-1">
                {value}
                {unit && <span className="text-lg font-normal ml-1">{unit}</span>}
            </p>
        </div>
    )
}