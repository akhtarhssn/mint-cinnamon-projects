"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
    { name: "S", total: 40, fill: "url(#pattern-stripe)" },
    { name: "M", total: 70, fill: "#10b981" }, // Emerald 500
    { name: "T", total: 50, fill: "#34d399" }, // Emerald 400
    { name: "W", total: 90, fill: "#064e3b" }, // Emerald 900
    { name: "T", total: 60, fill: "url(#pattern-stripe)" },
    { name: "F", total: 45, fill: "url(#pattern-stripe)" },
    { name: "S", total: 65, fill: "url(#pattern-stripe)" },
];

export function ProjectAnalytics() {
    return (
        <Card className="border-none shadow-sm h-full">
            <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-700">Project Analytics</CardTitle>
            </CardHeader>
            <CardContent className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barSize={40}>
                        <defs>
                            <pattern id="pattern-stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <rect width="2" height="8" transform="translate(0,0)" fill="#e5e7eb"></rect>
                            </pattern>
                        </defs>
                        <XAxis
                            dataKey="name"
                            stroke="#9ca3af"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            padding={{ left: 10, right: 10 }}
                        />
                        <Bar
                            dataKey="total"
                            radius={[20, 20, 20, 20]} // Fully rounded bars
                            background={{ fill: 'transparent' }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
