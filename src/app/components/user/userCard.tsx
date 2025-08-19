import { Task, User } from "@/entities/entity";
import { X } from "lucide-react";
import { useState } from "react";
import MiniCalendar from "../calendar";

interface UserCardProps {
  initialData?: User;
  handleSubmit: (curUser: User) => Promise<void>;
  submitLabel: string;
  handleExit: () => void;
}

export default function UserCard({ initialData, handleSubmit, submitLabel = "Criar", handleExit }: UserCardProps) {
    const [curUser, setCurUser] = useState<User>({
        id: initialData?.id || -1,
        name: initialData?.name || "",
        email: initialData?.email || "",
        password: initialData?.password || "",
        birthdate: initialData?.birthdate || "",
      });

      const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();

          if (curUser.name && curUser.email && curUser.password && curUser.birthdate) {
              handleSubmit(curUser);
          }
      };

    return (
        <form onSubmit={onSubmit} className="fixed inset-0 z-50 flex items-start justify-center bg-black/40">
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
                <h2 className="text-xl font-bold mb-4">{submitLabel == "Criar" ? "Nova" : "Atualizar"} Usuário</h2>

                {/* Input Fields */}
                <div className="mb-10">
                    <div className="mb-6">
                        <input
                            className="border border-gray-300 rounded-md p-2 mb-3 w-full"
                            type="text"
                            placeholder="Nome"
                            value={curUser.name}
                            onChange={(e) =>
                                setCurUser({ ...curUser, name: e.target.value })
                            }
                            required
                        />
                        <input
                            className="border border-gray-300 rounded-md p-2 mb-3 w-full"
                            type="email"
                            placeholder="email"
                            value={curUser.email}
                            onChange={(e) =>
                                setCurUser({ ...curUser, email: e.target.value })
                            }
                            required
                        />
                        <input
                            className="border border-gray-300 rounded-md p-2 w-full"
                            type="password"
                            placeholder="senha"
                            value={curUser.password}
                            onChange={(e) =>
                                setCurUser({ ...curUser, password: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="flex flex-row gap-4">
                        <div className="text-gray-600 text-xs"> Data de Nascimento: </div>
                        <MiniCalendar
                            selectedDate={curUser.birthdate ? new Date(curUser.birthdate) : null}
                            onDateChange={(date) => setCurUser({ ...curUser, birthdate: date?.toISOString() || "" })}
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
