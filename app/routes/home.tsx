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
    const newUser =  { email: email, password: password }
    const updatedList = [...actualList, newUser]

    localStorage.setItem("userList", JSON.stringify(updatedList))

    navigate("/data")
  }

  return (
    <div className="conteudo">
      <form onSubmit={handleLogin}>
        <h1>Faça seu Login!</h1>
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="input-group">
          <label>Email:</label>
          <input
            type="email"
            id="userEmail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Senha:</label>
          <input
            type="password"
            id="userPassword"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <button type="submit">Entrar</button>
      </form>
    </div>
  )
}