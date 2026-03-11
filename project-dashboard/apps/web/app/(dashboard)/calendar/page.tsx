"use client";

import { Calendar, dateFnsLocalizer, Views, ToolbarProps } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { enUS } from 'date-fns/locale'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { Card } from "@/components/ui/card";
import { useState } from 'react';

const locales = {
    'en-US': enUS,
}

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
})

const myEventsList = [
    {
        title: "Project Kickoff",
        start: new Date(2024, 10, 20, 10, 0), // Note: Month is 0-indexed
        end: new Date(2024, 10, 20, 11, 30),
    },
    {
        title: "Design Review",
        start: new Date(2024, 10, 22, 14, 0),
        end: new Date(2024, 10, 22, 16, 0),
    },
    {
        title: "Sprint Planning",
        start: new Date(),
        end: new Date(new Date().setHours(new Date().getHours() + 1)),
    }
]

export default function CalendarPage() {
    const [view, setView] = useState(Views.MONTH);

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
                <p className="text-sm text-gray-500">Manage your schedule and upcoming deadlines.</p>
            </div>

            <Card className="flex-1 p-6 border-none shadow-sm">
                <Calendar
                    localizer={localizer}
                    events={myEventsList}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 'calc(100vh - 200px)' }}
                    views={['month', 'week', 'day', 'agenda']}
                    view={view}
                    onView={(newView: any) => setView(newView)}
                    date={new Date()}
                    toolbar={true}
                    components={{
                        // @ts-ignore
                        toolbar: (props: ToolbarProps) => (
                            <div className="rbc-toolbar flex flex-wrap gap-2 mb-4">
                                <span className="rbc-btn-group">
                                    <button type="button" onClick={() => props.onNavigate('PREV')}>Back</button>
                                    <button type="button" onClick={() => props.onNavigate('TODAY')}>Today</button>
                                    <button type="button" onClick={() => props.onNavigate('NEXT')}>Next</button>
                                </span>
                                <span className="rbc-toolbar-label font-bold text-lg">{props.label}</span>
                                <span className="rbc-btn-group ml-auto">
                                    {['month', 'week', 'day', 'agenda'].map(v => (
                                        <button key={v} type="button" className={view === v ? 'rbc-active' : ''} onClick={() => props.onView(v as any)}>
                                            {v.charAt(0).toUpperCase() + v.slice(1)}
                                        </button>
                                    ))}
                                </span>
                            </div>
                        )
                    }}
                />
            </Card>

            {/* Custom Styles override for Emerald Theme */}
            <style jsx global>{`
        .rbc-calendar {
            font-family: inherit;
        }
        .rbc-toolbar button {
            border-radius: 6px;
            font-size: 14px;
            padding: 6px 12px;
        }
        .rbc-toolbar button.rbc-active {
            background-color: #059669; /* Emerald 600 */
            color: white;
            box-shadow: none;
            border-color: #059669;
        }
        .rbc-event {
            background-color: #34d399; /* Emerald 400 */
            border-radius: 4px;
        }
        .rbc-today {
            background-color: #ecfdf5; /* Emerald 50 */
        }
      `}</style>
        </div>
    )
}
