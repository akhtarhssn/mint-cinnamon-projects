"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    CheckSquare,
    Calendar,
    BarChart3,
    Users,
    Settings,
    HelpCircle,
    LogOut,
    AppWindow
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@repo/supabase/client";
import { useEffect, useState } from "react";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: CheckSquare, label: "Tasks", href: "/tasks" },
    { icon: Calendar, label: "Calendar", href: "/calendar" },
    { icon: BarChart3, label: "Analytics", href: "/analytics" },
    { icon: Users, label: "Team", href: "/team" },
];

const generalItems = [
    { icon: Settings, label: "Settings", href: "/settings" },
    { icon: HelpCircle, label: "Help", href: "/help" },
];

export function Sidebar() {
    const pathname = usePathname();
    const supabase = createClient();

    const [taskCount, setTaskCount] = useState<number>(0);

    // Fetch tasks count
    useEffect(() => {
        const fetchTaskCount = async () => {
            const {
                data: { user },
                error: authError,
            } = await supabase.auth.getUser();

            if (!user || authError) return;

            const { count, error } = await supabase
                .from("tasks")
                .select("*", { count: "exact", head: true })
                .eq("user_id", user.id);

            if (error) {
                console.error("Failed to fetch task count:", error);
            } else {
                setTaskCount(count ?? 0);
            }
        };

        fetchTaskCount();
    }, []);

    return (
        <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
            <div className="p-6">
                <div className="flex items-center gap-2 font-bold text-2xl text-emerald-700 dark:text-emerald-500 mb-8">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></svg>
                    Donezo
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Menu</h3>
                        <div className="space-y-1">
                            {navItems.map((item) => (
                                <Link key={item.href} href={item.href}>
                                    <Button
                                        variant="ghost"
                                        className={cn(
                                            "w-full justify-start gap-3 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/10",
                                            pathname === item.href && "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 font-medium"
                                        )}
                                    >
                                        <item.icon className={cn("w-5 h-5", pathname === item.href && "text-emerald-600")} />
                                        {item.label}
                                        {item.label === "Tasks" && (
                                            <span className="ml-auto bg-emerald-700 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                                {taskCount}
                                            </span>
                                        )}
                                    </Button>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">General</h3>
                        <div className="space-y-1">
                            {generalItems.map((item) => (
                                <Link key={item.href} href={item.href}>
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-start gap-3 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/10"
                                    >
                                        <item.icon className="w-5 h-5" />
                                        {item.label}
                                    </Button>
                                </Link>
                            ))}
                            <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
                                <LogOut className="w-5 h-5" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-auto p-6">
                <div className="bg-black text-white p-4 rounded-2xl relative overflow-hidden group cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 to-emerald-600/20 opacity-50"></div>
                    <div className="relative z-10">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mb-3">
                            <AppWindow className="w-4 h-4 text-emerald-400" />
                        </div>
                        <h4 className="font-semibold text-sm mb-1">Download our Mobile App</h4>
                        <p className="text-[10px] text-gray-400 mb-3">Get easy in another way</p>
                        <Button size="sm" className="w-full bg-emerald-700 hover:bg-emerald-600 text-white border-none h-8 text-xs rounded-lg">
                            Download
                        </Button>
                    </div>
                </div>
            </div>
        </aside>
    );
}
