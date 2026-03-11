import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Reminders() {
    return (
        <Card className="border-none shadow-sm h-full flex flex-col justify-between">
            <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-700">Reminders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h4 className="font-semibold text-lg text-emerald-950">Meeting with Arc Company</h4>
                    <p className="text-sm text-gray-400 mt-1">Time: 02.00 pm - 04.00 pm</p>
                </div>

                <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl h-12 gap-2 text-sm">
                    <Video className="w-4 h-4" />
                    Start Meeting
                </Button>
            </CardContent>
        </Card>
    );
}
