"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Search, Star, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";

const mails = [
    { id: 1, sender: "Alice Smith", subject: "Project Update", preview: "Hi team, just wanted to share the latest...", time: "10:30 AM", read: false },
    { id: 2, sender: "Bob Johnson", subject: "Meeting Reminder", preview: "Don't forget about the sync at 2 PM.", time: "Yesterday", read: true },
    { id: 3, sender: "Support", subject: "Ticket #1234 Resolved", preview: "Your issue has been marked as resolved.", time: "Oct 24", read: true },
];

export default function MailPage() {
    return (
        <div className="h-[calc(100vh-120px)] flex flex-col">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Inbox</h1>
            </div>

            <div className="flex h-full gap-6">
                {/* Mail List */}
                <Card className="w-1/3 border-none shadow-sm flex flex-col">
                    <div className="p-4 border-b">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input placeholder="Search mail..." className="pl-10" />
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        <div className="divide-y">
                            {mails.map((mail) => (
                                <div key={mail.id} className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${!mail.read ? 'bg-emerald-50/50' : ''}`}>
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className={`text-sm ${!mail.read ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>{mail.sender}</h4>
                                        <span className="text-xs text-gray-400">{mail.time}</span>
                                    </div>
                                    <h5 className="text-sm font-medium text-gray-800 mb-1">{mail.subject}</h5>
                                    <p className="text-xs text-gray-500 line-clamp-2">{mail.preview}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </Card>

                {/* Mail Content */}
                <Card className="flex-1 border-none shadow-sm p-6 flex items-center justify-center text-gray-400">
                    Select a message to view
                </Card>
            </div>
        </div>
    );
}
