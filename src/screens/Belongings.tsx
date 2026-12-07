import { useEffect, useMemo, useState, type ReactNode } from "react"
import { Glyph, type GlyphName } from "../components/Glyph"
import { Icon } from "../components/Icon"
import { SectionTitle, Segmented, maskC } from "../components/kit"
import { Switch } from "../components/ui"
import { compact, money } from "../lib/format"
import { uid } from "../lib/store"
import {
  COLLECTION_KINDS,
  CONDITIONS,
  GROUPS,
  ICONS,
  MODES,
  conditionOf,
  countText,
  counted,
  findLego,
  groupInfo,
  groupOf,
  guessIcon,
  guessMode,
  isClothes,
  legoCode,
  legoPicture,
  line,
  loadLego,
  pct,
  pieces as piecesOf,
  quickSale,
  quickTotal,
  quickWorth,
  searchLego,
  shown as shownIn,
  topLevel,
  total,
  usualLoss,
  value,
  worth,
  type Belonging,
  type BelongingCondition,
  type BelongingGroup,
  type BelongingIcon,
  type BelongingValue,
  type LegoSet,
} from "../lib/belongings"
import ModalSheet, { ModalHeader } from "./ModalSheet"
import "./belongings.css"

/** What the pages need: the list, today, hidden amounts and the three changes. */
export type BelongingProps = {
  belongings: Belonging[]
  today: string
  hidden: boolean
  onAdd: (b: Belonging) => void
  onUpdate: (id: string, patch: Partial<Belonging>) => void
  onRemove: (id: string) => void
}

/** Which belonging sheet is open. */
export type BelongingSheetID =
  | { kind: "new" }
  /** "Something else…" on the new-collection picker. */
  | { kind: "new-collection" }
  | { kind: "piece"; parentId: string }
  | { kind: "edit"; id: string }

const GLYPH: Record<BelongingIcon, GlyphName> = {
  land: "MapTrifold",
  house: "House",
  car: "Car",
  motorbike: "Scooter",
  bicycle: "Bicycle",
  watch: "Watch",
  bag: "Handbag",
  lego: "PuzzlePiece",
  cards: "Cards",
  sneakers: "Sneaker",
  figure: "PersonSimple",
  boardGame: "DiceFive",
  coins: "Coins",
  camera: "Camera",
  laptop: "Laptop",
  phone: "DeviceMobile",
  gadget: "Keyboard",
  sport: "TennisBall",
  furniture: "Armchair",
  appliance: "WashingMachine",
  art: "Palette",
  other: "Package",
}

const tint = (g: BelongingGroup) => `var(--life-${g})`

/** A round tile with the belonging's symbol, in its group's colour. */
export function BelongingTile({ icon, size = 40, color }: { icon: BelongingIcon; size?: number; color: string }) {
  return (
    <span className="k-tile" style={{ width: size, height: size, background: color }} aria-hidden="true">
      <Glyph name={GLYPH[icon] ?? "Package"} size={Math.round(size * 0.46)} />
    </span>
  )
}

/** The picture when there is one (a Lego set's), the tile otherwise. A collection gets a small stack mark. */
function Thumb({ b }: { b: Belonging }) {
  const [broken, setBroken] = useState(false)
  return (
    <span className="bl-thumb">
      {b.image && !broken ? (
        <img className="bl-thumb__img" src={b.image} alt="" loading="lazy" onError={() => setBroken(true)} />
      ) : (
        <BelongingTile icon={b.icon} color={tint(groupOf(b))} />
      )}
      {b.isCollection && (
        <span className="bl-thumb__stack" aria-hidden="true">
          <Glyph name="Stack" size={10} />
        </span>
      )}
    </span>
  )
}

/** "Your value" on the left, "Quick sale" on the right. */
function Totals({ worth: w, quick, hidden, card }: { worth: number; quick: number; hidden: boolean; card?: boolean }) {
  return (
    <div className={card ? "bl-totals bl-totals--card" : "bl-totals"}>
      <span>
        <small>Your value</small>
        <b className="tnum">{hidden ? "•••" : `${money(w)}đ`}</b>
      </span>
      <span className="bl-totals__right">
        <small>Quick sale</small>
        <b className="tnum is-muted">{hidden ? "•••" : `${money(quick)}đ`}</b>
      </span>
    </div>
  )
}

