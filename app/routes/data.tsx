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
        <div className="form-container">
            <h1 className="title">Logins Armazenados</h1>

            <div className="login-list" style={{ width: '100%', marginBottom: '20px' }}>
                {users.length > 0 ? (
                    users.map((user, index) => (
                        <div key={index} style={{
                            background: 'rgba(255,255,255,.1)',
                            padding: '30px',
                            borderRadius: '8px',
                            marginBottom: '10px',
                            color: '#fff'
                        }}>
                            <p><strong>#{index + 1} Email:</strong> {user.email}</p>
                            <p><strong>Senha: </strong>{user.password}</p>
                        </div>
                    ))
                ) : (
                    <p className="errorMessage">Nenhum login registrado!</p>
                )}
            </div>

            <button className="myButton" onClick={handleClearAll} style={{backgroundColor: '#ff4d4d', marginBottom: '10px'}}>
                Excluir todos os dados
            </button>

            <button className="myButton" onClick={handleBack}>
                Voltar
            </button>
        </div>
    )
}