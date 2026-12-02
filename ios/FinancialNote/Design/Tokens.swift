import SwiftUI
import UIKit

// Two layers, as on the web (src/styles/tokens.css): Palette.swift holds the primitives
// (14 families × 16 steps, docs/palette) and each token here picks one step per mode. Greys and
// surfaces flip in dark mode; brand and category colours lift a step so they read on dark.
// Change a colour by picking another Palette step, the same in tokens.css.

// `nonisolated`: SwiftUI resolves colours on its render thread, not only on the main actor.
nonisolated extension Color {
    /// A colour that follows light / dark mode.
    init(light: UInt32, dark: UInt32) {
        self.init(uiColor: UIColor { @Sendable traits in
            UIColor(hex: traits.userInterfaceStyle == .dark ? dark : light)
        })
    }

    init(hex: UInt32) { self.init(uiColor: UIColor(hex: hex)) }
}

nonisolated extension UIColor {
    convenience init(hex: UInt32) {
        self.init(
            red: CGFloat((hex >> 16) & 0xFF) / 255,
            green: CGFloat((hex >> 8) & 0xFF) / 255,
            blue: CGFloat(hex & 0xFF) / 255,
            alpha: 1)
    }
}

/// Named design tokens. Use these instead of hex values in views.
enum Tokens {
    // Brand (green)
    static let brand25 = Color(light: Palette.brand50, dark: Palette.brand950)
    static let brand50 = Color(light: Palette.brand50, dark: Palette.brand900)
    static let brand100 = Color(light: Palette.brand100, dark: Palette.brand900)
    static let brand200 = Color(light: Palette.brand200, dark: Palette.brand800)
    static let brand300 = Color(light: Palette.brand300, dark: Palette.brand700)
    static let brand400 = Color(light: Palette.brand400, dark: Palette.brand600)
    static let brand500 = Color(light: Palette.brand500, dark: Palette.brand500)
    static let brand600 = Color(light: Palette.brand600, dark: Palette.brand400)
    static let brand700 = Color(light: Palette.brand700, dark: Palette.brand300)
    static let brand800 = Color(light: Palette.brand800, dark: Palette.brand200)
    static let brand900 = Color(light: Palette.brand900, dark: Palette.brand100)

    /// Fill for prominent buttons with white text: brand-700 in both modes, so the label
    /// keeps a 6.5:1 contrast (brand-500 with white text is only 2.9:1).
    static let action = Color(hex: Palette.brand700)
    /// The round write button: brand-600 in both modes, 4.2:1 against its white icon.
    static let writeButton = Color(hex: Palette.brand600)
    /// Today's weekday in the strip and the dot by the date (red, readable at small sizes).
    /// "Done" (Figma text-success #079455).
    static let success = Color(light: Palette.success600, dark: Palette.success400)
    static let todayRed = Color(light: Palette.error600, dark: Palette.error400)
    /// Info (blue): a neutral notice, e.g. "synced", "rates updated". Same as the web's --info.
    static let info = Color(light: Palette.info600, dark: Palette.info400)
    static let infoSoft = Color(light: Palette.info50, dark: Palette.info950)
    static let infoInk = Color(light: Palette.info800, dark: Palette.info300)

    /// Text on the dark green cards. Solid colours (not see-through white) so the contrast is
    /// the same however the card is drawn: about 9:1 and 6.8:1 on the card's green.
    static let onDark = Color(hex: Palette.brand50)
    static let onDarkMuted = Color(hex: Palette.neutral300)

    // Greys and text
    static let text900 = Color(light: Palette.neutral950, dark: Palette.neutral50)
    static let text700 = Color(light: Palette.neutral700, dark: Palette.neutral300)
    static let grey400 = Color(light: Palette.neutral500, dark: Palette.neutral400)
    static let grey300 = Color(light: Palette.neutral400, dark: Palette.neutral500)
    static let textDisabled = Color(light: Palette.neutral400, dark: Palette.neutral500)

