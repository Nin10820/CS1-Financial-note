# Session notes: iOS build of Financial Note (2026-10-28 → 2026-12-07)

These notes are written from this one session: Nin's messages plus what Claude did and reported. Quotes are Nin's own words, sometimes shortened. Anything marked **(unsure)** could not be confirmed from the conversation.

---

## 1. Corrections and repeated requests

### Setup and workflow
- **Repo not fetched.** "ủa m chưa lấy code hsr", then "m lên git lấy repo clone Nin10820/financial-note".
- **Running things unasked.** "nào t kêu m run test hay install thì mới lm nha". Nin later made one exception: "Simulator 18 Pro cái này thì auto chạy đi".
- **Research only, no run.** "…chưa cần run chỉ cần research kỹ nào t kêu run thì run".
- **Don't save screenshots.** "t ko cần lưu ảnh m cứ build đi r cái trên iphone của t t test r t báo m đc chưa".
- **Data lost on the 18 Pro Simulator** (raised twice):
  - "ê taị sao t updaet asset r màcũng trên cái simu 18pro lun nhưng data ko lưu";
  - "…data ở app IOS sau khi cập nhật xong thì có lưu ko thấy t update quài vẫn data cux".
  - The cause found: Claude relaunched the app in `-uiTesting` mode on the 18 Pro, which wiped Nin's work.
  - Live prices also overwrote typed gold/USD values. This was fixed with `followsPrice`.
- **Inconsistency list.** "ok những chỗ chưa đồng bộ đâu m list ra cho t… chứ m lại đưa cho t pảhi click vô từng cái á". Nin wanted one page to review and pick from, not items to open one by one.
- **Desktop request misread.**
  - Nin asked "web đâu", then "ý là t mún 1 bảng dashboard cho PJ này…".
  - Then Nin dropped it: "th ứn dựng này chỉ nên ở trên iphone… bỏ lun phần daskboard".
- **Signing.** "team pử đâu": the Team field in Xcode was None.

### Liquid Glass / visual effects (repeated many times)
- "r á mà sao mất effect hết r"
- "thấy trên này cũng v nè t kiểu như mất hết effect lun á"
- "sao cái này effect lại v update lại đinhư hình 2 mới đungs chứ"
- "sao cái effect của cái chat này vẫn sai v"
- "ủa effect glass của t đâu r"
- "m câpj sao cho consistence dềuf đi chứ… nhìn v nhứ 1 style khác lun á tự research xem"
- "hình như cái style vs effect đang ko đúng ko…"
- "ủa sao cái numpad ko có effect như này nếu phải code riêng thì nhớ dùng glass effect vs border-radius"

### The + button overlay (three times)
- "ê khi click vô nút plus t ko mún có 1 cái lớp j đen chạy lên"
- "t thấy vẫn còn gì đó chạy từ dưới lên khi click vô cái nút add mà"
- "ý t là cái effect bg opacity 4% á… t ko thíc effect đó kiểu nó hiện ra th"

### Fonts, contrast, spacing (recurring)
- "hình như chỗ này mlm ko đủ contrast như trên figma…"
- "m check kỹ giúp t font đi… kích thước font… ko có đc thống nhất"
- "hình như font size đang khác nhau… finance thì nhỏ quá còn bên Due vs today thì to quá m cho trung bình lại đi"
- "cái text này chỗ text nó chưa đủ contrast text quá to quas bự"
- "m coi lại cái form này đúng style design system chưa… font size thì tìm llum tab thì nằm cũng tùm lum" (Belonging form)
- "chỉnh cái font size này hơi tp"
- "ê text regular th ko cần medium"
- "sao chỗ này m lm ko giống v từ borderradius tới text size vs cái bg-của active…"
- "ê m coi nè sao trắng bốc thế"
- "cái 1 height to thế ko bằng cái 2"
- "padding quá nhìu"
- "spacing từ title tới list nhìu dữ v"
- "gap cao quá"
- "sao có gap giữa 2 cái này"

### Icons
- "ủa ko sài font phosphor hay huge icon hả…", then "Đổi theo Figma".
- "m có đang dùng icon của phosphor ko"
- "máy cái này dùng icon của của phosphor đi"

### UI that jumps (repeated)
- "m xem vụ khi click check á nó bị tuột xuống dưới… ko làm cho UI nó nhảy lung tung"
- "nó thục lên thục xuống kìa…"
- "cái chỗ này bị thụt lên thụt xuống á cho ko bị nữa…"
- "khi t vuốt nó hay bị thành click nhầm lm" (swipe registered as a tap)

