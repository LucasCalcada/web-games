import { Bomb, FlaskConical, Layers, type LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import { MinesweeperPage } from './minesweeper'
import { TowerOfHanoiPage } from './tower-of-hanoi'
import { WaterSortPage } from './water-sort'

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
  {
    name: 'games.waterSort',
    path: '/water-sort',
    page: WaterSortPage,
    icon: FlaskConical,
    listed: true,
  },
]

export default games
