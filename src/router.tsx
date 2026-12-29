import type { ComponentType } from 'react'
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { HomePage } from './home'
import games from './games'

function GamePage({ page: Page }: { page: ComponentType }) {
  const { search } = useLocation()
  return <Page key={search} />
}

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {games.map((game) => (
          <Route
            key={game.path}
            path={game.path}
            element={<GamePage page={game.page} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