/** One belonging in a list: tile, name over its value line, worth over the quick-sale number. */
function BelongingRow({ b, all, today, hidden, onClick }: { b: Belonging; all: Belonging[]; today: string; hidden: boolean; onClick: () => void }) {
  return (
    <div className={`k-row${b.soldOn ? " bl-sold" : ""}`}>
      <button type="button" className="k-row__main" onClick={onClick} aria-label={`${b.name}${b.isCollection ? ", opens its pieces" : ""}`}>
        <Thumb b={b} />
        <span className="k-row__text">
          <span className="k-row__title">{b.name}</span>
          <span className="k-row__sub">{line(b, all, today)}</span>
        </span>
        <span className="k-row__right tnum">
          {b.soldOn ? (
            <>
              <span className="k-row__amount is-done">{hidden ? "•••" : b.soldFor != null ? `${compact(b.soldFor)}đ` : "—"}</span>
              <span className="k-row__amount-sub">sold</span>
            </>
          ) : (
            <>
              <span className="k-row__amount">{maskC(hidden, worth(b, all, today))}đ</span>
              <span className="k-row__amount-sub">{b.keeps ? "keeping" : `quick ${maskC(hidden, quickWorth(b, all, today))}đ`}</span>
            </>
          )}
        </span>
        {b.isCollection && <Icon name="caret-right-sm" size={14} style={{ color: "var(--grey-300)" }} />}
      </button>
    </div>
  )
}

/* ── Overview: three cards ─────────────────────────────────── */

const GROUP_GLYPH: Record<BelongingGroup, GlyphName> = { lasting: "House", everyday: "DeviceMobile", collection: "Stack" }

/**
 * Overview › Things you own: what holds value, everyday things, collections, one wide card each.
 * Kept out of Total Asset unless counted in (Finance › •••).
 */
export function BelongingCards({ belongings, today, hidden, counted: isCounted, onOpen, onAdd }: { belongings: Belonging[]; today: string; hidden: boolean; counted: boolean; onOpen: (g: BelongingGroup) => void; onAdd: () => void }) {
  return (
    <div className="bl-cards">
      <SectionTitle title="Things you own">{belongings.length > 0 && <span className="bl-cards__sum tnum">≈ {maskC(hidden, total(belongings, today))}đ</span>}</SectionTitle>
      {GROUPS.map(({ group: g, title, empty }) => {
        const items = counted(g, belongings)
        const list = shownIn(g, belongings)
        return (
          <button key={g} type="button" className={`life-row life--${g}`} onClick={() => (belongings.length ? onOpen(g) : onAdd())}>
            <span className="life-row__icon" style={{ background: tint(g) }}>
              <Glyph name={GROUP_GLYPH[g]} size={18} />
            </span>
            <span className="life-row__text">
              <span className="life-row__title" style={{ color: tint(g) }}>
                {title}
              </span>
              <span className="life-row__sub">{list.length ? `${countText(list.length, g)} · ${list.slice(0, 2).map((b) => b.name).join(", ")}` : empty}</span>
            </span>
            {!list.length || !items.length ? (
              <span className="life-row__none">{list.length ? "Nothing inside yet" : "Nothing yet"}</span>
            ) : (
              <span className="life-row__amount tnum">
                {maskC(hidden, total(items, today))}
                <small>đ</small>
              </span>
            )}
            <Icon name="caret-right-sm" size={14} style={{ color: "var(--grey-400)" }} />
          </button>
        )
      })}
      <p className="k-note bl-foot">{isCounted ? "Counted in your Total Asset." : "Kept apart from your Total Asset."}</p>
    </div>
  )
}

/* ── Total Asset › Belongings ──────────────────────────────── */

export function BelongingsList({ belongings, today, hidden, counted: isCounted, onOpen }: { belongings: Belonging[]; today: string; hidden: boolean; counted: boolean; onOpen: (b: Belonging) => void }) {
  const list = topLevel(belongings)
  return (
    <div className="bl-cards">
      <SectionTitle title="Belongings" />
      <div className="k-list">
        {!belongings.length ? (
          <p className="k-note bl-empty">Land, a car, a watch, a bag, Lego: things with a price that's hard to pin down. Add one with + › Belonging.</p>
        ) : (
          <>
            <Totals worth={total(belongings, today)} quick={quickTotal(belongings, today)} hidden={hidden} />
            {list.map((b) => (
              <BelongingRow key={b.id} b={b} all={belongings} today={today} hidden={hidden} onClick={() => onOpen(b)} />
            ))}
          </>
        )}
      </div>
      <p className="k-note bl-foot">{isCounted ? "Counted in Total Asset. Change it in Finance › •••." : "Not counted in Total Asset: hard to sell fast, and owners tend to price high."}</p>
    </div>
  )
}

