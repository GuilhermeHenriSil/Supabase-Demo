"use client"

import { Plus, Search } from "lucide-react"
import { Task } from "@/entities/entity";
import { useEffect, useState } from "react";
import { supabase } from "@/service/supabase-client";
import TaskListItem from "@/app/components/taskItemList";
import TaskCard from "@/app/components/taskCard";
import { useDebounce } from "./components/useDebounce";
import MiniCalendar from "./components/calendar";


export default function Home() {
  const [isTaskCard, setIsTaskCard] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  const [tasks, setTasks] = useState<Task[]>([])
  const [updatedTask, setUpdatedTask] = useState<Task | undefined>(undefined);

  const [completedFilter, setCompletedFilter] = useState<boolean | undefined>(undefined);

  const [textFilter, setTextFilter] = useState<string>(""); // TextFilter que atualiza enquanto o usuário escreve
  const debouncedTextFilter = useDebounce(textFilter, 500); // TextFilter que apenas muda de valor após 500ms após parar de digitar

  const [startDateFilter, setStartDateFilter] = useState<Date | null>(null);
  const [endDateFilter, setEndDateFilter] = useState<Date | null>(null);

  const fetchTasks = async () => {
    let query = supabase
      .from("tasks")
      .select("*")

    if (completedFilter !== undefined) {
      query = query.eq("completed", completedFilter);
    }

    if (textFilter) {
      query = query.ilike("title", `%${debouncedTextFilter}%`);
    }

    if (startDateFilter) {
      query = query.gte("finishDate", startDateFilter.toISOString());
    }

    if (endDateFilter) {
      query = query.lte("finishDate", endDateFilter.toISOString());
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching tasks:", error);
    } else {
      setTasks(data);
    }
  }

  // Pega a lista quando a página carrega
  useEffect(() => {
    fetchTasks();
  }, []);

  // Pega nova lista após aplicar filtro
  useEffect(() => {
    fetchTasks();
  }, [completedFilter, debouncedTextFilter, startDateFilter, endDateFilter]);

  const handleNewTask = async (newTask: Task) => {
    const {error} = await supabase
              .from("tasks")
              .insert({
                title: newTask.title,
                description: newTask.description || null,
                completed: newTask.completed,
                finishDate: newTask.finishDate || null
              })
              .single()

    if (error) {
      console.error("Error creating task:", error);
    }
    await fetchTasks();
    setIsTaskCard(false);
  };

  const handleUpdateTask = async (updatedTask: Task) => {
    const { error } = await supabase
      .from("tasks")
      .update({
        title: updatedTask.title,
        description: updatedTask.description || null,
        completed: updatedTask.completed,
        finishDate: updatedTask.finishDate || null
      })
      .eq("id", updatedTask.id)
      .single();

    if (error) {
      console.error("Error updating task:", error);
    }

    await fetchTasks();
    setIsTaskCard(false);
    setIsUpdating(false);
  };

  const handleToggleTask = async (id:number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));

    const {error} = await supabase
      .from("tasks")
      .update({ completed: !tasks.find(task => task.id === id)?.completed })
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error toggling task:", error);
    }
  }

  const handleCreateTaskClick = () => {
    setIsUpdating(false);
    setIsTaskCard(true);
  }

  const handleUpdateTaskClick = (task: Task) => {
    setUpdatedTask(task);
    setIsUpdating(true);
    setIsTaskCard(true);
  }

  const handleDeleteTask = async (id: number) => {
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error deleting task:", error);
    } else {
      setTasks(tasks.filter(task => task.id !== id));
    }
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 sm:pt-2">
      <main className="self-start flex flex-col gap-[32px] row-start-2 justify-center items-center w-full">
        <div>
          <h1 className="text-3xl font-extrabold text-center"> Gerenciador de Tarefas CRUD </h1>
        </div>

        {/* Filtros */}
        <div className="flex flex-row gap-4 w-full items-center px-[5vw] lg:px-[20vw] justify-start">
          <div className="relative flex items-center">
            <input
              type="text"
              value={textFilter}
              onChange={(e) => setTextFilter(e.target.value)}
              placeholder="Procurar por título"
              className="border border-gray-300 rounded-md p-2 pl-10 w-full"
            />
            <Search className="absolute left-3 text-gray-500" />
          </div>

          <select name="completedFilter" id="completedFilter" value={
            completedFilter === true
            ? "true"
            : completedFilter === false
            ? "false"
            : ""
            } onChange={(e) => setCompletedFilter(
              e.target.value === "true"
                ? true
                : e.target.value === "false"
                ? false
                : undefined
            )}>
            <option value="">Todos</option>
            <option value="true">Concluídas</option>
            <option value="false">Pendentes</option>
          </select>

          <div>
            <label htmlFor="startDateFilter">Procurar desde:</label>
            <MiniCalendar
              selectedDate={startDateFilter}
              onDateChange={setStartDateFilter}
            />
          </div>

          <div>
            <label htmlFor="endDateFilter">até:</label>
            <MiniCalendar
              selectedDate={endDateFilter}
              onDateChange={setEndDateFilter}
            />
          </div>
        </div>



        {isTaskCard && (
          <TaskCard
            initialData={isUpdating ? updatedTask : undefined}
            handleSubmit={isUpdating ? handleUpdateTask : handleNewTask}
            submitLabel={isUpdating ? "Atualizar" : "Criar"}
            handleExit={() => setIsTaskCard(false)}
          />
        )}

        {tasks.length === 0 && !isTaskCard ? (
          <div className="text-gray-500">Nenhuma tarefa criada.</div>
        )
        :
        (
          tasks.map((task) => (
            <TaskListItem key={task.id} task={task} handleToggleTask={handleToggleTask} handleUpdateTask={handleUpdateTaskClick} handleDeleteTask={handleDeleteTask} />
          ))
        )}

        <button 
          className="absolute bottom-20 right-15 bg-black text-white px-4 py-2 rounded flex flex-row gap-1 cursor-pointer hover:bg-gray-800 transition"
          onClick={handleCreateTaskClick}
        >
          <Plus></Plus>
          Criar Tarefa
        </button>
      </main>

    </div>
  );
}
