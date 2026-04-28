import { useNavigate } from "react-router";
import '../index.css';
import { useEffect, useState } from "react";

interface UserData {
    email: string
    password?: string
}

export default function DataPage() {
    const [users, setUsers] = useState<UserData[]>([])
    const navigate = useNavigate()

    useEffect(() => {
        const storagedData = JSON.parse(localStorage.getItem("userList") || "[]")
        setUsers(storagedData)

    }, [])

    function handleClearAll() {
        localStorage.removeItem("userList")
        setUsers([])
    }

    function handleBack() {
        navigate("/")
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4">

            <div className="w-full max-w-[420px] bg-white/5 border-2 border-white/20 backdrop-blur-[30px] shadow-[0_0_10px_rgba(255,255,255,0.2)] rounded-[10px] py-10 px-8 flex flex-col items-center">

                <h1 className="text-2xl font-bold text-white mb-6 [text-shadow:0px_0px_8px_rgba(77,166,255,.8)] text-center">
                    Logins Armazenados
                </h1>

                <div className="w-full mb-6">
                    {users.length > 0 ? (
                        users.map((user, index) => (
                            <div
                                key={index}
                                className="bg-white/10 p-[30px] rounded-lg mb-3 text-white [text-shadow:0_0_8px_rgba(77,166,255,.8)]"
                            >
                                <p className="mb-1">
                                    <strong className="text-blue-300">#{index + 1} Email:</strong> {user.email}
                                </p>
                                <p>
                                    <strong className="text-blue-300">Senha: </strong>{user.password}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p className="text-red-400 font-bold text-center">Nenhum login registrado!</p>
                    )}
                </div>

                {/* 4. Os botões (sem usar .myButton) */}
                <button
                    onClick={handleClearAll}
                    className="w-full p-3 mb-3 bg-red-500 hover:bg-red-600 transition-colors text-white font-bold rounded-lg cursor-pointer"
                >
                    Excluir todos os dados
                </button>

                <button
                    onClick={handleBack}
                    className="w-full p-3 bg-gray-500 hover:bg-gray-600 transition-colors text-white font-bold rounded-lg cursor-pointer"
                >
                    Voltar
                </button>

            </div>
        </div>
    )
}