import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
    {
        label: "Total Projects",
        value: "24",
        trend: "Increased from last month",
        trendValue: "5+",
        icon: ArrowUpRight,
        color: "bg-emerald-800 text-white", // Dark Green
    },
    {
        label: "Ended Projects",
        value: "10",
        trend: "Increased from last month",
        trendValue: "4+",
        icon: ArrowUpRight,
        color: "bg-white",
    },
    {
        label: "Running Projects",
        value: "12",
        trend: "Increased from last month",
        trendValue: "2+",
        icon: ArrowUpRight,
        color: "bg-white",
    },
    {
        label: "Pending Project",
        value: "2",
        trend: "On Discuss",
        trendValue: "",
        icon: ArrowUpRight,
        color: "bg-white",
    },
];

export function StatCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
                <Card key={i} className={cn("border-none shadow-sm", stat.color === "bg-white" ? "shadow-sm border-gray-100" : "bg-emerald-800 text-white")}>
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <span className={cn("text-sm font-medium", stat.color === "bg-white" ? "text-gray-600" : "text-emerald-100")}>{stat.label}</span>
                            <div className={cn("p-1.5 rounded-full", stat.color === "bg-white" ? "bg-white border text-gray-400" : "bg-white text-emerald-800")}>
                                <stat.icon className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="text-4xl font-bold mb-4">{stat.value}</div>
                        <div className="flex items-center gap-2 text-xs">
                            {stat.trendValue && (
                                <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-semibold", stat.color === "bg-white" ? "bg-emerald-50 text-emerald-600 box-border border border-emerald-100" : "bg-emerald-700 text-emerald-100")}>
                                    {stat.trendValue}
                                </span>
                            )}
                            <span className={cn(stat.color === "bg-white" ? "text-gray-400" : "text-emerald-200")}>{stat.trend}</span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
