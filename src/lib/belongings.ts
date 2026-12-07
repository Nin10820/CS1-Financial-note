/**
 * Things you own — the iPhone app's Belongings (ios/FinancialNote/Logic/Belongings.swift).
 * Land, a car, a watch, a bag, Lego: things whose price is hard to pin down. The value is yours
 * (estimate), what you paid, or what's left after it loses some each year. Nothing here looks a
 * price up, and nothing gives advice to buy or sell.
 */
import { fold } from "./analysis"

export type BelongingIcon =
  | "land"
  | "house"
  | "car"
  | "motorbike"
  | "bicycle"
  | "watch"
  | "bag"
  | "lego"
  | "cards"
  | "sneakers"
  | "figure"
  | "boardGame"
  | "coins"
  | "camera"
  | "laptop"
  | "phone"
  | "gadget"
  | "sport"
  | "furniture"
  | "appliance"
  | "art"
  | "other"

/** How it's valued: your estimate, worn down a little each year from what you paid, or what you paid. */
export type BelongingValue = "estimate" | "depreciate" | "paid"

/** How a collected piece is kept. New keeps its price; used and damaged ones are worth less. */
export type BelongingCondition = "sealed" | "likeNew" | "used" | "damaged"

export type Belonging = {
  id: string
  name: string
  icon: BelongingIcon
  mode: BelongingValue
  /** What you paid, in đồng; 0 when you don't know. */
  paid: number
  /** "YYYY-MM-DD" bought. */
  boughtOn: string
  /** Your value, in đồng (estimate mode). */
  estimate: number
  /** "YYYY-MM-DD" the estimate was last checked. */
  estimatedOn: string
  /** Percent it loses a year (depreciate mode), e.g. 10. */
  lossPerYear: number
  /** It never goes below this percent of what you paid. */
  floorPct: number
  /** A quick sale fetches this percent of its value, e.g. 70. */
  quickSalePct: number
  /** Where the price came from: "Chợ Tốt 12/2026", "shop's quote". */
  source?: string
  note?: string
  createdAt: number
  sample?: boolean
  /** A collection (Lego, watches, cards…): worth what its pieces are worth. */
  isCollection?: boolean
  /** The collection this piece belongs to. */
  parentId?: string
  /** A piece: its code or model (a set number, a card number), the year it came out, its condition. */
  code?: string
  year?: number
  condition?: BelongingCondition
  /** Its picture (a Lego set's, from Rebrickable's image server). */
  image?: string
  /** The family's, kept for use (a bed, a dryer): you wouldn't sell it, so no quick-sale number. */
  keeps?: boolean
  /** "YYYY-MM-DD" it was sold, and what it fetched. A sold thing stays in the list, greyed. */
  soldOn?: string
  soldFor?: number
}

export const ICONS: { icon: BelongingIcon; label: string }[] = [
  { icon: "land", label: "Land" },
  { icon: "house", label: "House" },
  { icon: "car", label: "Car" },
  { icon: "motorbike", label: "Motorbike" },
  { icon: "bicycle", label: "Bicycle" },
  { icon: "watch", label: "Watch" },
  { icon: "bag", label: "Bag" },
  { icon: "lego", label: "Lego" },
  { icon: "cards", label: "Cards" },
  { icon: "sneakers", label: "Sneakers" },
  { icon: "figure", label: "Figures / models" },
  { icon: "boardGame", label: "Board games" },
  { icon: "coins", label: "Coins & notes" },
  { icon: "camera", label: "Camera" },
  { icon: "laptop", label: "Laptop" },
  { icon: "phone", label: "Phone" },
  { icon: "gadget", label: "Gadget (keyboard, headphones…)" },
  { icon: "sport", label: "Sports gear" },
  { icon: "furniture", label: "Furniture (bed, chair…)" },
  { icon: "appliance", label: "Home appliance" },
  { icon: "art", label: "Art" },
  { icon: "other", label: "Other" },
]

