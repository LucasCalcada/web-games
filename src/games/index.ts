import { Bomb, type LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import { MinesweeperPage } from './minesweeper'

export type GameRoute = {
  name: string
  path: string
  page: ComponentType
  icon: LucideIcon
  listed: boolean
}

const games: GameRoute[] = [
  {
    name: 'games.minesweeper',
    path: '/minesweeper',
    page: MinesweeperPage,
    icon: Bomb,
    listed: true,
  },
]

export default games
