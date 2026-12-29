export function encodeBytes(bytes: number[]): string {
  const binary = String.fromCharCode(...bytes)
  return btoa(binary)
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '')
}

export function decodeBytes(
  encoded: string | null,
  length: number,
): Uint8Array | null {
  if (!encoded || encoded.length > 64 || !/^[A-Za-z0-9_-]+$/.test(encoded))
    return null
  try {
    const base64 = encoded.replaceAll('-', '+').replaceAll('_', '/')
    const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='))
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0),
    )
    return bytes.length === length && bytes[0] === 1 ? bytes : null
  } catch {
    return null
  }
}

export function seedToBytes(seed: number): number[] {
  const view = new DataView(new ArrayBuffer(4))
  view.setUint32(0, seed)
  return Array.from(new Uint8Array(view.buffer))
}

export function bytesToSeed(bytes: Uint8Array, offset: number): number {
  return new DataView(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength,
  ).getUint32(offset)
}

export function parseConfig(
  encoded: string | null,
): Record<string, unknown> | null {
  if (!encoded || encoded.length > 1024) return null

  try {
    const value: unknown = JSON.parse(atob(encoded))
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null
    return value as Record<string, unknown>
  } catch {
    return null
  }
}

export function isIntegerInRange(
  value: unknown,
  min: number,
  max: number,
): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  )
}
