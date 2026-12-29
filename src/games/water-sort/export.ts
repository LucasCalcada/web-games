import {
  bytesToSeed,
  decodeBytes,
  encodeBytes,
  isIntegerInRange,
  parseConfig,
  seedToBytes,
} from '../common/share'
import { MAX_COLORS, MAX_TUBES, MIN_COLORS } from './logic/populate'

export type GameConfig = {
  colorCount: number
  tubeCount: number
  tubeCapacity: number
  seed: number
}

export function shareGame(config: GameConfig): string {
  return encodeBytes([
    1,
    config.colorCount,
    config.tubeCount,
    ...seedToBytes(config.seed),
  ])
}

export function readGame(encoded: string | null): GameConfig | null {
  const bytes = decodeBytes(encoded, 7)
  const data = bytes
    ? {
        version: 1,
        colorCount: bytes[1],
        tubeCount: bytes[2],
        tubeCapacity: 4,
        seed: bytesToSeed(bytes, 3),
      }
    : parseConfig(encoded)
  if (!data || data.version !== 1) return null
  const { colorCount, tubeCount, tubeCapacity, seed } = data
  if (!isIntegerInRange(colorCount, MIN_COLORS, MAX_COLORS)) return null
  if (!isIntegerInRange(tubeCount, colorCount + 1, MAX_TUBES)) return null
  if (tubeCapacity !== 4 || !isIntegerInRange(seed, 0, 4_294_967_295))
    return null
  return { colorCount, tubeCount, tubeCapacity, seed }
}
