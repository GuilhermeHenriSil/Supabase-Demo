import { Task } from "@/entities/entity";
import { format, parseISO } from "date-fns";
import { Pencil, Trash2, X } from "lucide-react";

interface TaskListItemProps {
  task: Task,
  handleToggleTask: (id: number) => void,
  handleUpdateTask: (updatedTask: Task) => void,
  handleDeleteTask: (id: number) => void
}

export default function TaskListItem({ task, handleToggleTask, handleUpdateTask, handleDeleteTask }: TaskListItemProps) {
    return (
        <div key={task.id} className="border-b border-gray-300 py-2 flex flex-row items-between gap-4 w-1/3 min-w-[300px]">
            <div className="flex gap-2 w-full" style={{ alignItems: 'first baseline' }}>

                <input type="checkbox" checked={task.completed} onChange={() => handleToggleTask(task.id)} />

                <div className=" w-4/5 flex flex-col items-start justify-start">
                  <div className="flex flex-row gap-4 w-full" style={{ alignItems: 'first baseline' }}>
                    <h3 className="font-bold">{task.title}</h3>

                    {task.finishDate && (
                      <span className="text-xs text-gray-400 w-1/5">{format(parseISO(task.finishDate), 'dd/MM/yyyy')}</span>
                    )}

                  </div>
                  
                  <p className="whitespace-normal text-gray-500 text-base">{task.description}</p>
                </div>

                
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