    // Surfaces
    static let bg1 = Color(light: Palette.white, dark: Palette.neutral900) // sheets
    static let bg2 = Color(light: Palette.neutral50, dark: Palette.neutral950) // list sheet
    static let bg3 = Color(light: Palette.neutral50, dark: Palette.neutral950) // app canvas
    static let bg4 = Color(light: Palette.neutral100, dark: Palette.neutral800) // idle chips
    static let bgWhite = Color(light: Palette.white, dark: Palette.neutral900)
    /// The page under white cards (iOS grouped background): light grey, the app canvas in dark
    /// mode, so cards and the header above it always read as the raised layer.
    /// The picked segment on a grey track (D/W/M/Y, All/out/in): white, and lighter than the
    /// track in dark mode.
    static let segmentOn = Color(light: Palette.white, dark: Palette.neutral700)
    static let bgGrouped = Color(light: Palette.neutral100, dark: Palette.neutral950)
    /// Number pad tray tint: the system keyboard's grey (#DFE1E6), dark #2B2F37.
    static let keypadTray = Color(light: Palette.neutral200, dark: Palette.neutral800)
    /// Number pad keys, white like the system keyboard's.
    static let keypadKey = Color(light: Palette.white, dark: Palette.neutral700)
    /// The delete key: a quiet grey a step darker than the tray.
    static let keypadDelete = Color(light: Palette.neutral300, dark: Palette.neutral600)
    /// The ✓ / next key: the primary green.
    static let keypadConfirm = brand500
    static let onKeypadConfirm = Color.white

    // Borders
    static let bd0 = Color(light: Palette.neutral100, dark: Palette.neutral800) // row dividers
    static let bd1 = Color(light: Palette.neutral200, dark: Palette.neutral800)
    static let bd2 = Color(light: Palette.neutral300, dark: Palette.neutral700)

    // Category labels on entry rows
    static let categoryFood = Color(light: Palette.peach500, dark: Palette.peach400)
    static let categoryTransport = Color(light: Palette.info600, dark: Palette.info500)
    static let categoryReceived = Color(light: Palette.violet800, dark: Palette.violet400)

    // Secondary (peach)
    static let secondary25 = Color(light: Palette.peach50, dark: Palette.peach950)
    static let secondary100 = Color(light: Palette.peach100, dark: Palette.peach900) // outgoing icon tile
    static let secondary300 = Color(light: Palette.peach300, dark: Palette.peach700)
    static let secondary500 = Color(light: Palette.peach500, dark: Palette.peach400) // outgoing arrow

    // Accents used by Due
    static let blue100 = Color(light: Palette.sky100, dark: Palette.sky950)
    static let blue700 = Color(light: Palette.sky600, dark: Palette.sky400)
    static let teal200 = Color(light: Palette.teal100, dark: Palette.teal950)
    static let teal500 = Color(light: Palette.teal500, dark: Palette.teal400)
    static let lime500 = Color(light: Palette.brand500, dark: Palette.brand400)

    /// Dark green hero card (Spent today, Remaining, Taken care of): light from the top-left corner.
    /// Same in both modes — it is already dark.
    static let cardGradient = RadialGradient(
        colors: [Color(hex: 0x2C4D17), Color(hex: 0x142A0B), Color(hex: 0x0D1F07)],
        center: .topLeading, startRadius: 0, endRadius: 420)

    static func category(_ c: Category) -> Color {
        switch c {
        case .food: categoryFood
        case .transport: categoryTransport
        case .received: categoryReceived
        default: grey400
        }
    }

    /// Belongings (land, a car, a watch, Lego): one warm brown for the group.
    static let belonging = Color(light: Palette.yellow800, dark: Palette.yellow600)

