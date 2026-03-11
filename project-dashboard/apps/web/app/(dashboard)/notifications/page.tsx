"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, CheckCircle, Info, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const notifications = [
    { id: 1, type: "info", title: "New Feature Available", message: "Check out the new Tasks board view!", time: "2 hours ago" },
    { id: 2, type: "success", title: "Project Completed", message: "Onboarding Flow has been marked as done.", time: "5 hours ago" },
    { id: 3, type: "warning", title: "Meeting Starting", message: "Sync with Design Team in 10 minutes.", time: "Yesterday" },
];

export default function NotificationsPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                <p className="text-sm text-gray-500">Stay updated with latest activities.</p>
            </div>

            <div className="space-y-4">
                {notifications.map((note) => (
                    <Card key={note.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4 flex gap-4 items-start">
                            <div className={`p-2 rounded-full ${note.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                                    note.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                                        'bg-blue-100 text-blue-600'
                                }`}>
                                {note.type === 'success' ? <CheckCircle className="w-5 h-5" /> :
                                    note.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
                                        <Info className="w-5 h-5" />}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-semibold text-gray-800">{note.title}</h4>
                                    <span className="text-xs text-gray-400">{note.time}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{note.message}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
