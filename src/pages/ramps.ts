import tokensCss from "../styles/tokens.css?raw"

/*
 * The colour ramps behind the tokens, read straight from styles/tokens.css, in two groups:
 * - Info: the interface — brand, neutrals, success / danger / warning, category labels.
 * - Data: charts and categories — debt, spend kinds, assets, bills, tags… grouped by hue.
 * Each step says which tokens use it in light (☀) and dark (☾); a token no screen uses is flagged.
 */

export type Step = { hex: string; light: string[]; dark: string[]; unused: string[] }
export type Ramp = { name: string; steps: Step[] }

const INFO: { name: string; match: RegExp }[] = [
  { name: "Brand · Green", match: /^(brand-\d+|action)$/ },
  { name: "Neutral · Grey", match: /^(grey-\d+|bg-\d|bg-white|bg-dark|bd-\d|text-900|text-700|text-disabled|canvas|card|segment-on|keypad-\w+)$/ },
  { name: "Success", match: /^success$/ },
  { name: "Danger · Red", match: /^(today-red|danger|danger-soft|text-error|flow-out)$/ },
  { name: "Warning · Amber", match: /^warn-\w+$/ },
  { name: "Category labels", match: /^(category-\w+|secondary-\d+|received-soft|blue-\d+)$/ },
]
const DATA = /^(chart|debt|kind|need|asset|bill|tag|life|self|loan)-/

function read(block: string) {
  const out: Record<string, string> = {}
  for (const m of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim()
  return out
}

const split = tokensCss.indexOf(':root[data-theme="dark"]')
const LIGHT = read(tokensCss.slice(0, split))
const DARK_ONLY = read(tokensCss.slice(split))

/** Follows var(--x) to a hex, in one mode (dark falls back to the light value). */
function resolve(name: string, dark: boolean): string | null {
  let v: string | undefined = dark ? (DARK_ONLY[name] ?? LIGHT[name]) : LIGHT[name]
  for (let i = 0; i < 6 && v?.startsWith("var(--"); i++) {
    const n = v.slice(6, v.indexOf(")"))
    v = dark ? (DARK_ONLY[n] ?? LIGHT[n]) : LIGHT[n]
  }
  return v && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : null
}

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Relative lightness, for sorting pale → deep. */
function lightness(hex: string) {
  const c = rgb(hex).map((x) => {
    const s = x / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

/** The hue family a data colour belongs to. */
function hueName(hex: string) {
  const [r, g, b] = rgb(hex).map((x) => x / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  if (max - min < 0.12) return "Grey"
  let h = 0
  if (max === r) h = ((g - b) / (max - min)) % 6
  else if (max === g) h = (b - r) / (max - min) + 2
  else h = (r - g) / (max - min) + 4
  h = (h * 60 + 360) % 360
  if (h < 15 || h >= 340) return "Red"
  if (h < 40) return "Orange"
  if (h < 60) return "Amber"
  if (h < 140) return "Green"
  if (h < 185) return "Teal"
  if (h < 225) return "Blue"
  if (h < 255) return "Indigo"
  if (h < 290) return "Violet"
  return "Pink"
}
const HUES = ["Red", "Orange", "Amber", "Green", "Teal", "Blue", "Indigo", "Violet", "Pink", "Grey"]

function build(names: string[], used: Set<string>) {
  const steps = new Map<string, Step>()
  for (const n of names)
    for (const dark of [false, true]) {
      const hex = resolve(n, dark)
      if (!hex) continue
      const s = steps.get(hex) ?? { hex, light: [], dark: [], unused: [] }
      ;(dark ? s.dark : s.light).push(n)
      if (!used.has(n) && !s.unused.includes(n)) s.unused.push(n)
      steps.set(hex, s)
    }
  return [...steps.values()].sort((a, b) => lightness(b.hex) - lightness(a.hex))
}

/**
 * `used` holds the token names some screen or component refers to (tokens.css itself doesn't
 * count, except where one token is built from another).
 */
export function ramps(used: Set<string>): { info: Ramp[]; data: Ramp[] } {
  const names = Object.keys(LIGHT)
  // A token another token is built from counts as used when that one is.
  for (const n of names) {
    const v = LIGHT[n]
    const ref = v?.startsWith("var(--") ? v.slice(6, v.indexOf(")")) : null
    if (ref && used.has(n)) used.add(ref)
  }
  const info = INFO.map((f) => ({ name: f.name, steps: build(names.filter((n) => f.match.test(n)), used) })).filter((r) => r.steps.length)
  const dataNames = names.filter((n) => DATA.test(n))
  const byHue = new Map<string, string[]>()
  for (const n of dataNames) {
    const hex = resolve(n, false)
    if (!hex) continue
    const h = hueName(hex)
    byHue.set(h, [...(byHue.get(h) ?? []), n])
  }
  const data = HUES.filter((h) => byHue.has(h)).map((h) => ({ name: `Data · ${h}`, steps: build(byHue.get(h)!, used) }))
  return { info, data }
}