    static func assetKind(_ k: AssetKind) -> Color {
        switch k {
        case .available: brand600
        case .growing: Color(light: Palette.yellow500, dark: Palette.yellow400)
        case .aside: Color(light: Palette.indigo500, dark: Palette.indigo400)
        case .owed: Color(light: Palette.orange600, dark: Palette.orange500)
        }
    }

    /// Solid bill tile colours from the Figma bill list.
    /// A bill's colour on Due: a bill (electricity, water…) keeps its icon's colour; every
    /// installment (a bank, a finance company) is the same purple; other payments are slate.
    static func billColor(_ bill: Bill) -> Color {
        switch bill.kind {
        case .recurring: billTile(bill.icon)
        case .installment: Color(hex: Palette.violet500)
        case .oneoff: Color(hex: Palette.neutral600)
        }
    }

    static func billTile(_ icon: BillIcon) -> Color {
        switch icon {
        // Pink, so purple stays for installments on Due.
        case .house: Color(hex: Palette.pink600)
        case .drop: Color(hex: Palette.sky500)
        case .gasPump: Color(hex: Palette.teal500)
        case .lightning: Color(hex: Palette.orange600)
        case .phone: Color(hex: Palette.brand500)
        case .student: Color(hex: Palette.info600)
        case .monitor: Color(hex: Palette.peach500)
        case .bell: Color(hex: Palette.neutral700)
        }
    }

    /// Soft tile (background, ink) from the Figma statement list.
    static func billTileSoft(_ icon: BillIcon) -> (bg: Color, ink: Color) {
        switch icon {
        case .house: (Color(light: Palette.pink100, dark: Palette.pink950), Color(light: Palette.pink700, dark: Palette.pink400))
        case .drop: (Color(light: Palette.sky100, dark: Palette.sky950), Color(light: Palette.sky600, dark: Palette.sky400))
        case .gasPump: (Color(light: Palette.teal100, dark: Palette.teal950), Color(light: Palette.teal700, dark: Palette.teal400))
        case .lightning: (Color(light: Palette.orange100, dark: Palette.orange950), Color(light: Palette.orange700, dark: Palette.orange400))
        case .phone: (Color(light: Palette.brand100, dark: Palette.brand900), Color(light: Palette.brand700, dark: Palette.brand300))
        case .student: (Color(light: Palette.info100, dark: Palette.info950), Color(light: Palette.info600, dark: Palette.info500))
        case .monitor: (Color(light: Palette.peach100, dark: Palette.peach900), Color(light: Palette.peach500, dark: Palette.peach400))
        case .bell: (Color(light: Palette.neutral100, dark: Palette.neutral800), Color(light: Palette.neutral700, dark: Palette.neutral300))
        }
    }

    static func assetTile(_ icon: AssetIcon) -> Color {
        switch icon {
        case .gold: Color(hex: Palette.yellow500)
        case .fund: Color(hex: Palette.info600)
        case .bank: Color(hex: Palette.violet700)
        case .cash: Color(hex: Palette.brand600)
        case .lent: Color(hex: Palette.orange600)
        case .usd: Color(hex: Palette.success700)
        case .stock: Color(hex: Palette.teal600)
        case .coin: Color(hex: Palette.warning500)
        case .piggy: Color(hex: Palette.pink600)
        }
    }
}

/// Spacing (sp-*) and corners (Corner-*) from tokens.css.
enum Space {
    static let s2: CGFloat = 2, s4: CGFloat = 4, s6: CGFloat = 6, s8: CGFloat = 8, s12: CGFloat = 12
    static let s16: CGFloat = 16, s20: CGFloat = 20, s24: CGFloat = 24, s32: CGFloat = 32
}

enum Corner {
    static let c4: CGFloat = 4, c6: CGFloat = 6, c8: CGFloat = 8, c12: CGFloat = 12, c14: CGFloat = 14
    static let c16: CGFloat = 16, c20: CGFloat = 20, c24: CGFloat = 24
}
