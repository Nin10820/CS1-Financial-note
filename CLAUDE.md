# Financial Note: rules (iOS app in ios/FinancialNote, web in src/)

## Workflow
- If a requirement is ambiguous, ask Nin before assuming.
- Changing more than 3 files? Show the plan and wait for Nin's go-ahead.
- When done: 1 short list of files changed. No summary essays.
- Reply to Nin in Vietnamese, short and plain.

## Permissions (ask first)
- Commit and push only when Nin says "push code" / "pushcode" / "PUSH"; end commits with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Ask Nin before anything needing the Apple ID, signing team PRKC496643, App Store Connect or money.
- Install on Nin's iPhone (13p_nin, 00008110-0008695422A2401E) only when Nin says "Cài lên iPhone".
- Update `src/` only when Nin says "Push web" or names the web.
- Run `git pull` on `ios-app` when Nin says "lấy code về", and check the build.

## Build & verify
- After each iOS change, build, install and launch on the 18 Pro Simulator (8F2AE679-A029-4F7B-AA4E-DE92EA406BF7).
- Never run `-uiTesting` or test taps on the 18 Pro; back up its store before installing; tap-test on the iPhone 17 (240F98ED-A5D8-4E0F-AB47-0148347975A3).
- Run the test suite (`ios/FinancialNoteTests`) only when Nin asks.
- Match Figma file Vip7fMipsI26amegfFRktQ (radius, text size, gradients, effects) before saying a screen is done.

## Design tokens
- Use only `Space.s2…s32` (iOS) and `var(--sp-2…32)` (web) for spacing; never use 3, 5, 7, 9, 10 or 12.5.
- Use `AppFont.capture()`, `body()`, `bodyLarge()`, `h6()` instead of `AppFont.main(12/14/16/18)`; no `.font(.system(size:))`.
- Default text to regular weight (`var(--weight-r)`); use medium only where Figma shows it.
- Give every colour a light and a dark value via `Color(light:dark:)`; the dark canvas is `Palette.neutral950`, not navy.
- Read `Palette.*` only inside `Design/Tokens.swift`; views and `Logic/` use `Tokens.*`.
- Use `Tokens.card` for cards and `Tokens.canvas` for pages; not `bgWhite`, `bg3` or `bgGrouped`.
- Use `Corner.cN` and `var(--corner-N)` for radius; pills use `Capsule()` / `var(--rounded)`.
- Write web CSS as BEM with `.is-on` for selected; no raw `rgb()`/hex outside `src/styles/tokens.css`.
- Keep contrast per `ios/DESIGN.md` §3; borders `Tokens.bd1`, never louder.
- Use Phosphor icons through `AppIcon` / `enum Icon` (`Components/AppIcon.swift`) for new icons, not `Image(systemName:)`.

## Architecture
- Write SwiftData through `Model/LocalStore.swift`; save with `try? context.save()`.
- Read settings with `@AppStorage`, not `UserDefaults.standard`; declare each key (`"savingGoal"`, `"appearance"`) once.
- Put shared web components in `src/components/`, not `src/screens/` (`ModalSheet`, `NumberSheet`, `DayPicker`).
- Add no Swift packages or npm dependencies beyond `package.json`'s 4; keep data in SwiftData on the device.
- Allow network calls only to open.er-api.com, gold-api.com, CoinGecko and cdn.rebrickable.com.

## Product rules
- Store holdings in their own unit (chỉ/phân/lượng, USD, BTC); convert to VND only for display.
- Leave debt out of total assets; net worth = total − debt.
- Give the savings heatmap in `Screens/Finance/DepositDots.swift` 4 levels (none, less, on plan, more) and a plan per year.
- Build no desktop or dashboard features; the product is iPhone-only (`ios/`).
- Never show red alarms for overdue bills or red for losses; use `Tokens.grey400`.
- Use Liquid Glass (`.glassEffect`, system sheets, tab bar) on every floating surface, the number pad included.
- Follow `ios/DESIGN.md` on every screen; Due, Today and Finance cards share one style.
- Never let a layout jump on check, swipe or tab change; change tabs with a fade, not a slide.
- Keep one Sync button on Finance (`Screens/Finance/FinanceView.swift`), blue text, smaller than the section title; none per asset.
- Make the QR transfer in `Logic/VietQR.swift` + `Logic/BankApps.swift` carry amount, account and bank; never make the user retype.
- Keep `Components/AmountPad.swift` at 4 columns: VND gets "000" with "," disabled, USD gets "00", confirm spans 2 cells; fetch the FX rate and show it with "~", never typed.
- Open no dim layer or slide-up when the + button in `App/RootView.swift` is tapped.
- Open a small sheet (`.presentationDetents`) for one pick; one sheet that grows, never 2 screens.
- Show the keyboard and a date picker on every amount or date field (`Screens/Due/AddBillSheet.swift`, `AddAssetSheet.swift`).