/* ── A group's page ────────────────────────────────────────── */

/** One card opened: the things in that group. A collection opens its pieces. */
export function BelongingGroupBody({ group, belongings, today, hidden, onSheet, onCollection, onStart }: Omit<BelongingProps, "onAdd" | "onUpdate" | "onRemove"> & { group: BelongingGroup; onSheet: (s: BelongingSheetID) => void; onCollection: (id: string) => void; onStart: () => void }) {
  const items = counted(group, belongings)
  const list = shownIn(group, belongings)
  const info = groupInfo(group)
  return (
    <>
      <Totals card worth={total(items, today)} quick={quickTotal(items, today)} hidden={hidden} />
      <div className="bl-cards">
        <SectionTitle title={group === "collection" ? "Your collections" : "Your things"}>
          <button type="button" className="bl-textbtn" onClick={() => (group === "collection" ? onStart() : onSheet({ kind: "new" }))} aria-label={group === "collection" ? "Start a collection" : "Add a thing"}>
            <Icon name="plus" size={16} />
            Add
          </button>
        </SectionTitle>
        <div className="k-list">
          {!list.length && <p className="k-note bl-empty">Nothing yet: {info.empty.toLowerCase()}.</p>}
          {list.map((b) => (
            <BelongingRow key={b.id} b={b} all={belongings} today={today} hidden={hidden} onClick={() => (b.isCollection ? onCollection(b.id) : onSheet({ kind: "edit", id: b.id }))} />
          ))}
        </div>
        <p className="k-note bl-foot">{info.hint}</p>
      </div>
    </>
  )
}

/* ── A collection's page ───────────────────────────────────── */

/** What it's worth together, then each piece as a card, two to a row. */
export function CollectionBody({ collection: c, belongings, today, hidden, onSheet, onUpdate }: Omit<BelongingProps, "onAdd" | "onRemove"> & { collection: Belonging; onSheet: (s: BelongingSheetID) => void }) {
  const pieces = piecesOf(c, belongings)
  const kept = pieces.filter((p) => !p.soldOn)
  const paidIn = kept.reduce((t, p) => t + p.paid, 0)
  const soldCount = pieces.length - kept.length
  const shapes = [
    ...CONDITIONS.map((k) => {
      const n = kept.filter((p) => p.condition === k.value).length
      return n ? `${n} ${k.short.toLowerCase()}` : null
    }).filter(Boolean),
    ...(soldCount ? [`${soldCount} sold`] : []),
  ]
  const summary = [paidIn > 0 ? `Paid ${hidden ? "•••" : `${compact(paidIn)}đ`}` : "", shapes.join(" · ")].filter(Boolean).join(" · ")
  // Lego pieces with a set code but no picture yet.
  const [sets, setSets] = useState<LegoSet[]>([])
  useEffect(() => {
    if (c.icon === "lego" && pieces.some((p) => !p.image && p.code)) void loadLego().then(setSets)
  }, [c.icon, pieces])
  const missing = c.icon === "lego" ? pieces.filter((p) => !p.image && p.code && findLego(sets, p.code)) : []
  return (
    <>
      <Totals card worth={worth(c, belongings, today)} quick={quickWorth(c, belongings, today)} hidden={hidden} />
      {pieces.length > 0 && summary && <p className="k-note bl-foot">{summary}</p>}
      <div className="bl-cards">
        <SectionTitle title={`${pieces.length} ${pieces.length === 1 ? "piece" : "pieces"}`}>
          <button type="button" className="bl-textbtn" onClick={() => onSheet({ kind: "edit", id: c.id })} aria-label="Edit the collection">
            Edit
          </button>
        </SectionTitle>
        {pieces.length > 0 && (
          <div className="bl-grid">
            {pieces.map((p) => (
              <PieceCard key={p.id} p={p} today={today} hidden={hidden} onClick={() => onSheet({ kind: "edit", id: p.id })} />
            ))}
          </div>
        )}
        <button type="button" className="bl-textbtn bl-textbtn--left" onClick={() => onSheet({ kind: "piece", parentId: c.id })}>
          <Icon name="plus" size={16} />
          Add a piece
        </button>
        {missing.length > 0 && (
          <button
            type="button"
            className="bl-textbtn bl-textbtn--left"
            onClick={() => {
              for (const p of missing) {
                const s = findLego(sets, p.code!)
                if (s) onUpdate(p.id, { image: legoPicture(s) })
              }
            }}
          >
            <Icon name="plus" size={16} />
            Get set pictures ({missing.length})
          </button>
        )}
        <p className="k-note bl-foot">Each piece keeps its own value, from what you paid and its condition. Update one when you see a real price.</p>
      </div>
    </>
  )
}

