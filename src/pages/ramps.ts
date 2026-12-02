import tokensCss from "../styles/tokens.css?raw"

/*
 * The colour ramps behind the tokens, read straight from styles/tokens.css, in two groups:
 * - Info: the interface — brand, secondary, neutrals, success / error / warning / info, one family each.
 * - Data: charts and categories — debt, spend kinds, assets, bills, tags… grouped by palette family.
 * Each step says which tokens use it in light (☀) and dark (☾); a token no screen uses is flagged.
 */

export type Step = { hex: string; light: string[]; dark: string[]; unused: string[] }
export type Ramp = { name: string; steps: Step[] }

const INFO: { name: string; match: RegExp }[] = [
  { name: "Brand", match: /^(brand-\d+|action)$/ },
  { name: "Secondary · Peach", match: /^secondary-\d+$/ },
  { name: "Neutral", match: /^(grey-\d+|bg-\d|bg-white|bg-dark|bd-\d|text-900|text-700|text-disabled|canvas|card|segment-on|keypad-\w+)$/ },
  { name: "Success", match: /^success$/ },
  { name: "Error", match: /^(today-red|danger|danger-soft|text-error)$/ },
  { name: "Warning", match: /^warn-\w+$/ },
  { name: "Info", match: /^info(-\w+)?$/ },
]
// Category labels and money-out sit with the data colours, in their own palette family.
const DATA = /^(chart|debt|kind|need|asset|bill|tag|life|self|loan|category|received|blue|flow)-/
/** Tokens set up ahead of the screens that will use them: shown as normal swatches. */
const READY = /^info(-\w+)?$/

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

/** The palette family a token is built from (tokens point at --color-<family>-<step>). */
function family(name: string): string | null {
  let v: string | undefined = LIGHT[name]
  for (let i = 0; i < 6 && v?.startsWith("var(--"); i++) {
    const n = v.slice(6, v.indexOf(")"))
    if (n === "color-white" || n === "color-black") return "neutral"
    const m = /^color-([a-z]+)-\d+$/.exec(n)
    if (m) return m[1]
    v = LIGHT[n]
  }
  return null
}
const FAMILIES = ["error", "orange", "peach", "warning", "yellow", "success", "teal", "sky", "info", "indigo", "violet", "pink", "brand", "neutral"]
const title = (f: string) => f[0].toUpperCase() + f.slice(1)

function build(names: string[], used: Set<string>) {
  const steps = new Map<string, Step>()
  for (const n of names)
    for (const dark of [false, true]) {
      const hex = resolve(n, dark)
      if (!hex) continue
      const s = steps.get(hex) ?? { hex, light: [], dark: [], unused: [] }
      ;(dark ? s.dark : s.light).push(n)
      if (!used.has(n) && !READY.test(n) && !s.unused.includes(n)) s.unused.push(n)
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
    const f = family(n)
    if (!f) continue
    byHue.set(f, [...(byHue.get(f) ?? []), n])
  }
  const order = [...FAMILIES, ...[...byHue.keys()].filter((f) => !FAMILIES.includes(f))]
  const data = order.filter((f) => byHue.has(f)).map((f) => ({ name: `Data · ${title(f)}`, steps: build(byHue.get(f)!, used) }))
  return { info, data }
}
