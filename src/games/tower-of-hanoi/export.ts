import {
  decodeBytes,
  encodeBytes,
  isIntegerInRange,
  parseConfig,
} from '../common/share'

export type GameConfig = {
  diskCount: number
}

export function shareGame(config: GameConfig): string {
  return encodeBytes([1, config.diskCount])
}

export function readGame(encoded: string | null): GameConfig | null {
  const bytes = decodeBytes(encoded, 2)
  const data = bytes
    ? { version: 1, diskCount: bytes[1] }
    : parseConfig(encoded)
  if (!data || data.version !== 1 || !isIntegerInRange(data.diskCount, 3, 7))
    return null
  return { diskCount: data.diskCount }
}
