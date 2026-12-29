import {
  bytesToSeed,
  decodeBytes,
  encodeBytes,
  isIntegerInRange,
  parseConfig,
  seedToBytes,
} from '../common/share'

export type GameConfig = {
  rows: number
  columns: number
  bombCount: number
  seed: number
}

export function shareGame(config: GameConfig): string {
  const { rows, columns, bombCount, seed } = config
  return encodeBytes([
    1,
    rows,
    columns,
    Math.floor(bombCount / 256),
    bombCount % 256,
    ...seedToBytes(seed),
  ])
}

export function readGame(encoded: string | null): GameConfig | null {
  const bytes = decodeBytes(encoded, 9)
  const data = bytes
    ? {
        version: 1,
        rows: bytes[1],
        columns: bytes[2],
        bombCount: bytes[3] * 256 + bytes[4],
        seed: bytesToSeed(bytes, 5),
      }
    : parseConfig(encoded)
  if (!data || data.version !== 1) return null
  const { rows, columns, bombCount, seed } = data
  if (!isIntegerInRange(rows, 1, 32) || !isIntegerInRange(columns, 1, 32))
    return null
  if (!isIntegerInRange(bombCount, 0, rows * columns)) return null
  if (!isIntegerInRange(seed, 0, 4_294_967_295)) return null
  return { rows, columns, bombCount, seed }
}