export const CONDITIONS: { value: BelongingCondition; label: string; short: string; share: number }[] = [
  { value: "sealed", label: "New / sealed", short: "New", share: 1 },
  { value: "likeNew", label: "Like new", short: "Like new", share: 0.8 },
  { value: "used", label: "Used", short: "Used", share: 0.6 },
  { value: "damaged", label: "Damaged / missing parts", short: "Damaged", share: 0.3 },
]
export const conditionOf = (c: BelongingCondition) => CONDITIONS.find((x) => x.value === c)!

export const MODES: { value: BelongingValue; label: string; hint: string }[] = [
  { value: "estimate", label: "Your estimate", hint: "For land, watches, bags, collectibles: you set the value. Update it when you see a real price." },
  { value: "depreciate", label: "Wears down", hint: "For phones, laptops, keyboards, headphones, bikes, cars: its worth goes down a little each year, worked out from what you paid." },
  { value: "paid", label: "What you paid", hint: "Keeps what you paid. Good when you'd rather not guess." },
]

/** Whole days from `a` to `b` ("YYYY-MM-DD"), in local time. */
export function daysBetween(a: string, b: string) {
  const at = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number)
    return Date.UTC(y, m - 1, d)
  }
  return Math.round((at(b) - at(a)) / 86_400_000)
}

/** Its worth on `today`. */
export function value(b: Belonging, today: string) {
  if (b.mode === "estimate") return b.estimate
  if (b.mode === "paid") return b.paid
  const years = Math.max(0, daysBetween(b.boughtOn, today) / 365.25)
  const kept = Math.pow(1 - Math.min(b.lossPerYear, 100) / 100, years)
  const floor = (b.paid * b.floorPct) / 100
  return Math.round(Math.max(b.paid * kept, floor))
}

/** What it would fetch if it had to go fast. */
export function quickSale(b: Belonging, today: string) {
  if (b.keeps) return 0
  return Math.round((value(b, today) * b.quickSalePct) / 100)
}

const live = (list: Belonging[]) => list.filter((b) => !b.isCollection && !b.soldOn)

/** Everything together. A collection counts through its pieces, so it's never counted twice. */
export const total = (list: Belonging[], today: string) => live(list).reduce((t, b) => t + value(b, today), 0)
export const quickTotal = (list: Belonging[], today: string) => live(list).reduce((t, b) => t + quickSale(b, today), 0)

/** Newest first, sold ones at the end. */
export function listOrder(a: Belonging, b: Belonging) {
  if (!a.soldOn !== !b.soldOn) return a.soldOn ? 1 : -1
  return b.createdAt - a.createdAt
}

/** The pieces of a collection, newest first; sold ones last. */
export const pieces = (c: Belonging, all: Belonging[]) => all.filter((b) => b.parentId === c.id).sort(listOrder)

/** Worth of one thing: a collection is the sum of its pieces. */
export const worth = (b: Belonging, all: Belonging[], today: string) => (b.isCollection ? total(pieces(b, all), today) : value(b, today))
export const quickWorth = (b: Belonging, all: Belonging[], today: string) => (b.isCollection ? quickTotal(pieces(b, all), today) : quickSale(b, today))

/** Things on their own and collections (not the pieces inside), for the list. */
export const topLevel = (all: Belonging[]) => all.filter((b) => !b.parentId).sort(listOrder)

/** An estimate not looked at for half a year: a quiet "Check this value?". */
export const needsCheck = (b: Belonging, today: string) => b.mode === "estimate" && daysBetween(b.estimatedOn, today) >= 182

export function pct(v: number) {
  return `${v === Math.round(v) ? v : v.toFixed(1)}%`
}

