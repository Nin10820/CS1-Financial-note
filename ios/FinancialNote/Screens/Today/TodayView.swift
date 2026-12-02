import SwiftData
import SwiftUI

/// Today — Figma Today section (1077:22045): "Today" and profile top right, the picked day
/// large, the week strip, then the greeting (empty day) or the dark green card with
/// Recent / File underneath.
struct TodayView: View {
    @Environment(AppState.self) private var app
    @Query(sort: \Entry.createdAt, order: .reverse) private var entries: [Entry]
    @Query private var profiles: [Profile]

    @State private var pane: Pane = .recent
    @State private var picking = false
    @State private var openEntry: Entry?
    @State private var summaryOpen = false
    /// View Analysis moved from its sheet onto this page (the tab bar stays).
    @State private var analysisPushed = false
    @State private var scrolled = false
    @State private var laterNotice: String?
    /// The card's All / out / in filter, applied to Recent.
    @State private var flowFilter: FlowFilter = .all
    @State private var deleting: Entry?
    /// The visible height, so a swipe works on the empty part of the page too.
    @State private var pageHeight: CGFloat = 0
    @Environment(\.modelContext) private var context

    enum Pane: String, CaseIterable { case recent = "Recent", file = "File" }

    var body: some View {
        @Bindable var app = app
        let (from, to) = app.range.bounds(for: app.day)
        let list = entries.filter { $0.date >= from && $0.date <= to }
            .sorted { $0.date == $1.date ? $0.createdAt > $1.createdAt : $0.date > $1.date }

        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Space.s16) {
                    header
                    switch app.range {
                    case .day:
                        WeekStrip(day: $app.day, today: app.today, marked: Set(entries.map(\.date)))
                    case .month:
                        // Edge to edge: the outer months run off the screen.
                        MonthStrip(day: $app.day, today: app.today, entries: entries, hidden: app.hidden)
                            .padding(.horizontal, -Space.s20)
                    case .year:
                        YearStrip(day: $app.day, today: app.today, entries: entries, hidden: app.hidden)
                            .padding(.horizontal, -Space.s20)
                    }
                    // An empty day greets you; an empty month or year still shows its card (0 đ).
                    if list.isEmpty && pane == .recent && app.range == .day {
                        EmptyDay(name: profiles.first?.name ?? "Nin", nothingNote: nothingNote) { idea in
                            switch idea {
                            case .write: app.openAssistant()
                            case .due: app.tab = .due
                            case .decisions:
                                laterNotice = "Talking decisions through comes later. For now I record what you spend and receive, and keep track of bills."
                            }
                        }
                        .padding(.top, Space.s32)
                    } else {
                        if !list.isEmpty || app.range != .day { card(list) }
                        listSection(list)
                    }
                }
                .padding(.horizontal, Space.s20)
                .frame(minHeight: pageHeight, alignment: .top)
                .pageSwipe(back: { step(-1) }, forward: { step(1) })
                .padding(.bottom, Space.s24)
            }
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { pageHeight = $0 }
            .modifier(MinimizesTabBar())
            .scrollBounceBehavior(.basedOnSize)
            .onScrollGeometryChange(for: Bool.self) { $0.contentOffset.y + $0.contentInsets.top > 110 } action: { _, now in
                scrolled = now
            }
            .background(alignment: .top) { glow }
            .background(Tokens.canvas)
            .toolbar { toolbar }
            .navigationTitle(scrolled ? scrolledTitle : "")
            .toolbarTitleDisplayMode(.inline)
            .sheet(isPresented: $picking) { DayPickerSheet(day: $app.day).sheetSurface() }
            .sheet(item: $openEntry) { EntrySheet(entry: $0).sheetSurface() }
            .sheet(isPresented: $summaryOpen) { Group {
                AnalyticsView(entries: entries, anchor: app.day, today: app.today, hidden: app.hidden) {
                    // Expand: close the sheet, then show the same view as a page here.
                    summaryOpen = false
                    Task { try? await Task.sleep(for: .milliseconds(350)); analysisPushed = true }
                }
            }.sheetSurface() }
            .navigationDestination(isPresented: $analysisPushed) {
                AnalyticsView(entries: entries, anchor: app.day, today: app.today, hidden: app.hidden,
                              pushed: true, onAdd: { app.actionsOpen = true })
            }
            .alert("Comes later", isPresented: Binding(get: { laterNotice != nil }, set: { if !$0 { laterNotice = nil } })) {
                Button("OK", role: .cancel) {}
            } message: {
                Text(laterNotice ?? "")
            }
        }
    }

    // MARK: - Parts

    @ToolbarContentBuilder
    private var toolbar: some ToolbarContent {
        ToolbarItem(placement: .topBarTrailing) {
            Button("Today") {
                app.day = app.today
            }
            .font(AppFont.main(14, .semibold))
            .foregroundStyle(Tokens.text900)
            .accessibilityLabel("Go to today")
        }
        ToolbarSpacer(.fixed, placement: .topBarTrailing)
        ToolbarItem(placement: .topBarTrailing) { ProfileButton() }
    }

    /// Left: "28• Oct 2026" (Daily, Weekly) or "2026•" (Monthly); the red dot marks now.
    /// Tap it to pick a day. Right: "Daily ⌃⌄" switches between Daily, Weekly and Monthly.
    private var header: some View {
        @Bindable var app = app
        let (y, m, d) = Day.parts(app.day)
        let isNow = switch app.range {
        case .day: app.day == app.today
        case .month: Month.of(app.day) == Month.of(app.today)
        case .year: app.day.prefix(4) == app.today.prefix(4)
        }
        // Built like Due's header (first-baseline row, at least 44 tall) so the big date sits at the
        // same height on both tabs and doesn't shift when you switch; "Daily" sits on the date's line.
        return HStack(alignment: .firstTextBaseline, spacing: Space.s8) {
            Button {
                picking = true
            } label: {
                HStack(alignment: .firstTextBaseline, spacing: Space.s6) {
                    HStack(alignment: .top, spacing: 2) {
                        Text(app.range == .day ? String(format: "%02d", d) : String(y))
                            .font(AppFont.heading(44, .medium, relativeTo: .largeTitle))
                            .foregroundStyle(Tokens.text900)
                            .monospacedDigit()
                        if isNow {
                            Circle().fill(Tokens.todayRed).frame(width: 8, height: 8).padding(.top, 8)
                        }
                    }
                    if app.range == .day {
                        Text("\(Day.monthsShort[m - 1]) \(String(y))")
                            .font(AppFont.heading(24, .medium, relativeTo: .title))
                            .foregroundStyle(Tokens.grey400)
                    }
                }
                .contentShape(.rect)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(headerLabel)
            .accessibilityHint("Picks a day.")

            Spacer(minLength: Space.s8)

            Menu {
                Picker("Show", selection: $app.range) {
                    ForEach(DayRange.allCases) { Text($0.label).tag($0) }
                }
            } label: {
                HStack(spacing: Space.s4) {
                    Text(app.range.label)
                    AppIcon(.caretUpDown, size: 14, relativeTo: .caption)
                }
                .font(AppFont.capture(.medium))
                .foregroundStyle(Tokens.text700)
                .frame(minWidth: 44)
                // A 44pt tap target without changing where the text sits on the line.
                .contentShape(.rect.inset(by: -12))
            }
            .accessibilityLabel("Show \(app.range.label)")
        }
        .frame(minHeight: 44)
    }

    private func card(_ list: [Entry]) -> some View {
        @Bindable var app = app
        let out = list.filter { $0.flow == .out }.reduce(0) { $0 + $1.amount }
        let incoming = list.filter { $0.flow == .in }.reduce(0) { $0 + $1.amount }
        let notes = Set(list.map(\.noteId)).count
        let updated = list.map(\.createdAt).max().map(Day.clock) ?? "—"
        return SpendCard(
            out: out,
            incoming: incoming,
            notes: notes,
            updated: updated,
            hidden: $app.hidden,
            filter: $flowFilter,
            onChart: { summaryOpen = true })
    }

    /// "Recent | File": the day's lines, or the notes written for it.
    private func listSection(_ list: [Entry]) -> some View {
        VStack(alignment: .leading, spacing: Space.s8) {
            HStack(spacing: Space.s16) {
                ForEach(Pane.allCases, id: \.self) { p in
                    Button { animate { pane = p } } label: {
                        Text(p.rawValue)
                            .font(AppFont.section)
                            .foregroundStyle(pane == p ? Tokens.text900 : Tokens.grey400)
                            .frame(minHeight: 44)
                            .contentShape(.rect)
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(pane == p ? [.isSelected, .isHeader] : .isHeader)
                }
            }
            switch pane {
            case .recent:
                recentRows(list.filter { e in
                    switch flowFilter {
                    case .all: true
                    case .out: e.flow == .out
                    case .in: e.flow == .in
                    }
                })
            case .file: FilePane(range: app.range, day: app.day, today: app.today)
            }
        }
    }

    /// Lines grouped by day, in the order they're shown.
    private static func byDay(_ shown: [Entry]) -> [(date: String, entries: [Entry])] {
        var out: [(date: String, entries: [Entry])] = []
        for e in shown {
            if out.last?.date == e.date { out[out.count - 1].entries.append(e) } else { out.append((e.date, [e])) }
        }
        return out
    }

    private func recentRows(_ shown: [Entry]) -> some View {
        LazyVStack(alignment: .leading, spacing: 0) {
            if shown.isEmpty {
                // Figma Monthly: a soft grey block where the lines would be.
                Text(nothingNote ?? "Nothing recorded yet.")
                    .font(AppFont.body())
                    .foregroundStyle(Tokens.grey400)
                    .multilineTextAlignment(.center)
                    .frame(maxWidth: .infinity, minHeight: 140)
                    .background(Tokens.bg4.opacity(0.6), in: .rect(cornerRadius: Corner.c20))
            }
            // One white card per day (the app's content card: solid white, radius 20).
            // Monthly and Yearly cover many days: each day's card gets a small heading above it.
            ForEach(Array(Self.byDay(shown).enumerated()), id: \.element.date) { g, day in
                if app.range != .day {
                    Text(Day.dayHeading(day.date, today: app.today))
                        .font(AppFont.main(12, .semibold, relativeTo: .caption))
                        .foregroundStyle(Tokens.grey400)
                        .padding(.top, g == 0 ? 0 : Space.s16)
                        .padding(.bottom, Space.s6)
                        .padding(.leading, Space.s4)
                        .accessibilityAddTraits(.isHeader)
                }
                VStack(spacing: 0) {
                    ForEach(Array(day.entries.enumerated()), id: \.element.id) { i, e in
                        if i > 0 { Divider().overlay(Tokens.bd0).padding(.leading, 60) }
                        SwipeRow(onTap: { openEntry = e }, onEdit: { openEntry = e }, onDelete: { deleting = e }) {
                            EntryRow(entry: e, hidden: app.hidden)
                        }
                        .padding(.vertical, Space.s2)
                    }
                }
                .padding(.horizontal, Space.s12)
                .padding(.vertical, Space.s6)
                .background(Tokens.bgWhite, in: .rect(cornerRadius: Corner.c20))
            }
        }
        .confirmationDialog("Delete “\(deleting?.title ?? "")”?",
                            isPresented: Binding(get: { deleting != nil }, set: { if !$0 { deleting = nil } }),
                            titleVisibility: .visible) {
            Button("Yes, delete", role: .destructive) {
                if let e = deleting {
                    context.delete(e)
                    try? context.save()
                }
                deleting = nil
            }
            Button("Keep it", role: .cancel) { deleting = nil }
        }
    }

    /// Soft green light at the top of the screen (page glow from tokens.css).
    private var glow: some View {
        LinearGradient(colors: [Tokens.brand100, Tokens.canvas], startPoint: .top, endPoint: .bottom)
            .frame(height: 320)
            .ignoresSafeArea()
            .accessibilityHidden(true)
    }

    /// Swipe: one day, month or year back or forward — never past today.
    private func step(_ n: Int) {
        let today = app.today
        let next: String
        switch app.range {
        case .day:
            next = Day.addDays(app.day, n)
        case .month:
            let m = Month.add(Month.of(app.day), n)
            next = m == Month.of(today) ? today : "\(m)-01"
        case .year:
            let y = (Int(app.day.prefix(4)) ?? 0) + n
            next = String(y) == String(today.prefix(4)) ? today : "\(y)-01-01"
        }
        guard next <= today else { return }
        animate { app.day = next }
    }

    // MARK: - Words

    private var headerLabel: String {
        let (y, m, _) = Day.parts(app.day)
        return switch app.range {
        case .day: "\(Day.spoken(app.day)), \(String(y))\(app.day == app.today ? ", today" : "")"
        case .month: "\(Day.monthsLong[m - 1]) \(String(y))"
        case .year: String(y)
        }
    }

    private var cardLabel: String {
        let (_, m, _) = Day.parts(app.day)
        switch app.range {
        case .year: return "Spent in \(app.day.prefix(4))"
        case .month: return "Spent in \(Day.monthsLong[m - 1])"
        case .day: return app.day == app.today ? "Spent today" : "Spent on \(Day.short(app.day))"
        }
    }

    /// "Nothing recorded on 07 Aug." under the greeting when it isn't today.
    private var nothingNote: String? {
        switch app.range {
        case .year: "Nothing recorded in \(app.day.prefix(4))."
        case .month: "Nothing recorded in \(Day.monthsLong[Day.parts(app.day).m - 1])."
        case .day: app.day == app.today ? nil : "Nothing recorded on \(Day.short(app.day))."
        }
    }

    private var scrolledTitle: String {
        switch app.range {
        case .day: app.day == app.today ? "Today" : "Today · \(Day.short(app.day))"
        case .year: "Today · \(app.day.prefix(4))"
        case .month: "Today · \(Day.monthsShort[Day.parts(app.day).m - 1])"
        }
    }
}

/// The empty day: logo, "Good Morning, Nin", three ideas (High Fi 2 › Today).
struct EmptyDay: View {
    enum Idea { case write, due, decisions }

    var name: String
    var nothingNote: String?
    var onIdea: (Idea) -> Void

    var body: some View {
        VStack(spacing: Space.s16) {
            LogoMark(size: 64)
            Text("\(Day.greeting()), \(name)")
                .font(AppFont.greeting)
                .foregroundStyle(Tokens.text900)
                .multilineTextAlignment(.center)
            VStack(spacing: 0) {
                idea("What can I help you think through today?", .write)
                idea("What's worth talking about today?", .due)
                idea("Any decisions on your mind today?", .decisions)
            }
            if let nothingNote {
                Text(nothingNote)
                    .font(AppFont.main(12, .regular, relativeTo: .caption))
                    .foregroundStyle(Tokens.grey400)
                    .padding(.top, Space.s8)
            }
        }
        .frame(maxWidth: .infinity)
    }

    private func idea(_ text: String, _ idea: Idea) -> some View {
        Button {
            onIdea(idea)
        } label: {
            HStack(spacing: Space.s8) {
                Image("LogoMark")
                    .renderingMode(.template)
                    .resizable()
                    .scaledToFit()
                    .frame(height: 16)
                    .foregroundStyle(Tokens.grey400)
                    .accessibilityHidden(true)
                Text(text)
                    .font(AppFont.main(14))
                    .foregroundStyle(Tokens.text700)
                    .multilineTextAlignment(.leading)
            }
            .frame(minHeight: 44)
            .contentShape(.rect)
        }
        .buttonStyle(.plain)
    }
}

/// "File": the notes written for the day (Notes of the day), as cards. Tap one to open it.
private struct FilePane: View {
    var range: DayRange
    var day: String
    var today: String
    @Environment(AppState.self) private var app
    @Query(sort: \DayNote.date, order: .reverse) private var notes: [DayNote]

    var body: some View {
        let (from, to) = range.bounds(for: day)
        let shown = notes.filter { $0.date >= from && $0.date <= to && !$0.lines.isEmpty }
        VStack(alignment: .leading, spacing: Space.s12) {
            if shown.isEmpty {
                Text("No note written \(range == .day ? (day == today ? "today" : "on \(Day.short(day))") : range == .month ? "this month" : "this year").")
                    .font(AppFont.main(14))
                    .foregroundStyle(Tokens.grey400)
            }
            ForEach(shown) { n in
                Button {
                    app.day = n.date
                    app.dayNoteOpen = true
                } label: {
                    NoteCard(title: "Note - \(Day.long(n.date))", lines: n.lines)
                }
                .buttonStyle(.plain)
            }
            Button {
                app.dayNoteOpen = true
            } label: {
                Label("Write a note for \(day == today ? "today" : Day.short(day))", systemImage: "square.and.pencil")
                    .font(AppFont.main(14, .semibold))
                    .foregroundStyle(Tokens.brand700)
                    .frame(minHeight: 44)
            }
            .buttonStyle(.plain)
        }
    }
}

/// A written note as a small card ("Note - August 07, 2026", the first lines, a "Note" tag).
struct NoteCard: View {
    var title: String
    var lines: [String]

    var body: some View {
        VStack(alignment: .leading, spacing: Space.s8) {
            Text(title).font(AppFont.main(14, .semibold)).foregroundStyle(Tokens.text900)
            ForEach(Array(lines.prefix(3).enumerated()), id: \.offset) { _, l in
                Text(l).font(AppFont.main(12)).foregroundStyle(Tokens.text700).lineLimit(1)
            }
            if lines.count > 3 {
                Text("+\(lines.count - 3) more").font(AppFont.main(12)).foregroundStyle(Tokens.grey400)
            }
            Text("Note")
                .font(AppFont.main(12, .medium))
                .foregroundStyle(Tokens.brand800)
                .padding(.horizontal, Space.s8)
                .padding(.vertical, 2)
                .background(Tokens.brand100, in: .rect(cornerRadius: Corner.c4))
        }
        .padding(Space.s16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Tokens.bgWhite, in: .rect(cornerRadius: Corner.c14))
        .overlay(RoundedRectangle(cornerRadius: Corner.c14).strokeBorder(Tokens.bd1))
        .accessibilityElement(children: .combine)
    }
}
