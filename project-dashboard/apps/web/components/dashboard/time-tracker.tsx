"use client";

import { useState, useEffect, useRef } from "react";
import { Pause, Play, Square } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { createClient } from "@repo/supabase/client";
import { toast } from "sonner";

export function TimeTracker() {
    const [isRunning, setIsRunning] = useState(false);
    const [time, setTime] = useState(0); // in seconds
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number | null>(null);
    const supabase = createClient();

    // Format time as HH:MM:SS
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const toggleTimer = async () => {
        if (isRunning) {
            // Stop logic
            clearInterval(intervalRef.current!);
            setIsRunning(false);

            // Save to DB
            const { data: { user } } = await supabase.auth.getUser();
            if (user && startTimeRef.current) {
                const endTime = new Date();
                const startTime = new Date(startTimeRef.current);
                const duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);

                const { error } = await supabase.from('time_entries').insert({
                    user_id: user.id,
                    start_time: startTime.toISOString(),
                    end_time: endTime.toISOString(),
                    duration: duration
                });

                if (error) console.error("Failed to save time entry", error);
                else toast.success("Time entry saved");
            }

        } else {
            // Start logic
            startTimeRef.current = Date.now();
            setIsRunning(true);
            intervalRef.current = setInterval(() => {
                setTime(prev => prev + 1);
            }, 1000);
        }
    };

    const stopTimer = () => {
        if (isRunning) toggleTimer();
        setTime(0);
    }

    return (
        <Card className="border-none shadow-sm h-full bg-[#032d1d] text-white relative overflow-hidden group">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                    <path d="M0 50 Q 50 100 100 50 T 200 50" stroke="white" fill="none" strokeWidth="2" className={isRunning ? "animate-pulse" : ""} />
                </svg>
            </div>

            <div className="p-6 relative z-10 flex flex-col justify-between h-full">
                <div>
                    <h4 className="text-sm font-medium text-emerald-100/70">Time Tracker</h4>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <div className="text-4xl font-mono font-medium tracking-wider">{formatTime(time)}</div>
                </div>

                <div className="flex items-center gap-3 mt-6">
                    <Button
                        onClick={toggleTimer}
                        size="icon"
                        className={`rounded-full w-10 h-10 transition-colors ${isRunning ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-white text-emerald-900 hover:bg-gray-100'}`}
                    >
                        {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    </Button>
                    <Button onClick={stopTimer} size="icon" className="bg-red-500 text-white hover:bg-red-600 rounded-full w-10 h-10">
                        <Square className="w-4 h-4 fill-current" />
                    </Button>
                </div>
            </div>
        </Card>
    );
}