### Bank transfer from a QR scan (asked over many messages)
- "…phải có thêm số tiền và đúng tài khoản cũng như ngân hàng"
- "…nó chưa tự vô chuyển tiền mục tiêu của t là app ngân hàng như kiểu là xác nhận chuyển khoảng th"
- "ủa sao chỗ scan QR code ko mở app hẵng lun mà qua chrome r mới mở app"
- "hiện tại là mở app chưa tự động paste vô á"
- "chứ tại sao zalo vs app nếp - sổ chi tiêu làm được"
- "t thấy vẫn ko đc"
- "thử hết đi h chạy đc cái đã r giảm bớt sau mục tiêu là giup cho user ko điền lại j hết"
- "t thấy là hiện tại là thêm 2 step… có cách nào bỏ bớt 1 step hong"
- **(unsure)** Nin approved one approach with "Làm như vậy". I can't confirm from this conversation which approach shipped.

### Due screen
- "mà hình bên Due m lm thiếú đko" / "chỗ due cũng có mấy bước lận mà"
- "sao m ko tự lm thêm mấy cái option cho t…"
- "ủa bàn phím, đâu sao chỉ chọn ko có bàn phím vs cả chỗ chọn date đâu"
- "ê ngày chưa có mở date picker á"
- "ý là due t vs m cần bàn lại cái nào gọi là due chứ lm hơi loạn á"
- "m xem bên due card card khác sao bên đây khác á lm lại đi"

### Analytics / charts
- "m thấy cái này nó bị kì ko chỗ bg headerr vs chart á"
- "…đừng để nó trống kiểu v" (the chart scale left empty space)
- "Day thấy để chart bar nó bị xàm á", then "bỏ lun cái này đi"
- "combine thành 1 chart đc hong… đừng nhảy ra thêm có thể tách bằng 1 line đứt khúc"
- "t ko cần i con chỉ cần 1 chấm tròn kế text title… tạj sao cái card thứ 3 ở chart lớn ko giống như mấy cái ở dưới"
- "thấy nhìu cái bị làm update lại toàn bộ đi chứ ko để content như v đc"
- "hiệu ứng mờ r hiện ra chứ sao lại là trượt lên làm nhẹ th" (tab transition: fade, not slide up)
- "m ghi lại cho tên chart cho dễ hiểu chứ"

### Dark mode and colours
- "e darkmode bị sai r á về color bg á sao nó qua tông đen xanh dương r"
- "…độ contrast lớp layer m sai r cái chart đầu nó đè lên gr chart dưới nhưng m lm như kiểu nó nằm dưới"
- "ê màu cũ của t đâu sao dùng đen th r"
- "hình như cái modal pop up chưa consistence… bg đang dùng khác nhau". This led to a written colour/element rule file (`ios/DESIGN.md`).

### Finance / assets / debt
- "chỗ total ko cần có giá trị th nhỉ vs m ko thấy lỗi à"
- "ai mướn chỉ cần card này th mà nhìn nó nổi quá"
- "card kia ko cần update lại chỉ cần thêm tí border radius" (Nin interrupted to say this)
- "thứ tự bị sai á…"
- "th undo đi" (after the Finance layout from "hình 2")
- "ủa cái j đây update lại"
- "đâuf tiên là total asset thì ko tính mấy cái nợ…"
- "ê total asset thì nó chỉ là asset… tại nhình v thnahf ra tài sản thấp ở overview ít hơn nữ"
- "ê bên debt sao m ko update j thế update hco t đi"
- "ủa cái này là gì", then "remove"

### Savings heatmap levels
- "ko phải ý t là chỉ cần 4 cấp ít đủ plan và nhìu hơn" (sent twice; the second time Nin added "và ko có j")
- "less , on vs more ko nhận ra contrasst"
- "plan theo năm á mỗi năm 1 khác chứ đâu phải fix đâu"

### Number pad
- "dư available kìa…"
- "ê chăc cho như kiểu button outline bth đừng như v ghê quá"
- "hình như mấy cái button vs cái modal này chưa đúng IOS đúng ko" / "tại 2 button màu xám chung vs button nhìn lại quá"
- "ok r á nhưng nhìn nó chìm quá."
- Nin changed the column count: first "chỉ 3 cột th", later "m bác cái này thành 4 cột lại đi".
- "ủa j v cái này nut check của t ở numpad dâu…"
- "ví dụ t mún sửa 118 thành 120 chăngr lẻ phải xoá hết ý là t mún chỏ và sửa đc á" (Nin wants to move the cursor and edit)
- "ê t mún cái này full hoặc ít nhất đè hết sao bị lồi chữ ở ưới numpad kìa"

### Sheets / modals
- "ủa sao tới 2 màn thế chỉ 1 màn th chứ…"
- "ê mỗi khi t c thì mở thêm 1 modal nhỏ th chứ chứ ko phai thành modal lớn"
- "ê từng cái là phải mở modal con lên chứ ví dụ Gold thì phải co list dropdown…"

