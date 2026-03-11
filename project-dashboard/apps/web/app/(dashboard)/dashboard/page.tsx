import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { StatCards } from "@/components/dashboard/stat-cards";
import { ProjectAnalytics } from "@/components/dashboard/project-analytics";
import { Reminders } from "@/components/dashboard/reminders";
import { TeamCollaboration } from "@/components/dashboard/team-collaboration";
import { ProjectProgress } from "@/components/dashboard/project-progress";
import { TimeTracker } from "@/components/dashboard/time-tracker";
import { ProjectList } from "@/components/dashboard/project-list";
import { AddProjectDialog } from "@/components/dashboard/add-project-dialog";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-sm text-gray-500">Plan, prioritize, and accomplish your tasks with ease.</p>
                </div>
                <div className="flex items-center gap-3">
                    <AddProjectDialog />
                    <Button variant="outline" className="rounded-full px-6 border-gray-300 text-gray-600">
                        Import Data
                    </Button>
                </div>
            </div>

            <StatCards />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column (Main) */}
                <div className="lg:col-span-9 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="h-[250px]">
                            <ProjectAnalytics />
                        </div>
                        <div className="h-[250px]">
                            <Reminders />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-1 h-[300px]">
                            <TeamCollaboration />
                        </div>
                        <div className="md:col-span-1 h-[300px]">
                            <ProjectProgress />
                        </div>
                        <div className="md:col-span-1 h-[300px]">
                            <TimeTracker />
                        </div>
                    </div>
                </div>

                {/* Right Column (Projects) */}
                <div className="lg:col-span-3">
                    <div className="h-full min-h-[500px]">
                        <ProjectList />
                    </div>
                </div>
            </div>
        </div>
    );
}
