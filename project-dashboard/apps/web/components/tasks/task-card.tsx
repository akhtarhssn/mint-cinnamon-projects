import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent } from "@/components/ui/card";
import { GripVertical, Trash } from "lucide-react";

type Priority = "low" | "medium" | "high";

type Task = {
    id: string;
    title: string;
    description?: string;
    status: "todo" | "in_progress" | "done";
    priority: Priority;
    color?: string;
};

type TaskCardProps = {
    task: Task;
    onDelete: (taskId: string) => void;
};

const PRIORITY_META: Record<Priority, { label: string; className: string }> = {
    low: { label: "Low", className: "bg-slate-200 text-slate-700" },
    medium: { label: "Medium", className: "bg-amber-400 text-black" },
    high: { label: "High", className: "bg-red-500 text-white" },
};

export function TaskCard({ task, onDelete }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <Card
            ref={setNodeRef}
            style={style}
            className={`cursor-default transition-all ${isDragging ? "opacity-70 shadow-lg" : "hover:shadow-md"
                }`}
        >
            <CardContent className="p-3 flex gap-3">
                {/* Drag handle */}
                <div
                    {...attributes}
                    {...listeners}
                    className="mt-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
                >
                    <GripVertical className="w-4 h-4" />
                </div>

                {/* Task content */}
                <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-gray-900 leading-snug">
                            {task.title}
                        </p>

                        <div className="flex items-center gap-1">
                            {/* Priority badge */}
                            <span
                                className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${PRIORITY_META[task.priority].className
                                    }`}
                            >
                                {PRIORITY_META[task.priority].label}
                            </span>

                            {/* Delete button */}
                            <button
                                onClick={() => onDelete(task.id)}
                                className="text-gray-400 hover:text-red-600 p-1 rounded"
                                title="Delete task"
                            >
                                <Trash className="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    {task.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                            {task.description}
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
