"use client"

import { Plus, Search } from "lucide-react"
import { User } from "@/entities/entity";
import { useEffect, useState } from "react";
import { supabase } from "@/service/supabase-client";
import { useDebounce } from "@/app/components/useDebounce";
import MiniCalendar from "@/app/components/calendar";
import Header from "@/app/components/Header";
import UserCard from "./components/user/userCard";
import UserListItem from "./components/user/userItemList";


export default function Home() {
  const [isUserCard, setIsUserCard] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  const [users, setUsers] = useState<User[]>([])
  const [updatedUser, setUpdatedUser] = useState<User | undefined>(undefined);

  const [textFilter, setTextFilter] = useState<string>(""); // TextFilter que atualiza enquanto o usuário escreve
  const debouncedTextFilter = useDebounce(textFilter, 500); // TextFilter que apenas muda de valor após 500ms após parar de digitar

  const [startDateFilter, setStartDateFilter] = useState<Date | null>(null);
  const [endDateFilter, setEndDateFilter] = useState<Date | null>(null);

  const fetchUsers = async () => {
    let query = supabase
      .from("users")
      .select("*")

    if (textFilter) {
      query = query.ilike("name", `%${debouncedTextFilter}%`);
    }

    if (startDateFilter) {
      query = query.gte("birthdate", startDateFilter.toISOString());
    }

    if (endDateFilter) {
      query = query.lte("birthdate", endDateFilter.toISOString());
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching users:", error);
    } else {
      setUsers(data);
    }
  }

  // Pega a lista quando a página carrega
  useEffect(() => {
    fetchUsers();
  }, []);

  // Pega nova lista após aplicar filtro
  useEffect(() => {
    fetchUsers();
  }, [debouncedTextFilter, startDateFilter, endDateFilter]);

  const handleNewUser = async (newUser: User) => {
    const {error} = await supabase
              .from("users")
              .insert({
                name: newUser.name,
                email: newUser.email,
                password: newUser.password,
                birthdate: newUser.birthdate
              })
              .single()

    if (error) {
      console.error("Error creating user:", error);
    }
    await fetchUsers();
    setIsUserCard(false);
  };

  const handleUpdateUser = async (updatedUser: User) => {
    const { error } = await supabase
      .from("users")
      .update({
        name: updatedUser.name,
        email: updatedUser.email,
        password: updatedUser.password,
        birthdate: updatedUser.birthdate
      })
      .eq("id", updatedUser.id)
      .single();

    if (error) {
      console.error("Error updating user:", error);
    }

    await fetchUsers();
    setIsUserCard(false);
    setIsUpdating(false);
  };

  const handleCreateUserClick = () => {
    setIsUpdating(false);
    setIsUserCard(true);
  }

  const handleUpdateUserClick = (user: User) => {
    setUpdatedUser(user);
    setIsUpdating(true);
    setIsUserCard(true);
  }

  const handleDeleteUser = async (id: number) => {
    const { error } = await supabase
      .from("users")
      .delete()
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error deleting user:", error);
    } else {
      setUsers(users.filter(user => user.id !== id));
    }
  }

  return (
    <div className="font-sans grid grid-rows-[auto_1fr_auto] min-h-screen">
      <Header label={"Gerenciador de Usuários"}></Header>
      <main className="self-start flex flex-col gap-[32px] row-start-2 justify-center items-center w-full">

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

          <div>
            <label htmlFor="startDateFilter">Procurar desde: </label>
            <MiniCalendar
              selectedDate={startDateFilter}
              onDateChange={setStartDateFilter}
            />
          </div>

          <div>
            <label htmlFor="endDateFilter">até: </label>
            <MiniCalendar
              selectedDate={endDateFilter}
              onDateChange={setEndDateFilter}
            />
          </div>
        </div>



        {isUserCard && (
          <UserCard
            initialData={isUpdating ? updatedUser : undefined}
            handleSubmit={isUpdating ? handleUpdateUser : handleNewUser}
            submitLabel={isUpdating ? "Atualizar" : "Criar"}
            handleExit={() => setIsUserCard(false)}
          />
        )}

        {users.length === 0 && !isUserCard ? (
          <div className="text-gray-500">Nenhum usuário criado.</div>
        )
        :
        (
          users.map((user) => (
            <UserListItem key={user.id} user={user} handleUpdateUser={handleUpdateUserClick} handleDeleteUser={handleDeleteUser} />
          ))
        )}

        <button 
          className="fixed bottom-20 right-15 bg-black text-white px-4 py-2 rounded flex flex-row gap-1 cursor-pointer hover:bg-gray-800 transition"
          onClick={handleCreateUserClick}
        >
          <Plus></Plus>
          Novo Usuário
        </button>
      </main>


    </div>
  );
}