/** "today", "3 days ago", "4 months ago", "2 years ago". */
export function ago(iso: string, today: string) {
  const d = daysBetween(iso, today)
  if (d < 1) return "today"
  if (d === 1) return "yesterday"
  if (d < 31) return `${d} days ago`
  if (d < 365) {
    const m = Math.floor(d / 30)
    return m === 1 ? "a month ago" : `${m} months ago`
  }
  const y = Math.floor(d / 365)
  return y === 1 ? "a year ago" : `${y} years ago`
}

/** The grey line under its name: "Estimate · 4 months ago", "−10% a year…", "Collection · 5 pieces". */
export function line(b: Belonging, all: Belonging[], today: string): string {
  if (b.soldOn) return `Sold ${ago(b.soldOn, today)}`
  if (b.keeps) return `Family's · ${plainLine(b, all, today)}`
  return plainLine(b, all, today)
}

function plainLine(b: Belonging, all: Belonging[], today: string) {
  // A piece: its code, year and condition first ("21060 · 2023 · New").
  if (b.parentId && !needsCheck(b, today)) {
    const bits = [b.code, b.year ? String(b.year) : undefined, b.condition ? conditionOf(b.condition).short : undefined].filter(Boolean)
    if (bits.length) return bits.join(" · ")
  }
  if (b.isCollection) {
    const p = pieces(b, all).filter((x) => !x.soldOn)
    if (!p.length) return "Collection · empty"
    const count = `${p.length} ${p.length === 1 ? "piece" : "pieces"}`
    const stale = p.filter((x) => needsCheck(x, today)).length
    return stale > 0 ? `${count} · ${stale} to check` : `Collection · ${count}`
  }
  if (b.mode === "estimate") return needsCheck(b, today) ? "Check this value?" : `Estimate · ${ago(b.estimatedOn, today)}`
  if (b.mode === "depreciate") return `−${pct(b.lossPerYear)} a year, from what you paid`
  return "What you paid"
}

/** The tile from the name: "đất", "Lego", "Rolex"… */
export function guessIcon(name: string): BelongingIcon {
  const n = fold(name)
  const has = (p: string) => new RegExp(p).test(n)
  if (has("dat|land|so do|lo dat|m2")) return "land"
  if (has("nha|can ho|chung cu|house|apartment")) return "house"
  if (has("o to|oto|xe hoi|car|mazda|toyota|vinfast|honda city|kia")) return "car"
  if (has("xe dap|bike|bicycle|giant|trek|martin") && !has("motorbike")) return "bicycle"
  if (has("xe may|vision| sh |air blade|wave|vespa|motorbike|scooter")) return "motorbike"
  if (has("dong ho|watch|rolex|seiko|omega|casio|citizen")) return "watch"
  if (has("tui|bag| lv |louis|chanel|gucci|hermes|vi da")) return "bag"
  if (has("lego")) return "lego"
  if (has("the bai|pokemon|yugioh|one piece card|tcg|card|the cau thu")) return "cards"
  if (has("sneaker|jordan|yeezy|dunk|air force|giay suu tam")) return "sneakers"
  if (has("figure|mo hinh|gundam|funko|nendoroid|art toy|blind box|labubu")) return "figure"
  if (has("board ?game|catan|ma soi|co ty phu|monopoly|splendor")) return "boardGame"
  if (has("dong xu|tien xu|tien co|tien giay|xu co|numismatic|coin collection")) return "coins"
  if (has("collect|suu tam")) return "lego"
  if (has("may anh|camera|leica|fuji|sony a|canon|nikon")) return "camera"
  if (has("laptop|macbook|may tinh")) return "laptop"
  if (has("ban phim|keyboard|keychron|chuot|mouse|logitech|tai nghe|airpods|headphone|earbuds|loa|speaker|man hinh|monitor|ps5|playstation|nintendo|switch|xbox|tay cam|apple watch|kindle|may doc sach|ipad")) return "gadget"
  if (has("iphone|dien thoai|phone|samsung|xiaomi|redmi|poco|oppo|vivo|pixel")) return "phone"
  if (has("tranh| art |painting|tuong")) return "art"
  if (has("vot|racket|cau long|tennis|pickleball|gay golf|golf|giay chay")) return "sport"
  if (has("nem|giuong|ghe|ban lam viec|tu quan ao|sofa|mattress|chair|desk|kymdan|van thanh")) return "furniture"
  if (has("may say|may giat|tu lanh|dieu hoa|may lanh|lo vi song|noi chien|may loc|robot hut|hitachi|dryer|fridge")) return "appliance"
  return "other"
}

