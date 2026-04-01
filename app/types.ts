export type Result<T, E = string> = { ok: true, data: T } | { ok: false, err: E }
export type RGBColor = { r: number, g: number, b: number }
export type InvalidColorPosition = number
