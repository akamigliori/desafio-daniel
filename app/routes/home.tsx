import { use, useState } from "react"
import { useNavigate } from "react-router"
import '../index.css'

export function meta() {
  return [
    { title: 'Meu app' },
    { name: 'description', content: 'Bem-vindo!' },
  ]
}

export default function App() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate();

  function handleLogin(event: React.SyntheticEvent) {
    event.preventDefault()

    if (!email.includes('@')) {
      setError("Por favor, digite um email válido!")
      return
    }

    const actualList = JSON.parse(localStorage.getItem("userList") || "[]")
    const newUser = { email: email, password: password }
    const updatedList = [...actualList, newUser]

    localStorage.setItem("userList", JSON.stringify(updatedList))

    navigate("/data")
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <form onSubmit={handleLogin}
        className="w-full max-w-[420px] bg-transparent border-2 border-white/20 backdrop-blur-[30px] shadow-[0_0_10px_rgba(255,255,255,0.2)] text-white rounded-[10px] py-12 px-10 flex flex-col items-center"
      >
        <h1 className="text-3x1 font-bold mb-8 [text-shadow:0_0_8px_rgba(77,166,255,.8)] text-center">
          Faça seu Login!
        </h1>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="w-full mb-4 flex flex-col">
          <label htmlFor="email" className="mb-2 text-sm font-medium text-white font-sans">
            Email:
          </label>
          <input
            type="email"
            id="userEmail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full p-3 bg-white rounded-lg text-gray-900 border-none outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="w-full mb-8 flex flex-col">
          <label htmlFor="senha" className="mb-2 text-sm font-medium text-white font-sans">
            Senha:
          </label>
          <input
            type="password"
            id="userPassword"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full p-3 bg-white rounded-lg text-gray-900 border-none outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full p-3 bg-blue-500 text-white rounded-lg text-lg font-bold transition duration-300 hover:bg-blue-600 cursor-pointer"
        >
          Entrar
        </button>
      </form>
    </div>
  )
}