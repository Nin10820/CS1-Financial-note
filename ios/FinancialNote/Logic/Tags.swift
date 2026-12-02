import Foundation

/// Tags from Figma High Fi 2 › Select tag (1052:6578). A line keeps its category (for colours and
/// the reader) and can carry any number of tags on top.
nonisolated enum Tags {
    struct Info: Sendable {
        var name: String
        var symbol: String
        /// Fill when picked (light / dark), and whether its text should be white.
        var fill: UInt32
        var fillDark: UInt32
        var whiteText: Bool
    }

    static let defaults: [Info] = [
        Info(name: "Food", symbol: "fork.knife", fill: Palette.peach100, fillDark: Palette.peach800, whiteText: false),
        Info(name: "Drinks", symbol: "cup.and.saucer.fill", fill: Palette.sky200, fillDark: Palette.sky900, whiteText: false),
        Info(name: "Public Transit", symbol: "bus.fill", fill: Palette.teal100, fillDark: Palette.teal950, whiteText: false),
        Info(name: "Health", symbol: "heart.fill", fill: Palette.pink700, fillDark: Palette.pink700, whiteText: true),
        Info(name: "Housing", symbol: "house.fill", fill: Palette.indigo100, fillDark: Palette.indigo950, whiteText: false),
        Info(name: "Education", symbol: "graduationcap.fill", fill: Palette.indigo200, fillDark: Palette.indigo900, whiteText: false),
        Info(name: "Snacks", symbol: "birthday.cake.fill", fill: Palette.error700, fillDark: Palette.error700, whiteText: true),
        Info(name: "Gas", symbol: "fuelpump.fill", fill: Palette.orange100, fillDark: Palette.orange950, whiteText: false),
        Info(name: "Shopping", symbol: "bag.fill", fill: Palette.pink100, fillDark: Palette.pink950, whiteText: false),
        Info(name: "Internet & Phone", symbol: "wifi", fill: Palette.brand100, fillDark: Palette.brand900, whiteText: false),
        Info(name: "Clothing", symbol: "tshirt.fill", fill: Palette.warning100, fillDark: Palette.warning900, whiteText: false),
        Info(name: "Medical", symbol: "cross.case.fill", fill: Palette.error100, fillDark: Palette.error950, whiteText: false),
    ]

    static func info(_ name: String) -> Info? { defaults.first { $0.name == name } }

    /// A sensible tag for a line, from its category and the words in its name.
    static func suggest(title: String, category: Category) -> String? {
        let t = title.lowercased(with: Locale(identifier: "vi"))
        func has(_ p: String) -> Bool { t.range(of: p, options: .regularExpression) != nil }
        switch category {
        case .food:
            if has(#"cà phê|ca phe|cafe|coffee|\bcf\b|trà|tra sua|milk tea|tea|bia|beer|nước|drink|juice|sinh tố"#) { return "Drinks" }
            if has(#"snack|bánh|banh|kẹo|chips|cake"#) { return "Snacks" }
            return "Food"
        case .transport:
            if has(#"bus|xe buýt|train|tàu|metro"#) { return "Public Transit" }
            if has(#"xăng|xang|petrol|gas"#) { return "Gas" }
            return nil
        case .shopping:
            if has(#"áo|quần|giày|dép|shirt|t-shirt|shoes|clothes|váy"#) { return "Clothing" }
            return "Shopping"
        case .bills:
            if has(#"internet|wifi|phone|điện thoại|sim|4g|mạng"#) { return "Internet & Phone" }
            if has(#"điện|nước|water|electric|rent|tiền nhà|nhà"#) { return "Housing" }
            if has(#"học|course|school|tuition"#) { return "Education" }
            return nil
        case .other:
            if has(#"thuốc|medicine|doctor|bác sĩ|hospital|bệnh viện|khám"#) { return "Medical" }
            if has(#"gym|haircut|cắt tóc|spa"#) { return "Health" }
            return nil
        case .received:
            return nil
        }
    }

    /// "Cash", "Transfer" or "Card" from how the note said it was paid ("· cash", "chuyển khoản"…).
    static func paidFrom(_ said: String?) -> String? {
        guard let s = said?.lowercased(with: Locale(identifier: "vi")) else { return nil }
        if s.contains("cash") || s.contains("tiền mặt") || s.contains("tien mat") { return "Cash" }
        if s.contains("transfer") || s.contains("chuyển khoản") || s.contains("chuyen khoan") || s == "ck" { return "Transfer" }
        if s.contains("card") || s.contains("thẻ") { return "Card" }
        return nil
    }
}
