import { Task, User } from "@/entities/entity";
import { format, parseISO } from "date-fns";
import { Eye, EyeOff, Pencil, Trash2, X } from "lucide-react";
import { useState } from "react";

interface TaskListItemProps {
  user: User,
  handleUpdateUser: (updatedUser: User) => void,
  handleDeleteUser: (id: number) => void
}

export default function UserListItem({ user, handleUpdateUser, handleDeleteUser }: TaskListItemProps) {
  const [show, setShow] = useState(false);
  
  const toggleVisibility = () => setShow((prev) => !prev);



    return (
        <div key={user.id} className="border-b border-gray-300 py-2 flex flex-row items-between gap-4 w-1/3 min-w-[300px]">
            <div className="flex gap-2 w-full" style={{ alignItems: 'first baseline' }}>

                <div className=" w-full flex flex-row items-center justify-start gap-2" style={{ alignItems: 'first baseline' }}>
                  <h3 className="w-2/7 font-bold">{user.name}</h3>

                  <p className="w-2/7 whitespace-normal text-gray-500 text-base ">{user.email}</p>

                  <div className="flex flex-row justify-start items-center gap-1 relative w-2/7  ">
                    <button
                      type="button"
                      onClick={toggleVisibility}
                      className=" text-gray-600 hover:text-black"
                      aria-label={show ? 'Hide password' : 'Show password'}
                    >
                      {show ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                    
                    <div
                      className=" whitespace-normal text-gray-500 text-base px-4 py-2 font-mono select-none "
                    >
                      {show ? user.password : '•'.repeat(user.password.length)}
                    </div>

                    
                  </div>


                  



                  <span className="w-1/7 text-xs text-gray-400 ">{format(parseISO(user.birthdate), 'dd/MM/yyyy')}</span>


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
