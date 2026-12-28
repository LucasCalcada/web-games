import { Bomb, Layers, type LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import { MinesweeperPage } from './minesweeper'
import { TowerOfHanoiPage } from './tower-of-hanoi'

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
  {
    name: 'games.towerOfHanoi',
    path: '/tower-of-hanoi',
    page: TowerOfHanoiPage,
    icon: Layers,
    listed: true,
  },
]

export default games
