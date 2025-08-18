import { Task, User } from "@/entities/entity";
import { format, parseISO } from "date-fns";
import { Pencil, Trash2, X } from "lucide-react";

interface TaskListItemProps {
  user: User,
  handleUpdateUser: (updatedUser: User) => void,
  handleDeleteUser: (id: number) => void
}

export default function UserListItem({ user, handleUpdateUser, handleDeleteUser }: TaskListItemProps) {
    return (
        <div key={user.id} className="border-b border-gray-300 py-2 flex flex-row items-between gap-4 w-1/3 min-w-[300px]">
            <div className="flex gap-2 w-full" style={{ alignItems: 'first baseline' }}>

                <div className=" w-4/5 flex flex-col items-start justify-start">
                  <div className="flex flex-row gap-4 w-full" style={{ alignItems: 'first baseline' }}>
                    <h3 className="font-bold">{user.name}</h3>

                    {user.birthdate && (
                      <span className="text-xs text-gray-400 w-1/5">{format(parseISO(user.birthdate), 'dd/MM/yyyy')}</span>
                    )}

                  </div>

                  <p className="whitespace-normal text-gray-500 text-base">{user.email}</p>
                </div>

                
            </div>

            <div className="flex items-center gap-2 ml-auto">
                <button className="text-blue-500 hover:text-blue-700" onClick={() => handleUpdateUser(user)}>
                <Pencil className="w-4 h-4"></Pencil>
              </button>

              <button className="text-red-500 hover:text-red-700" onClick={() => handleDeleteUser(user.id)}>
                <Trash2 className="w-4 h-4"></Trash2>
              </button>
            </div>

          </div>
    );
}
