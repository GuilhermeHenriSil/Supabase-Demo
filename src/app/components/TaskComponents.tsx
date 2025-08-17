import { Task } from "@/entities/entity";
import { Pencil, Trash2, X } from "lucide-react";
import { useState } from "react";

interface TaskListItemProps {
  task: Task,
  handleToggleTask: (id: number) => void,
  handleUpdateTask: (updatedTask: Task) => void,
  handleDeleteTask: (id: number) => void
}

export function TaskListItem({ task, handleToggleTask, handleUpdateTask, handleDeleteTask }: TaskListItemProps) {
    return (
        <div key={task.id} className="border-b border-gray-300 py-2 flex flex-row items-between gap-4 w-1/3 min-w-[300px]">
            <div className="flex items-center gap-2">
                <input type="checkbox" checked={task.completed} onChange={() => handleToggleTask(task.id)} />
                <h3 className="font-bold">{task.title}</h3>
                <p>{task.description}</p>

                <span className="w-8"></span>
            </div>
            
            <div className="flex items-center gap-2 ml-auto">
                <button className="text-blue-500 hover:text-blue-700" onClick={() => handleUpdateTask(task)}>
                <Pencil className="w-4 h-4"></Pencil>
              </button>

              <button className="text-red-500 hover:text-red-700" onClick={() => handleDeleteTask(task.id)}>
                <Trash2 className="w-4 h-4"></Trash2>
              </button>
            </div>

          </div>
    );
}

interface TaskCardProps {
  initialData?: Task;
  handleSubmit: (curTask: Task) => Promise<void>;
  submitLabel: string;
  handleExit: () => void;
}

export function TaskCard({ initialData, handleSubmit, submitLabel = "Criar", handleExit }: TaskCardProps) {
    const [curTask, setCurTask] = useState<Task>({
        id: initialData?.id || -1,
        title: initialData?.title || "",
        description: initialData?.description || "",
        completed: initialData?.completed || false,
        finishDate: initialData?.finishDate || "",
      });

    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(curTask)
        }} className="fixed inset-0 z-50 flex items-start justify-center bg-black/40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-md mt-[25vh]">
                {/* Close Button */}
                <div className="w-full flex justify-end">
                    <button
                        type="button"
                        className="relative right-0 cursor-pointer"
                        onClick={handleExit}
                    >
                        <X />
                    </button>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold mb-4">{submitLabel == "Criar" ? "Nova" : "Atualizar"} Tarefa</h2>

                {/* Input Fields */}
                <div className="mb-6">
                    <input
                        className="border border-gray-300 rounded-md p-2 mb-4 w-full"
                        type="text"
                        placeholder="Título"
                        value={curTask.title}
                        onChange={(e) =>
                            setCurTask({ ...curTask, title: e.target.value })
                        }
                        required
                    />
                    <input
                        className="border border-gray-300 rounded-md p-2 w-full"
                        type="text"
                        placeholder="Descrição (opcional)"
                        value={curTask.description}
                        onChange={(e) =>
                            setCurTask({ ...curTask, description: e.target.value })
                        }
                    />
                </div>

                {/* Submit Button */}
                <div className="w-full flex justify-center">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
                    >
                        {submitLabel}
                    </button>
                </div>
            </div>
        </form>
    );
}
