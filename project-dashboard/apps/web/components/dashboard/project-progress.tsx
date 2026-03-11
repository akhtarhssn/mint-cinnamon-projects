"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
    { name: "Progress", value: 41 },
    { name: "Remaining", value: 59 },
];
const COLORS = ["#059669", "#e5e7eb"]; // Emerald 600, Gray 200

export function ProjectProgress() {
    return (
        <Card className="border-none shadow-sm h-full flex flex-col">
            <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-700">Project Progress</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center justify-center relative">
                <div className="w-full h-[120px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="100%"
                                startAngle={180}
                                endAngle={0}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={0}
                                dataKey="value"
                                cornerRadius={10}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-x-0 bottom-0 top-0 flex flex-col items-center justify-end pb-2">
                        <span className="text-3xl font-bold text-gray-900">41%</span>
                        <span className="text-xs text-gray-400">Project Ended</span>
                    </div>
                </div>

                <div className="flex items-center gap-4 mt-4 w-full justify-center">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                        <span className="text-[10px] text-gray-500">Completed</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
                        <span className="text-[10px] text-gray-500">In Progress</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                        <span className="text-[10px] text-gray-500">Pending</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
