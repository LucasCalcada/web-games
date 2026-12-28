import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from './home'
import games from './games'

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {games.map((game) => (
          <Route key={game.path} path={game.path} element={<game.page />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