/** How it's usually valued: phones, laptops, cars and bikes lose value; the rest you estimate. */
export function guessMode(icon: BelongingIcon): BelongingValue {
  return ["car", "motorbike", "bicycle", "laptop", "phone", "camera", "gadget", "sport", "furniture", "appliance"].includes(icon) ? "depreciate" : "estimate"
}

/** A usual yearly loss for the kind of thing. */
export function usualLoss(icon: BelongingIcon) {
  if (icon === "phone" || icon === "laptop" || icon === "gadget") return 25
  if (icon === "camera") return 15
  return 10
}

/** Clothes and everyday shoes: spending, even when they cost a lot (designer pieces aside). */
export function isClothes(name: string) {
  const n = fold(name)
  const clothes = / (ao|quan|vay|dam|giay|dep|non|mu|tat|vo|khan|shirt|pants|jeans|dress|shoes|socks|jacket|hoodie|uniqlo|zara|h&m) /.test(n)
  const designer = /lv|louis|gucci|chanel|hermes|dior|prada|jordan|yeezy|rolex|sneaker suu tam/.test(n)
  return clothes && !designer
}

/* ── Overview's three cards ───────────────────────────────── */

/** Things that hold their value (tài sản), everyday things that wear with use (tiêu sản), collections. */
export type BelongingGroup = "lasting" | "everyday" | "collection"

export const GROUPS: { group: BelongingGroup; title: string; empty: string; hint: string }[] = [
  { group: "lasting", title: "Holds value", empty: "Land, a house, a watch, a bag", hint: "Things that keep their worth. Update a value when you see a real price." },
  { group: "everyday", title: "Everyday things", empty: "Phones, laptops, bikes, a car", hint: "Things you use. Their worth goes down a little each year, worked out from what you paid." },
  { group: "collection", title: "Collections", empty: "Lego, cards, sneakers…", hint: "Each piece keeps its own value. Tap a collection to see its pieces." },
]
export const groupInfo = (g: BelongingGroup) => GROUPS.find((x) => x.group === g)!

const COLLECTIBLE: BelongingIcon[] = ["lego", "cards", "sneakers", "figure", "boardGame", "coins"]
const EVERYDAY: BelongingIcon[] = ["phone", "laptop", "gadget", "camera", "bicycle", "motorbike", "car", "sport", "furniture", "appliance"]

/** Which card a belonging goes on. A piece goes with its collection. */
export function groupOf(b: Pick<Belonging, "icon" | "isCollection" | "parentId">): BelongingGroup {
  if (b.isCollection || b.parentId || COLLECTIBLE.includes(b.icon)) return "collection"
  return EVERYDAY.includes(b.icon) ? "everyday" : "lasting"
}

/** The things counted in a group (pieces, not the collection holding them). */
export const counted = (g: BelongingGroup, all: Belonging[]) => live(all).filter((b) => groupOf(b) === g)

/** What the group's page lists: collections themselves (with lone collectibles) for Collections. */
export const shown = (g: BelongingGroup, all: Belonging[]) =>
  all.filter((b) => groupOf(b) === g && (g !== "collection" || !b.parentId)).sort(listOrder)

/** "3 things", "1 collection". */
export const countText = (n: number, g: BelongingGroup) =>
  `${n} ${g === "collection" ? (n === 1 ? "collection" : "collections") : n === 1 ? "thing" : "things"}`

/* ── Starting a collection ────────────────────────────────── */

