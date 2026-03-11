import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { TaskCard } from "./task-card";

type Priority = "low" | "medium" | "high";
type Task = {
    id: string;
    title: string;
    description?: string;
    status: "todo" | "in_progress" | "done";
    priority: Priority;
    color: string; // hex or tailwind token
};

export function TaskColumn({ id, title, tasks, onDelete }: { id: string; title: string; tasks: Task[], onDelete: (taskId: string) => void; }) {
    const { setNodeRef } = useDroppable({
        id: id,
    });

    return (
        <div className="flex-1 min-w-[300px] bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 flex flex-col h-full">
            <h3 className="font-semibold mb-4 text-gray-700 flex justify-between items-center">
                {title}
                <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded text-xs">{tasks.length}</span>
            </h3>
            <div ref={setNodeRef} className="flex-1 space-y-3">
                <SortableContext id={id} items={tasks} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <TaskCard key={task.id} task={task} onDelete={onDelete} />
                    ))}
                </SortableContext>
                {tasks.length === 0 && (
                    <div className="h-24 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                        Drop items here
                    </div>
                )}
            </div>
        </div>
    );
}
