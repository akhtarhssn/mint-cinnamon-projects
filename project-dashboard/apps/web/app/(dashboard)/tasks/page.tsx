"use client";

import { useEffect, useState } from "react";
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { createClient } from "@repo/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { TaskColumn } from "@/components/tasks/task-column";
import { TaskCard } from "@/components/tasks/task-card";

type Priority = "low" | "medium" | "high";

type Task = {
    id: string;
    title: string;
    description?: string;
    status: "todo" | "in_progress" | "done";
    priority: Priority;
    color: string; // hex or tailwind token
};
const PRIORITY_META = {
    low: {
        label: "Low",
        color: "bg-slate-200 text-slate-700",
    },
    medium: {
        label: "Medium",
        color: "bg-amber-400 text-black",
    },
    high: {
        label: "High",
        color: "bg-red-500 text-neutral-50",
    },
};


type Column = {
    id: "todo" | "in_progress" | "done";
    title: string;
};

const columns: Column[] = [
    { id: "todo", title: "To Do" },
    { id: "in_progress", title: "In Progress" },
    { id: "done", title: "Done" },
];

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    // const [newTaskTitle, setNewTaskTitle] = useState("");
    const supabase = createClient();

    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: "medium" as Priority,
    });

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        fetchTasks();

        const channel = supabase
            .channel('tasks-realtime')
            .on(
                'postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'tasks' },
                (payload) => {
                    const newTask = payload.new as Task;
                    setTasks(prev => {
                        // Only add if the task doesn't exist (prevents duplicate)
                        if (prev.find(t => t.id === newTask.id)) return prev;
                        return [...prev, newTask];
                    });
                }
            )
            .subscribe();


        return () => {
            supabase.removeChannel(channel);
        }
    }, []);

    const fetchTasks = async () => {
        const { data, error } = await supabase.from('tasks').select('*');
        if (error) {
            console.error(error);
        } else {
            setTasks(data as Task[]);
        }
    };
    const handleAddTask = async () => {
        if (!form.title.trim()) return;

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) return;

        const tempId = crypto.randomUUID();

        const optimisticTask: Task = {
            id: tempId,
            title: form.title,
            description: form.description,
            priority: form.priority,
            color: PRIORITY_META[form.priority].color,
            status: "todo",
        };

        setTasks(prev => [...prev, optimisticTask]);
        setIsCreateOpen(false);

        const { data, error } = await supabase
            .from("tasks")
            .insert({
                title: form.title,
                description: form.description,
                priority: form.priority,
                color: PRIORITY_META[form.priority].color,
                status: "todo",
                user_id: user.id,
            })
            .select()
            .single();

        if (error) {
            toast.error("Failed to create task");
            setTasks(prev => prev.filter(t => t.id !== tempId));
            return;
        }

        setTasks(prev =>
            prev.map(t => (t.id === tempId ? data as Task : t))
        );

        setForm({ title: "", description: "", priority: "medium" });
    };

    const handleDeleteTask = async (taskId: string) => {
        if (!confirm("Are you sure?")) return;
        const {
            data: { user },
            error: authError
        } = await supabase.auth.getUser();

        if (!user) return toast.error("You must be logged in");


        setTasks(prev => prev.filter(t => t.id !== taskId));

        const { data, error } = await supabase
            .from("tasks")
            .delete()
            .eq("id", taskId)
            .eq("user_id", user.id); // ensure policy passes
        if (error) {
            toast.error("Failed to delete task");
            fetchTasks(); // rollback
        }
    };



    function findContainer(id: string) {
        if (columns.map(c => c.id).includes(id as any)) {
            return id;
        }
        const task = tasks.find((t) => t.id === id);
        return task?.status;
    }

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        const activeContainer = findContainer(activeId as string);
        const overContainer = findContainer(overId as string);

        if (!activeContainer || !overContainer || activeContainer === overContainer) {
            return;
        }

        // Move task to new container visually
        setTasks((prev) => {
            const activeItems = prev.filter((t) => t.status === activeContainer);
            const overItems = prev.filter((t) => t.status === overContainer);

            const activeIndex = activeItems.findIndex((t) => t.id === activeId);
            const overIndex = overItems.findIndex((t) => t.id === overId);

            let newIndex;
            if (columns.some(c => c.id === overId)) {
                newIndex = overItems.length + 1;
            } else {
                const isBelowOverItem =
                    over &&
                    active.rect.current.translated &&
                    active.rect.current.translated.top >
                    over.rect.top + over.rect.height;

                const modifier = isBelowOverItem ? 1 : 0;
                newIndex = overIndex >= 0 ? overIndex + modifier : overItems.length + 1;
            }

            return prev.map((t) => {
                if (t.id === activeId) {
                    return { ...t, status: overContainer as any };
                }
                return t;
            });
        });
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        const activeId = active.id;
        const overId = over ? over.id : null;

        const activeContainer = findContainer(activeId as string);
        const overContainer = overId ? findContainer(overId as string) : null;

        if (activeContainer && overContainer) {
            // Persist change
            const task = tasks.find(t => t.id === activeId);
            if (task) {
                await supabase.from('tasks').update({ status: overContainer }).eq('id', activeId);
            }
        }

        setActiveId(null);
    };

    return (
        <>
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Tasks</h1>
                    <div className="flex gap-2">
                        {/* <Input
                            placeholder="Add new task..."
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                            className="w-64"
                        /> */}
                        <Button onClick={() => setIsCreateOpen(true)} size="default" className="bg-emerald-600 hover:bg-emerald-700">
                            Add new task
                            <Plus className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex gap-6 h-full overflow-x-auto pb-4">
                        {columns.map((col) => (
                            <TaskColumn key={col.id} id={col.id} title={col.title} tasks={tasks.filter(t => t.status === col.id)} onDelete={handleDeleteTask} />
                        ))}
                    </div>
                    <DragOverlay>
                        {activeId ? <TaskCard task={tasks.find(t => t.id === activeId)!} onDelete={handleDeleteTask} /> : null}
                    </DragOverlay>
                </DndContext>
            </div>
            {isCreateOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl w-[420px] p-5 space-y-4">
                        <h2 className="text-lg font-semibold">Create task</h2>

                        <Input
                            placeholder="Task title"
                            value={form.title}
                            onChange={(e) =>
                                setForm({ ...form, title: e.target.value })
                            }
                        />

                        <textarea
                            placeholder="Description"
                            className="w-full border rounded-md p-2 text-sm resize-none"
                            rows={3}
                            value={form.description}
                            onChange={(e) =>
                                setForm({ ...form, description: e.target.value })
                            }
                        />

                        {/* Priority selector */}
                        <div className="flex gap-2">
                            {(["low", "medium", "high"] as Priority[]).map(p => (
                                <button
                                    key={p}
                                    onClick={() => setForm({ ...form, priority: p })}
                                    className={`px-3 py-1 rounded-full text-xs font-medium border
              ${form.priority === p
                                            ? PRIORITY_META[p].color
                                            : "bg-white"
                                        }`}
                                >
                                    {PRIORITY_META[p].label}
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setIsCreateOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleAddTask}>
                                Create
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