export const COLLECTION_KINDS: { title: string; hint: string; icon: BelongingIcon; brands: string[] }[] = [
  { title: "Building toys", hint: "Sets you build", icon: "lego", brands: ["Lego", "Bandai / Gundam", "Mega Bloks", "Keeppley"] },
  { title: "Cards", hint: "Trading and sports cards", icon: "cards", brands: ["Pokémon TCG", "One Piece Card Game", "Yu-Gi-Oh!", "Magic: The Gathering", "Panini"] },
  { title: "Board games", hint: "Boxes on the shelf", icon: "boardGame", brands: ["Catan", "Ma Sói", "Splendor", "Monopoly"] },
  { title: "Figures & art toys", hint: "Figures, blind boxes, models", icon: "figure", brands: ["Pop Mart / Labubu", "Funko Pop", "Bearbrick", "Hot Wheels", "Nendoroid"] },
  { title: "Sneakers", hint: "Pairs worth keeping", icon: "sneakers", brands: ["Nike / Jordan", "Adidas", "New Balance", "Converse"] },
  { title: "Bags & fashion", hint: "Pieces that keep a resale price", icon: "bag", brands: ["Louis Vuitton", "Chanel", "Gucci", "Coach", "Charles & Keith"] },
  { title: "Watches", hint: "One or many", icon: "watch", brands: ["Rolex", "Omega", "Seiko", "Casio / G-Shock", "Citizen"] },
  { title: "Coins & notes", hint: "Old money, commemorative coins", icon: "coins", brands: ["Tiền xu", "Tiền giấy cũ", "Xu kỷ niệm", "Xu vàng / bạc"] },
]

/* ── Lego sets ────────────────────────────────────────────── */

/** One Lego set from the list the app ships (Rebrickable's public set list). */
export type LegoSet = { id: string; name: string; year: number; theme: string; parts: number }

/** The number printed on the box: "21060" (the "-1" dropped; other versions kept). */
export const legoCode = (s: LegoSet) => (s.id.endsWith("-1") ? s.id.slice(0, -2) : s.id)

/** Only the set's picture comes from the internet (Rebrickable's image server). */
export const legoPicture = (s: LegoSet) => `https://cdn.rebrickable.com/media/sets/${s.id.toLowerCase()}.jpg`

let catalog: Promise<LegoSet[]> | null = null

/** About 20,000 sets, the same file the iPhone app bundles. Loaded the first time it's needed. */
export function loadLego(): Promise<LegoSet[]> {
  catalog ??= fetch("/lego-sets.tsv")
    .then((r) => (r.ok ? r.text() : ""))
    .then((text) =>
      text
        .split("\n")
        .map((l) => l.split("\t"))
        .filter((f) => f.length === 5)
        .map(([id, name, year, theme, parts]) => ({ id, name, year: Number(year) || 0, theme, parts: Number(parts) || 0 })),
    )
    .catch(() => {
      catalog = null
      return []
    })
  return catalog
}

const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")

/** Sets matching a code ("21060", "2106") or words of a name ("himeji", "red dragon"). Exact code first, then newer. */
export function searchLego(all: LegoSet[], query: string, limit = 8): LegoSet[] {
  const q = plain(query.trim())
  if (q.length < 2) return []
  const words = q.split(/\s+/)
  const isCode = /^[\d-]+$/.test(q)
  const hits = all.filter((s) => (isCode ? s.id.startsWith(q) : words.every((w) => plain(`${s.name} ${s.theme}`).includes(w))))
  return hits
    .sort((a, b) => {
      const ea = legoCode(a) === q
      const eb = legoCode(b) === q
      if (ea !== eb) return ea ? -1 : 1
      return b.year - a.year || a.name.localeCompare(b.name)
    })
    .slice(0, limit)
}

export const findLego = (all: LegoSet[], code: string) => all.find((s) => legoCode(s) === code.trim() || s.id === code.trim())