### Global Sync button (asked four times)
- "t có mún cái nut sync tổng á chứ ko pảhi từng cái á"
- "r nút sync tổng đâu…"
- "t cần 1 nút sycn kiểu tẽxt xanh chưx nhỏ hơn cái asset chứ"
- "ủa sao cái ip 17 lại ko có sync ta"

### Units for holdings
- "ví dụ như usd vs gold đa số là ng ta nhập theo đơn vị phân hoặc usd…"
- "…cái gold thì t cần xem cái số lượng chỉ cũng nỏi bật… như tiền thì họ sẽ điền tiền mà họ nắm giữ…"
- "vàng thì có phân nữa mà"
- "ê t đang put in thì chỉ cần tiền vs gía trị như như nào th chứ ao còn now vs gain á"

### Belongings / collections
- "nút add chỉ là style text vs icon ko có border vs padding như button Sync"
- "text đọc nó hơi toxic xiu á vs kiểu cũng ko rõ nghĩa nữa…"
- "ê r nhìu khi họ lộn vs shoping thì sao ví dụ như quần áo á"
- "ủa này chỉ view và delete th chứ hoặc edit trạng thái vs cập nhật giá tiền bán hoặc đã bán á chứ ko nên nó có nút search ở đây"
- "cái chỗ này có nhìu món là của nhà nên gần như alf ko thể bán còn xe NVX t mua 62 năm 2022 đâu"

---

## 2. Decisions locked in

### Platform and process
- **iPhone only.** Native SwiftUI in `ios/`, iOS 26, Liquid Glass through system components. No third-party packages; SwiftData on the device. The desktop dashboard was dropped and may become a separate project.
- **Web app.** The web app in `src/` was the feature reference. Nin asked to "xoá hết data khi push code lên web": the web build should carry no personal data. **(unsure)** whether the web is still deployed or auto-deploys.
- **Simulators.**
  - Build, install and launch on the iPhone 18 Pro Simulator after each change. It holds Nin's data: no test taps and no `-uiTesting` there.
  - Test taps go on the iPhone 17 Simulator.
- **Real iPhone (13p_nin).** Install only when Nin asks.
- **Tests.** Run only when Nin asks.
- **Git.** Commit and push only when Nin says "push code" / "PUSH". The repo uses one branch for web, iOS and docs (merged into main).
- **Design.** Follow Figma and `ios/DESIGN.md`. Use Phosphor icons where it applies.
- **Network.** The only network calls allowed are FX (open.er-api.com), gold (gold-api.com), crypto (CoinGecko) and Lego pictures (cdn.rebrickable.com). Source names must stay visible on screen.

### Data
- **Three data sets:**
  - Nin's data (Nin's real input);
  - empty;
  - example data (filled out in full).
- **Nin's set is locked.** A fresh install shows no data. A "Data Nin" toggle needs a passcode/Face ID to open Nin's set.
- **Hiding amounts.** Double-tap the amount at the top of a page to hide numbers. The other hide options in Settings were removed.
- **Export.** JSON + CSV.

### Today / analytics
- No weekly view: month and year only, with the selected one centred.
- Future months/years are shown but disabled.
- Large numbers are shortened to K. Switch animations follow iOS.
- Swipe left/right moves between tabs on screens that have tabs.
- The day view has no vertical bar chart.
- Expense breakdown: must-have vs nice-to-have, then detail by category.
- Income uses a line chart.
- Tab change animation: fade in, not slide.
- Savings frequency is a dot/heatmap with 4 levels: none, less, on plan, more. The plan is set per year, not fixed.

### Due
- Bill types:
  - "Monthly" renamed to "Bill";
  - "Finance" renamed to "Other";
  - a "One-off" option added.
- Debts and split bill were removed. Nin: "t nghĩ ko cần debt đâu chỉ cần one off là ok". The code is kept in `git stash@{0}`.
- One year is shown with arrows; scroll to see older and newer years.
- Cards show one line and the amount, with no extra detail.
- A paid check must not make the layout jump. Done is a green check.

### Finance / assets
- **Totals.**
  - Total assets do not count debts.
  - Net worth = total − debt.
  - The overview table was removed. Asset and debt charts are on the overview, and history moved into the Total asset and Debt pages.
- **Family loans.** Mom and Grand count as debt at 6% a year.
- **Holdings in real units.**
  - Gold in chỉ/phân/lượng; USD and other currencies; BTC and other crypto.
  - Values are converted to VND only for display.
