import { useState, useEffect } from 'react'
import UserCard from './components/UserCard'

function App() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchUser = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch('https://randomuser.me/api/')
      if (!response.ok) throw new Error('Error al obtener usuario')
      const data = await response.json()
      setUser(data.results[0])
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Random User Explorer</h1>
        <p className="subtitle">Frontend III — Práctica Servicios RandomUser</p>
      </header>

      <main className="app-main">
        {isLoading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Cargando usuario...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>Error: {error}</p>
          </div>
        )}

        {!isLoading && !error && user && <UserCard user={user} />}

        <button
          className="btn-refresh"
          onClick={fetchUser}
          disabled={isLoading}
        >
          {isLoading ? 'Cargando...' : 'Nuevo Usuario Aleatorio'}
        </button>
      </main>
    </div>
  )
}

export default App
