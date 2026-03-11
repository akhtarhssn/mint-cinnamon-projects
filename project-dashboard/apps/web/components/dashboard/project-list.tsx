"use client";

import { MoreHorizontal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const projects = [
    {
        title: "Develop API Endpoints",
        date: "Due date: Nov 26, 2024",
        icon: "//",
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Onboarding Flow",
        date: "Due date: Nov 28, 2024",
        icon: "O",
        color: "bg-emerald-100 text-emerald-600",
    },
    {
        title: "Build Dashboard",
        date: "Due date: Nov 30, 2024",
        icon: "+",
        color: "bg-amber-100 text-amber-600",
    },
    {
        title: "Optimize Page Load",
        date: "Due date: Dec 5, 2024",
        icon: "L",
        color: "bg-orange-100 text-orange-600",
    },
    {
        title: "Cross-Browser Testing",
        date: "Due date: Dec 6, 2024",
        icon: "●",
        color: "bg-purple-100 text-purple-600",
    }
];

export function ProjectList() {
    return (
        <Card className="border-none shadow-sm h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium text-gray-700">Project</CardTitle>
                <Button variant="outline" size="sm" className="rounded-full text-xs h-7 gap-1">
                    <Plus className="w-3 h-3" /> New
                </Button>
            </CardHeader>
            <CardContent className="space-y-1">
                {projects.map((project, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer group transition-colors">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${project.color}`}>
                            {project.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-gray-800 truncate group-hover:text-emerald-600">{project.title}</h4>
                            <p className="text-[10px] text-gray-400">{project.date}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