- **Sync.** One global Sync button: blue text, smaller than the section title. It is not per item. Prices also refresh on open when they are older than 3h.
- **Number pad.**
  - 4 columns. Continue/check takes two cells.
  - VND: the comma is disabled and there is a "000" key.
  - USD: a "00" key.
  - The rate is fetched, not typed, and shown with "~". Unit symbol only, no name.
  - Start with đồng, then a few popular units.
- **Adding an asset.** Step by step: pick the type (Gold opens a dropdown), then the amount (number pad), then the date (date picker), then a note.
- **Shortcuts.** Scan and upload are merged into one action next to Quick.
- **Invested in people.** Family in pink, personal (study, gym…) in blue.

### Things you own / collections
- **Labels.** Clear labels; things you own are kept apart from Shopping (clothes question).
- **Lego.**
  - A set list is bundled (Rebrickable, ~20k sets). Search by code or name works offline.
  - The picture downloads only when a set is added.
- **Collection pieces.** View, edit status and sold price, or delete. No search.
- **Flags.**
  - "The family's" (not for sale; quick-sale value 0).
  - "Sold" with sold-for and sold-on. Sold items sit last and are left out of totals.
- **Layout.** "Things you own" stays as stacked rows ("Keep rows"). Collection pieces show as 2-per-row cards.
- **Add-style buttons.** Plain text + icon in brand colour, no border or padding, like Sync.

---

## 3. "Don't do X" (said explicitly)
- Don't run tests or install on the real iPhone unless asked: "nào t kêu m run test hay install thì mới lm nha".
- Don't run while researching: "chưa cần run chỉ cần research kỹ nào t kêu run thì run".
- Don't save screenshots for Nin to look at; just build and let Nin test: "t ko cần lưu ảnh m cứ build đi…".
- No dark layer and no slide-up/4% background effect when tapping +.
- No weekly view.
- Don't leave empty space in a chart: "đừng để nó trống kiểu v".
- Don't pop out a second chart; combine them: "đừng nhảy ra thêm".
- No badge: "khỏi cần cái badge". No "i" icon; use a dot: "t ko cần i con".
- No "x1"; show just the total: "bỏ cái x1 j đi".
- Borders shouldn't stand out: "border kiểu IOS đừng nổi quá". Outline buttons shouldn't be harsh: "đừng như v ghê quá".
- No blue needed on the number pad buttons; grey is fine: "th dùng màu gray đc chắc ko cần xanh đâu".
- Don't let users type the exchange rate: "đừng cho user nhập".
- Regular text, not medium: "ê text regular th ko cần medium".
- No extra gap: "ko cần gap ngữa mâys cai này nha".
- Don't open a big modal for a small pick: "ko phai thành modal lớn".
- No per-item sync; one global button.
- No Debt feature; One-off is enough.
- No hide-amount settings; double-tap only.
- No search on the collection piece screen.
- No desktop dashboard in this project.
- Don't make UI jump on check or swipe.
- Don't show "now" and "gain" when putting money in; only the amount and value.

---

## 4. Unfinished / open

### Waiting on Nin
- **Family loans.** Delete the sample-origin family loans (Mom/Grand) and the 75 care gifts in the Nin set? Asked, not answered.
- **Missing Due details:**
  - HK7: due date of the last 2M;
  - HK8: amount per payment and how many are paid;
  - Redmi K90 and RM Turbo 4 Pro installments;
  - Gym 8.2026: status.
- **Lego data mismatches:**
  - Years differ from Rebrickable for Fountain Garden, T. rex and Messi/Ronaldo.
  - T. rex is marked sealed, but the note says "đang ráp".

### Not done or not checked
- **Real iPhone vs 18 Pro.** NVX (62M, date assumed 2022-01-01), the "Sold" marks and the "family's" marks (chair, dryer, mattress) were added only on the 18 Pro Simulator, not on the real iPhone.
- **Signing.** The iPhone signing profile expired 2026-12-02. The app on the iPhone needs re-signing (Xcode, Team PRKC496643) before it will open again.
- **Debts.** Debts and split bill sit in `git stash@{0}`. They were removed on purpose; kept only in case Nin wants them back.
- **Web.** The web app doesn't have Belongings/Lego. **(unsure)** whether the web is deployed or auto-deploys after the last push.
- **Backups (unsure).** Whether pictures are included in the JSON backup. A separate backup session worked on this (PR #1, now merged). I didn't check its result.
- **Last changes (unsure).** Whether the last grid/row/team changes are in a commit. On 12-07 `git status` was clean and in sync with origin, so they likely are, but I didn't check each file.

### Asked about; outcome not confirmed here (unsure)
- Sharing the app with others to try (TestFlight etc.).
- iOS widget.
- Apple on-device AI / scan input ("Yes, add it").
- Android: Android Studio and an emulator were installed. What was viewed or built for Android is not confirmed.
