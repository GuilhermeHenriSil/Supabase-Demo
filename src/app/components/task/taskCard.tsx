import { Task } from "@/entities/entity";
import { X } from "lucide-react";
import { useState } from "react";
import MiniCalendar from "../calendar";

interface TaskCardProps {
  initialData?: Task;
  handleSubmit: (curTask: Task) => Promise<void>;
  submitLabel: string;
  handleExit: () => void;
}

export default function TaskCard({ initialData, handleSubmit, submitLabel = "Criar", handleExit }: TaskCardProps) {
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
                <div className="mb-10">
                    <div className="mb-6">
                        <input
                            className="border border-gray-300 rounded-md p-2 mb-3 w-full"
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

                    <div className="flex flex-row gap-4">
                        <div className="text-gray-600 text-xs"> Data de Finalização (opcional): </div>
                        <MiniCalendar
                            selectedDate={curTask.finishDate ? new Date(curTask.finishDate) : null}
                            onDateChange={(date) => setCurTask({ ...curTask, finishDate: date?.toISOString() || "" })}
                        />
                    </div>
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
