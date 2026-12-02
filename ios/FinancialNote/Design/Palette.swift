import Foundation

/// The Financial Note palette (docs/palette): 14 families × 16 steps, the same values as the
/// web's `--color-<family>-<step>` in src/styles/tokens.css. Tokens pick from here; views use Tokens.
/// Values are hex for `Color(hex:)` / `Color(light:dark:)`.
nonisolated enum Palette {
    static let white: UInt32 = 0xFFFFFF
    static let black: UInt32 = 0x000000

    // Base · neutral
    static let neutral50: UInt32 = 0xF8FAFC
    static let neutral100: UInt32 = 0xEEF2F6
    static let neutral150: UInt32 = 0xE8EDF2
    static let neutral200: UInt32 = 0xE3E8EF
    static let neutral250: UInt32 = 0xD8DEE7
    static let neutral300: UInt32 = 0xCDD5DF
    static let neutral350: UInt32 = 0xB3BCC8
    static let neutral400: UInt32 = 0x9AA4B2
    static let neutral450: UInt32 = 0x818C9C
    static let neutral500: UInt32 = 0x697586
    static let neutral550: UInt32 = 0x5A6575
    static let neutral600: UInt32 = 0x4B5565
    static let neutral700: UInt32 = 0x364152
    static let neutral800: UInt32 = 0x202939
    static let neutral900: UInt32 = 0x121926
    static let neutral950: UInt32 = 0x0D121C

    // Brand · brand
    static let brand50: UInt32 = 0xF2FAEB
    static let brand100: UInt32 = 0xE2F4D3
    static let brand150: UInt32 = 0xD5EFC0
    static let brand200: UInt32 = 0xC8E9AD
    static let brand250: UInt32 = 0xB6E295
    static let brand300: UInt32 = 0xA4DA7C
    static let brand350: UInt32 = 0x94D168
    static let brand400: UInt32 = 0x83C853
    static let brand450: UInt32 = 0x71B842
    static let brand500: UInt32 = 0x5FA82F
    static let brand550: UInt32 = 0x55992B
    static let brand600: UInt32 = 0x4C8A26
    static let brand700: UInt32 = 0x3B6922
    static let brand800: UInt32 = 0x2C481F
    static let brand900: UInt32 = 0x14270C
    static let brand950: UInt32 = 0x061304

    // Brand · peach
    static let peach50: UInt32 = 0xFCF6F0
    static let peach100: UInt32 = 0xF8EADC
    static let peach150: UInt32 = 0xF3DECA
    static let peach200: UInt32 = 0xEFD1B8
    static let peach250: UInt32 = 0xEAC2A2
    static let peach300: UInt32 = 0xE5B28C
    static let peach350: UInt32 = 0xE59D74
    static let peach400: UInt32 = 0xE5875F
    static let peach450: UInt32 = 0xD77149
    static let peach500: UInt32 = 0xC85A34
    static let peach550: UInt32 = 0xBF5733
    static let peach600: UInt32 = 0xB75432
    static let peach700: UInt32 = 0x8A5636
    static let peach800: UInt32 = 0x5C3A24
    static let peach900: UInt32 = 0x3D2618
    static let peach950: UInt32 = 0x2A1B12

    // Feedback / status · success
    static let success50: UInt32 = 0xEEFCF4
    static let success100: UInt32 = 0xD4F8E2
    static let success150: UInt32 = 0xC1F4D6
    static let success200: UInt32 = 0xAEF0CA
    static let success250: UInt32 = 0x93EABB
    static let success300: UInt32 = 0x75E4AD
    static let success350: UInt32 = 0x5FD99B
    static let success400: UInt32 = 0x47CD89
    static let success450: UInt32 = 0x3CC17C
    static let success500: UInt32 = 0x31B670
    static let success550: UInt32 = 0x20A562
    static let success600: UInt32 = 0x079455
    static let success700: UInt32 = 0x017648
    static let success800: UInt32 = 0x005D3B
    static let success900: UInt32 = 0x004C33
    static let success950: UInt32 = 0x002A1D

    // Feedback / status · error
    static let error50: UInt32 = 0xFEF3F2
    static let error100: UInt32 = 0xFEE4E2
    static let error150: UInt32 = 0xFED8D5
    static let error200: UInt32 = 0xFDCCC9
    static let error250: UInt32 = 0xFCBAB5
    static let error300: UInt32 = 0xFBA8A1
    static let error350: UInt32 = 0xFB8D84
    static let error400: UInt32 = 0xF97066
    static let error450: UInt32 = 0xF55C50
    static let error500: UInt32 = 0xF04438
    static let error550: UInt32 = 0xE4392D
    static let error600: UInt32 = 0xD92D20
    static let error700: UInt32 = 0xB42318
    static let error800: UInt32 = 0x93231E
    static let error900: UInt32 = 0x772722
    static let error950: UInt32 = 0x3F1512

    // Feedback / status · warning
    static let warning50: UInt32 = 0xFFFAEB
    static let warning100: UInt32 = 0xFEF0C7
    static let warning150: UInt32 = 0xFEE8A9
    static let warning200: UInt32 = 0xFEDF89
    static let warning250: UInt32 = 0xFED569
    static let warning300: UInt32 = 0xFFCA40
    static let warning350: UInt32 = 0xFEBD31
    static let warning400: UInt32 = 0xFDB022
    static let warning450: UInt32 = 0xFBA012
    static let warning500: UInt32 = 0xF79009
    static let warning550: UInt32 = 0xE97C08
    static let warning600: UInt32 = 0xDA690C
    static let warning700: UInt32 = 0xB54708
    static let warning800: UInt32 = 0x7F4800
    static let warning900: UInt32 = 0x5C4210
    static let warning950: UInt32 = 0x2B2006

    // Feedback / status · info
    static let info50: UInt32 = 0xEFF8FF
    static let info100: UInt32 = 0xD1E9FF
    static let info150: UInt32 = 0xC4E3FF
    static let info200: UInt32 = 0xB7DDFF
    static let info250: UInt32 = 0xA1D5FF
    static let info300: UInt32 = 0x89CDFF
    static let info350: UInt32 = 0x6EBFFE
    static let info400: UInt32 = 0x53B1FD
    static let info450: UInt32 = 0x3FA1FC
    static let info500: UInt32 = 0x2E90FA
    static let info550: UInt32 = 0x2080F5
    static let info600: UInt32 = 0x1570EF
    static let info700: UInt32 = 0x005ED2
    static let info800: UInt32 = 0x004DA9
    static let info900: UInt32 = 0x134482
    static let info950: UInt32 = 0x0F2A4D

    // Data visualization · sky
    static let sky50: UInt32 = 0xF0F9FF
    static let sky100: UInt32 = 0xDFF2FF
    static let sky150: UInt32 = 0xCFECFD
    static let sky200: UInt32 = 0xBDE7FA
    static let sky250: UInt32 = 0xA1DDF8
    static let sky300: UInt32 = 0x84D3F6
    static let sky350: UInt32 = 0x6AC6F3
    static let sky400: UInt32 = 0x4FB8F0
    static let sky450: UInt32 = 0x36AFEE
    static let sky500: UInt32 = 0x0BA5EC
    static let sky550: UInt32 = 0x0595DB
    static let sky600: UInt32 = 0x0085CA
    static let sky700: UInt32 = 0x006AA2
    static let sky800: UInt32 = 0x015A85
    static let sky900: UInt32 = 0x044A6C
    static let sky950: UInt32 = 0x052F47

    // Data visualization · indigo
    static let indigo50: UInt32 = 0xEEF4FF
    static let indigo100: UInt32 = 0xE0EAFF
    static let indigo150: UInt32 = 0xD3E1FF
    static let indigo200: UInt32 = 0xC7D7FE
    static let indigo250: UInt32 = 0xB7C9FD
    static let indigo300: UInt32 = 0xA8BAFB
    static let indigo350: UInt32 = 0x98A6F9
    static let indigo400: UInt32 = 0x8B91F5
    static let indigo450: UInt32 = 0x7682F4
    static let indigo500: UInt32 = 0x6172F3
    static let indigo550: UInt32 = 0x5563ED
    static let indigo600: UInt32 = 0x4A54E7
    static let indigo700: UInt32 = 0x3F46C9
    static let indigo800: UInt32 = 0x343CA2
    static let indigo900: UInt32 = 0x31377F
    static let indigo950: UInt32 = 0x1E204A

    // Data visualization · violet
    static let violet50: UInt32 = 0xEFEAFD
    static let violet100: UInt32 = 0xE8DFFF
    static let violet150: UInt32 = 0xE0D5FF
    static let violet200: UInt32 = 0xD8CBFF
    static let violet250: UInt32 = 0xCBB9FF
    static let violet300: UInt32 = 0xBEA7FF
    static let violet350: UInt32 = 0xAC91F8
    static let violet400: UInt32 = 0x9B7BF0
    static let violet450: UInt32 = 0x8B6BF4
    static let violet500: UInt32 = 0x7A5AF8
    static let violet550: UInt32 = 0x764AF6
    static let violet600: UInt32 = 0x7237F3
    static let violet700: UInt32 = 0x6927DA
    static let violet800: UInt32 = 0x4A1FB8
    static let violet900: UInt32 = 0x402788
    static let violet950: UInt32 = 0x2A1F4D

    // Data visualization · pink
    static let pink50: UInt32 = 0xFDF2FA
    static let pink100: UInt32 = 0xFCE7F6
    static let pink150: UInt32 = 0xFCDBF3
    static let pink200: UInt32 = 0xFCCFEF
    static let pink250: UInt32 = 0xFCBCE8
    static let pink300: UInt32 = 0xFCA8E0
    static let pink350: UInt32 = 0xF98DD4
    static let pink400: UInt32 = 0xF670C7
    static let pink450: UInt32 = 0xF25CC1
    static let pink500: UInt32 = 0xEE46BC
    static let pink550: UInt32 = 0xE637A6
    static let pink600: UInt32 = 0xDD2590
    static let pink700: UInt32 = 0xC11574
    static let pink800: UInt32 = 0x9C1764
    static let pink900: UInt32 = 0x7F1D59
    static let pink950: UInt32 = 0x4A1036

    // Data visualization · orange
    static let orange50: UInt32 = 0xFFF4ED
    static let orange100: UInt32 = 0xFFE6D5
    static let orange150: UInt32 = 0xFFDBC5
    static let orange200: UInt32 = 0xFFD0B5
    static let orange250: UInt32 = 0xFFC2A0
    static let orange300: UInt32 = 0xFFB48B
    static let orange350: UInt32 = 0xFFA073
    static let orange400: UInt32 = 0xFF8A5C
    static let orange450: UInt32 = 0xFB7D53
    static let orange500: UInt32 = 0xF6704A
    static let orange550: UInt32 = 0xEE633B
    static let orange600: UInt32 = 0xE5562A
    static let orange700: UInt32 = 0xC4320A
    static let orange800: UInt32 = 0x9D3002
    static let orange900: UInt32 = 0x7E300E
    static let orange950: UInt32 = 0x4A1E0A

    // Data visualization · yellow
    static let yellow50: UInt32 = 0xFEF9E8
    static let yellow100: UInt32 = 0xFFF3C4
    static let yellow150: UInt32 = 0xFFEFAF
    static let yellow200: UInt32 = 0xFFEA98
    static let yellow250: UInt32 = 0xFFE273
    static let yellow300: UInt32 = 0xFFDA41
    static let yellow350: UInt32 = 0xFDD02F
    static let yellow400: UInt32 = 0xFAC515
    static let yellow450: UInt32 = 0xF2B70D
    static let yellow500: UInt32 = 0xEAAA08
    static let yellow550: UInt32 = 0xE5A504
    static let yellow600: UInt32 = 0xE0A100
    static let yellow700: UInt32 = 0xB37300
    static let yellow800: UInt32 = 0x945C00
    static let yellow900: UInt32 = 0x7E4C04
    static let yellow950: UInt32 = 0x4A2802

    // Data visualization · teal
    static let teal50: UInt32 = 0xF0FDF9
    static let teal100: UInt32 = 0xCCFBEF
    static let teal150: UInt32 = 0xB4F9E8
    static let teal200: UInt32 = 0x99F7E0
    static let teal250: UInt32 = 0x7AF1D7
    static let teal300: UInt32 = 0x52EBCF
    static let teal350: UInt32 = 0x41DFC3
    static let teal400: UInt32 = 0x2ED3B7
    static let teal450: UInt32 = 0x23C5AA
    static let teal500: UInt32 = 0x15B79E
    static let teal550: UInt32 = 0x10A591
    static let teal600: UInt32 = 0x0E9384
    static let teal700: UInt32 = 0x107569
    static let teal800: UInt32 = 0x0A5D55
    static let teal900: UInt32 = 0x104D46
    static let teal950: UInt32 = 0x042E2B
}