function PieceCard({ p, today, hidden, onClick }: { p: Belonging; today: string; hidden: boolean; onClick: () => void }) {
  const [broken, setBroken] = useState(false)
  return (
    <button type="button" className={`bl-piece${p.soldOn ? " bl-sold" : ""}`} onClick={onClick}>
      <span className="bl-piece__pic" aria-hidden="true">
        {p.image && !broken ? <img src={p.image} alt="" loading="lazy" onError={() => setBroken(true)} /> : <BelongingTile icon={p.icon} size={48} color={tint(groupOf(p))} />}
      </span>
      <span className="bl-piece__name">{p.name}</span>
      <span className="bl-piece__line">{line(p, [], today)}</span>
      <span className="bl-piece__nums tnum">
        {p.soldOn ? (
          <>
            <b className="is-muted">{hidden ? "•••" : p.soldFor != null ? `${compact(p.soldFor)}đ` : "—"}</b>
            <small>sold</small>
          </>
        ) : (
          <>
            <b>{maskC(hidden, value(p, today))}đ</b>
            <small>quick {maskC(hidden, quickSale(p, today))}đ</small>
          </>
        )}
      </span>
    </button>
  )
}

/* ── Start a collection ────────────────────────────────────── */

/** Pick what you collect — a kind, or a brand under it — and its page opens to add the pieces. */
export function CollectionStartSheet({ belongings, today, onAdd, onOpen, onCustom, onClose }: { belongings: Belonging[]; today: string; onAdd: (b: Belonging) => void; onOpen: (id: string) => void; onCustom: () => void; onClose: () => void }) {
  const pick = (name: string, icon: BelongingIcon) => {
    const key = name.trim().toLowerCase()
    const have = belongings.find((b) => b.isCollection && b.name.trim().toLowerCase() === key)
    if (have) return onOpen(have.id)
    const c = blankBelonging(name, icon, today)
    c.isCollection = true
    onAdd(c)
    onOpen(c.id)
  }
  return (
    <ModalSheet label="New collection" onClose={onClose} header={<ModalHeader title="New collection" left={<CloseBtn onClick={onClose} />} />}>
      <div className="bl-sheet">
        <p className="bl-hint">What do you collect? Tap a kind, or a name under it.</p>
        {COLLECTION_KINDS.map((k) => (
          <div key={k.title} className="bl-kind">
            <button type="button" className="bl-kind__head" onClick={() => pick(k.title, k.icon)}>
              <BelongingTile icon={k.icon} color={tint("collection")} />
              <span className="k-row__text">
                <span className="k-row__title">{k.title}</span>
                <span className="k-row__sub">{k.hint}</span>
              </span>
              <Icon name="caret-right-sm" size={14} style={{ color: "var(--grey-300)" }} />
            </button>
            <div className="bl-kind__brands">
              {k.brands.map((b) => (
                <button key={b} type="button" className="bl-chip" onClick={() => pick(b, k.icon)} aria-label={`Start a ${b} collection`}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button type="button" className="bl-textbtn bl-textbtn--left" onClick={onCustom}>
          <Icon name="plus" size={16} />
          Something else…
        </button>
      </div>
    </ModalSheet>
  )
}

/* ── Add or edit ───────────────────────────────────────────── */

function blankBelonging(name: string, icon: BelongingIcon, today: string): Belonging {
  return { id: uid(), name, icon, mode: "estimate", paid: 0, boughtOn: today, estimate: 0, estimatedOn: today, lossPerYear: 10, floorPct: 10, quickSalePct: 70, createdAt: Date.now() }
}

const CloseBtn = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="k-iconbtn" aria-label="Close" onClick={onClick}>
    <Icon name="close" size={18} />
  </button>
)

const readMoney = (s: string) => Number(s.replace(/\D/g, "")) || null

/** A money field with its đ: "1,350,000,000 đ". */
function MoneyInput({ value: v, onChange, placeholder = "Optional", label }: { value: number | null; onChange: (n: number | null) => void; placeholder?: string; label: string }) {
  return (
    <span className="bl-money">
      <input className="tnum" inputMode="numeric" aria-label={label} value={v ? money(v) : ""} placeholder={placeholder} onChange={(e) => onChange(readMoney(e.target.value))} />
      {v ? <small>đ</small> : null}
    </span>
  )
}

function Row({ title, children, sub }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="bl-row">
      <span className="bl-row__title">
        {title}
        {sub && <small>{sub}</small>}
      </span>
      {children}
    </div>
  )
}

function PercentSelect({ value: v, options, suffix = "", onChange, label }: { value: number; options: number[]; suffix?: string; onChange: (n: number) => void; label: string }) {
  const list = options.includes(v) ? options : [...options, v].sort((a, b) => a - b)
  return (
    <select className="bl-select" aria-label={label} value={v} onChange={(e) => onChange(Number(e.target.value))}>
      {list.map((o) => (
        <option key={o} value={o}>
          {pct(o) + suffix}
        </option>
      ))}
    </select>
  )
}

/**
 * Add or edit something you own (iPhone: BelongingSheet). How it's valued on top, the big amount,
 * then white cards of rows. Shows what it's worth now and what a quick sale would fetch.
 */
export function BelongingSheet({ which, belongings, today, onAdd, onUpdate, onRemove, onClose }: Omit<BelongingProps, "hidden"> & { which: BelongingSheetID; onClose: () => void }) {
  const editing = which.kind === "edit" ? belongings.find((b) => b.id === which.id) : undefined
  const parent = which.kind === "piece" ? belongings.find((b) => b.id === which.parentId) : editing?.parentId ? belongings.find((b) => b.id === editing.parentId) : undefined
  const isPiece = !!parent
  const e = editing

  const [name, setName] = useState(e?.name ?? "")
  const [icon, setIcon] = useState<BelongingIcon>(e?.icon ?? parent?.icon ?? "other")
  const [mode, setMode] = useState<BelongingValue>(e?.mode ?? "estimate")
  const [paid, setPaid] = useState<number | null>(e?.paid || null)
  const [bought, setBought] = useState(e?.boughtOn ?? today)
  const [estimate, setEstimate] = useState<number | null>(e?.estimate || null)
  const [lossPerYear, setLoss] = useState(e?.lossPerYear ?? 10)
  const [floorPct, setFloor] = useState(e?.floorPct ?? 10)
  const [quickSalePct, setQuickPct] = useState(e?.quickSalePct ?? 70)
  const [source, setSource] = useState(e?.source ?? "")
  const [note, setNote] = useState(e?.note ?? "")
  // The icon and mode follow the name until you pick one yourself (a piece starts with its collection's).
  const [pickedIcon, setPickedIcon] = useState(!!e || isPiece)
  const [pickedMode, setPickedMode] = useState(!!e || isPiece)
  const [isCollection, setIsCollection] = useState(e?.isCollection ?? which.kind === "new-collection")
  const [code, setCode] = useState(e?.code ?? "")
  const [year, setYear] = useState<number | undefined>(e?.year)
  const [condition, setCondition] = useState<BelongingCondition>(e?.condition ?? "sealed")
  // A piece's value follows what you paid and its condition, until you type your own.
  const [typedValue, setTypedValue] = useState(!!e)
  const [image, setImage] = useState(e?.image)
  const [keeps, setKeeps] = useState(e?.keeps ?? false)
  const [sold, setSold] = useState(!!e?.soldOn)
  const [soldFor, setSoldFor] = useState<number | null>(e?.soldFor ?? null)
  const [soldOn, setSoldOn] = useState(e?.soldOn ?? today)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const isLego = isPiece && (parent?.icon === "lego" || icon === "lego")
  const canBeCollection = !e && !isPiece
  const main = mode === "estimate" ? estimate : paid
  const setMain = (n: number | null) => {
    if (mode === "estimate") {
      setEstimate(n)
      if (isPiece) setTypedValue(true)
    } else setPaid(n)
  }
  const valid = name.trim().length > 0 && (isCollection || (main ?? 0) > 0)
  const draft: Belonging = { ...blankBelonging(name, icon, today), mode, paid: paid ?? 0, boughtOn: bought, estimate: estimate ?? 0, lossPerYear, floorPct, quickSalePct, keeps }
  const group = isCollection || isPiece ? "collection" : groupOf(draft)
  const title = isCollection ? (e ? "Collection" : "New collection") : isPiece ? (e ? "Piece" : "New piece") : e ? "Belonging" : "New belonging"

  const onName = (n: string) => {
    setName(n)
    const g = pickedIcon ? icon : guessIcon(n)
    if (!pickedIcon) setIcon(g)
    if (!pickedMode && !e) {
      setMode(guessMode(g))
      setLoss(usualLoss(g))
    }
  }
  /** What you paid × the condition's share, until you type a value of your own. */
  const suggest = (p: number | null, c: BelongingCondition) => {
    if (isPiece && !typedValue && p && p > 0) setEstimate(Math.round(p * conditionOf(c).share))
  }

  const save = () => {
    if (!valid) return
    const n = name.trim()
    const patch: Partial<Belonging> = {
      name: n,
      icon,
      mode,
      paid: paid ?? 0,
      boughtOn: bought,
      lossPerYear,
      floorPct,
      quickSalePct,
      source: source.trim() || undefined,
      note: note.trim() || undefined,
      keeps: keeps && !sold,
      soldOn: sold ? soldOn : undefined,
      soldFor: sold ? (soldFor ?? undefined) : undefined,
    }
    if (mode === "estimate") patch.estimate = estimate ?? 0
    // A new value (or a new way of valuing) counts as checked today.
    if (!e || e.estimate !== (estimate ?? 0) || e.mode !== mode) patch.estimatedOn = today
    if (isPiece) Object.assign(patch, { code: code.trim() || undefined, year, condition, image })
    if (e) onUpdate(e.id, patch)
    else onAdd({ ...blankBelonging(n, icon, today), ...patch, isCollection: isCollection || undefined, parentId: parent?.id })
    onClose()
  }

  const nameCard = (
    <div className="bl-card bl-name">
      <input value={name} onChange={(ev) => onName(ev.target.value)} placeholder={isCollection ? "Lego, watches, sneakers…" : isPiece ? "e.g. Millennium Falcon 75192" : "Land in Long An, Rolex, Lego…"} aria-label="Name" autoFocus={!e && !isLego} />
      <label className="bl-kindpick" title="Kind">
        <BelongingTile icon={icon} color={tint(group)} />
        <select
          aria-label={`Kind, ${ICONS.find((i) => i.icon === icon)?.label}`}
          value={icon}
          onChange={(ev) => {
            setIcon(ev.target.value as BelongingIcon)
            setPickedIcon(true)
          }}
        >
          {ICONS.map((i) => (
            <option key={i.icon} value={i.icon}>
              {i.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )

  const amountHeader = (
    <label className="bl-amount">
      <span>{mode === "estimate" ? "Your value" : "You paid"}</span>
      <span className="bl-amount__field">
        <input className="tnum" inputMode="numeric" value={main ? money(main) : ""} placeholder="0" style={{ width: `${Math.max(1, (main ? money(main) : "0").length)}ch` }} aria-label={mode === "estimate" ? "Your value in dong" : "What you paid in dong"} onChange={(ev) => setMain(readMoney(ev.target.value))} />
        <small>đ</small>
      </span>
    </label>
  )

  const boughtRow = (
    <Row title="Bought">
      <input type="date" className="bl-date" value={bought} max={today} onChange={(ev) => ev.target.value && setBought(ev.target.value)} />
    </Row>
  )

  const paidRow = (
    <Row title="You paid">
      <MoneyInput
        label="What you paid in dong"
        value={paid}
        onChange={(n) => {
          setPaid(n)
          suggest(n, condition)
        }}
      />
    </Row>
  )

  const sourceRow = (placeholder: string) => (
    <Row title="Price from">
      <input className="bl-text" value={source} placeholder={placeholder} onChange={(ev) => setSource(ev.target.value)} aria-label="Price from" />
    </Row>
  )

  const statusCard = (
    <div className="bl-card">
      {!sold && !isPiece && (
        <Row title="The family's" sub="Used at home, you wouldn't sell it">
          <Switch label="The family's" checked={keeps} onChange={setKeeps} />
        </Row>
      )}
      {e && (
        <>
          <Row title="Sold" sub={sold ? "Kept in the list, no longer counted" : "Mark it when it's gone"}>
            <Switch
              label="Sold"
              checked={sold}
              onChange={(on) => {
                setSold(on)
                if (on) {
                  setKeeps(false)
                  if (soldFor == null) setSoldFor(main)
                  setSoldOn(today)
                }
              }}
            />
          </Row>
          {sold && (
            <>
              <Row title="Sold for">
                <MoneyInput label="Sold for, in dong" value={soldFor} onChange={setSoldFor} placeholder="How much?" />
              </Row>
              <Row title="Sold on">
                <input type="date" className="bl-date" value={soldOn} max={today} onChange={(ev) => ev.target.value && setSoldOn(ev.target.value)} />
              </Row>
            </>
          )}
        </>
      )}
    </div>
  )

  const sellCard = (
    <div className="bl-card">
      {!keeps && (
        <Row title="Quick sale at">
          <PercentSelect label="Quick sale at" value={quickSalePct} options={[50, 60, 70, 75, 80, 85, 90, 100]} suffix=" of value" onChange={setQuickPct} />
        </Row>
      )}
      {valid && (
        <>
          <Row title="Worth now">
            <b className="bl-figure tnum">{money(value(draft, today))} đ</b>
          </Row>
          {!keeps && (
            <Row title="Quick sale">
              <b className="bl-figure bl-figure--muted tnum">{money(quickSale(draft, today))} đ</b>
            </Row>
          )}
        </>
      )}
    </div>
  )

  const noteCard = (
    <div className="bl-card">
      <textarea className="bl-note" rows={2} value={note} placeholder="Note: papers, condition, box…" aria-label="Note" onChange={(ev) => setNote(ev.target.value)} />
    </div>
  )

  const collectionCard = canBeCollection && (
    <div className="bl-card">
      <Row title="It's a collection" sub="Many pieces, each with its own value">
        <Switch label="It's a collection" checked={isCollection} onChange={setIsCollection} />
      </Row>
    </div>
  )

  const years = useMemo(() => {
    const now = Number(today.slice(0, 4))
    return Array.from({ length: now - 1979 }, (_, i) => now - i)
  }, [today])

  let body: ReactNode
  if (isCollection) {
    body = (
      <>
        {nameCard}
        {collectionCard}
        <p className="bl-hint">Save it, then add each piece inside (each Lego set, each watch). Its worth is what its pieces are worth together.</p>
        {noteCard}
      </>
    )
  } else if (isPiece) {
    body = (
      <>
        {image && (
          <div className="bl-card bl-pic">
            <img src={image} alt={`Picture of ${name}`} onError={() => setImage(undefined)} />
          </div>
        )}
        {isLego && !e && (
          <LegoSearch
            onPick={(s) => {
              setName(s.name)
              setCode(legoCode(s))
              setYear(s.year || undefined)
              if (!note) setNote(`${money(s.parts)} pieces · ${s.theme}`)
              setImage(legoPicture(s))
            }}
          />
        )}
        {amountHeader}
        {nameCard}
        <div className="bl-card">
          <Row title="Condition">
            <select
              className="bl-select"
              aria-label="Condition"
              value={condition}
              onChange={(ev) => {
                const c = ev.target.value as BelongingCondition
                setCondition(c)
                suggest(paid, c)
              }}
            >
              {CONDITIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label} · {pct(c.share * 100)}
                </option>
              ))}
            </select>
          </Row>
          <Row title="Code / model">
            <input className="bl-text" value={code} placeholder="21060, PSA 10…" aria-label="Code or model" onChange={(ev) => setCode(ev.target.value)} />
          </Row>
          <Row title="Year">
            <select className="bl-select" aria-label="Year" value={year ?? ""} onChange={(ev) => setYear(ev.target.value ? Number(ev.target.value) : undefined)}>
              <option value="">Not set</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </Row>
          {paidRow}
          {boughtRow}
          {sourceRow("A shop, a group, an app…")}
        </div>
        {!e && <p className="bl-hint">The value starts from what you paid and its condition: new keeps its price, used and damaged ones are worth less. Type your own when you see a real price.</p>}
        {e && statusCard}
        {!sold && sellCard}
        {noteCard}
      </>
    )
  } else {
    body = (
      <>
        <Segmented
          label="How to value it"
          value={mode}
          onChange={(m) => {
            setMode(m)
            setPickedMode(true)
          }}
          options={MODES.map((m) => ({ value: m.value, label: m.label }))}
        />
        {amountHeader}
        {nameCard}
        {isClothes(name) && <p className="bl-hint">Clothes are usually spending: they're in Today › Shopping. Keep them here only if they'd sell for real money.</p>}
        {collectionCard}
        <div className="bl-card">
          {mode === "estimate" && paidRow}
          {boughtRow}
          {mode === "estimate" && sourceRow("Chợ Tốt, a shop…")}
          {mode === "depreciate" && (
            <>
              <Row title="Down each year">
                <PercentSelect label="Down each year" value={lossPerYear} options={[5, 10, 15, 20, 25, 30, 40]} onChange={setLoss} />
              </Row>
              <Row title="Never below">
                <PercentSelect label="Never below" value={floorPct} options={[0, 10, 20, 30, 40, 50]} suffix=" of price" onChange={setFloor} />
              </Row>
            </>
          )}
        </div>
        <p className="bl-hint">{MODES.find((m) => m.value === mode)!.hint}</p>
        {statusCard}
        {!sold && sellCard}
        {!sold && !keeps && <p className="bl-hint">Buyers rarely pay what an owner thinks something is worth. Quick sale is the lower number to keep in mind.</p>}
        {noteCard}
      </>
    )
  }

  return (
    <ModalSheet
      label={title}
      onClose={onClose}
      header={
        <ModalHeader
          title={title}
          left={<CloseBtn onClick={onClose} />}
          right={
            <button type="button" className="tpl__save" aria-label="Save" disabled={!valid} onClick={save}>
              <Icon name="check" size={22} />
            </button>
          }
        />
      }
    >
      <div className="bl-sheet">
        {body}
        {e &&
          (confirmDelete ? (
            <div className="bl-card bl-confirm">
              <p>
                Delete {e.name}?{isCollection ? " Its pieces go too." : ""}
              </p>
              <div>
                <button type="button" className="k-btn k-btn--soft" onClick={() => setConfirmDelete(false)}>
                  Keep
                </button>
                <button
                  type="button"
                  className="k-btn bl-danger"
                  onClick={() => {
                    onRemove(e.id)
                    onClose()
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="bl-delete" onClick={() => setConfirmDelete(true)}>
              {isCollection ? "Delete this collection" : "Delete"}
            </button>
          ))}
      </div>
    </ModalSheet>
  )
}

/** Lego: type a code or a name, pick the set: name, code, year and its picture fill in. */
function LegoSearch({ onPick }: { onPick: (s: LegoSet) => void }) {
  const [query, setQuery] = useState("")
  const [sets, setSets] = useState<LegoSet[] | null>(null)
  useEffect(() => {
    void loadLego().then(setSets)
  }, [])
  const results = sets ? searchLego(sets, query) : []
  return (
    <div className="bl-card bl-search">
      <label className="bl-search__field">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input value={query} placeholder="Find the set: 21060 or Himeji" aria-label="Find the Lego set" autoFocus autoComplete="off" autoCorrect="off" spellCheck={false} onChange={(ev) => setQuery(ev.target.value)} />
        {query && (
          <button type="button" className="bl-search__clear" aria-label="Clear" onClick={() => setQuery("")}>
            <Icon name="close" size={14} />
          </button>
        )}
      </label>
      {results.map((s) => (
        <button
          key={s.id}
          type="button"
          className="bl-search__hit"
          onClick={() => {
            onPick(s)
            setQuery("")
          }}
        >
          <span className="k-row__text">
            <span className="k-row__title">{s.name}</span>
            <span className="k-row__sub">
              {legoCode(s)} · {s.year} · {s.theme} · {money(s.parts)} pcs
            </span>
          </span>
          <Icon name="plus-circle" size={20} style={{ color: "var(--brand-500)" }} />
        </button>
      ))}
      {query.trim().length >= 2 && sets && !results.length && <p className="k-note bl-search__none">No set found. Type the name yourself below.</p>}
      {query.trim().length >= 2 && !sets && <p className="k-note bl-search__none">Loading the set list…</p>}
    </div>
  )
}

