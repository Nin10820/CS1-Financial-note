# Repeated prompts, corrections and constraints

## Source
- **Folder:** `~/.claude/projects/-Users-kanna-Developer-CS1-Financial-note/`. It holds two transcripts:
  - `8e04118e-….jsonl` (915 MB): the main session.
  - `2f4a5806-….jsonl` (758 MB): a session forked from the main one. It shares history up to the fork and continues 2026-11-26 → 12-02 (portfolio, web, design-system colours).
  - Both were read; messages that appear in both were counted once, by message id.
- **How:** a streaming Python script (`json.loads` per line). It kept only `type: user`, `role: user` entries with typed text.
- **Excluded:**
  - tool results;
  - task notifications;
  - skill text;
  - image-only messages;
  - interrupt markers;
  - usage-limit notices;
  - `!` terminal commands;
  - the subagent transcripts (those prompts were written by Claude, not Nin).
- **Result:** 441 messages typed by Nin, 2026-10-28 → 2026-12-07.
- **Caveat:** short messages like "Cài lên iPhone", "Try again" and "Pushcode" may be presses of a suggested-reply button rather than typing. The transcript records both the same way.
- **Counts:** grouping is by topic, so one message can count in two groups. Times are UTC, `MM-DD HH:MM`. Quotes are cut with "…" when long.

---

## 1. Instructions repeated 2+ times (by count)

| # | Instruction | Count | Examples |
|---|---|---|---|
| 1 | **Install on the real iPhone** | 24 | "Cài lên iPhone" ×14; "cài lên iphone đi" ×2; "m cài lên cho t đi"; "Xong, cài lại đi"; "m cài lên iphone t trc đi"; "Yes, install it"; "PUSH và cài lên ip"; "Push + cài iPhone"; "…sửa xong tự cài trên iphone t lun"; "Cài lên iPhone để m thử cách 8 và 9…" |
| 2 | **Push / commit code** | 19 | "Push lên GitHub"; "Commit và push"; "pushcode" ×4 (any case); "push code"; "push code lên đi"; "push code đi"; "PUSH và cài lên ip"; "Push + cài iPhone"; "m push code lên chưa"; "m push code lên hết chưa"; "Push web"; "push code lên r update code bên web lun"; "m đợi 5 p lấy code về sau và sau đó push lên lại đi"; "…bên kia push xong r r đẩy lên lại" |
| 3 | **Spacing / gap / padding / height fixes** | 14 | "card này add padding…"; "giảm cái height của tab lại"; "cho spacing nó giãn 1 tí xiu cỡ 2-4px"; "m cập nhật spacing chỗ table lại đi"; "ko cần gap ngữa mâys cai này"; "m cho spacing nhìu hơn…"; "giảm gap giữ chart vs history lại còn cỡ 8px…"; "spacing từ title tới list nhìu dữ v"; "gap cao quá"; "sao có gap giữa 2 cái này"; "cái 1 height to thế ko bằng cái 2"; "padding quá nhìu"; "cho nó padding vs mấy cái chấm xa hơn 2px"; "nút add… ko có border vs padding như button Sync" |
| 4 | **Font size / weight** | 13 | "m check kỹ giúp t font đi… ko có đc thống nhất"; "…ko giống v từ borderradius tới text size…"; "cho text medium hoặc semi"; "font size chô tb giảm 1px"; "cho text medium r trắng hơn"; "font size đang khác nhau… finance thì nhỏ quá… Due vs today thì to quá"; "text quá to quas bự"; "…thành upercase và fontsize giảm"; "text regular th ko cần medium"; "giảm mày text lại"; "chỉnh cái font size này hơi tp"; "font size thì tìm llum tab thì nằm cũng tùm lum"; "m nhìn text nó đang bị khác nhau ko update lại đi" |
| 5 | **QR scan → bank app should open with amount/account filled in** | 12 | "…phải có thêm số tiền và đúng tài khoản cũng như ngân hàng"; "…nó chưa tự vô chuyển tiền…"; "hiện tại là mở app chưa tự động paste vô á"; "có app nếp… tự mở app tự điền lun á"; "chứ tại sao zalo vs app nếp - sổ chi tiêu làm được"; "…Nếp lm đc có nghĩ sex có 1 cách đúng ko"; "t thấy vẫn ko đc"; "thử hết đi…"; "…m tự research thêm tất cả các cách đi"; "…có cách nào bỏ bớt 1 step hong" |
| 6 | **Install / run on the 18 Pro Simulator** | 9 | "Cài lên 18 Pro" ×8; "Simulator 18 Pro cái này thì auto chạy đi" |
| 7 | **Contrast too weak or too strong** | 9 | "…ko đủ contrast như trên figma…"; "độ contrast lớp layer m sai r…"; "nhìn nó nổi quá chắc remove bg lại"; "border kiểu IOS đừng nổi quá"; "cho nó lợt hơn"; "text nó chưa đủ contrast…"; "sao trắng bốc thế"; "nhìn nó chìm quá"; "…contrast như v á" |
| 8 | **Liquid Glass effect missing / wrong** | 8 | "r á mà sao mất effect hết r"; "…mất hết effect lun á"; "sao cái này effect lại v update lại…"; "sao cái effect của cái chat này vẫn sai v"; "ủa sao cái numpad ko có effect như này… nhớ dùng glass effect"; "hình như cái style vs effect đang ko đúng"; "ủa effect glass của t đâu r"; "m câpj sao cho consistence dềuf đi chứ…" |
| 9 | **Make screens consistent with each other** | 8 | "m câpj sao cho consistence dềuf đi chứ…"; "…cập nhật cái Due lại cho giốn vs today… consistence style"; "màn finance hiện nó ko có consistence á"; "font size đang khác nhau…"; "hình như cái modal pop up chưa consistence… tự đặt ra 1 rule file markdown"; "m xem bên due card card khác sao bên đây khác á lm lại đi"; "những chỗ chưa đồng bộ đâu m list ra cho t…"; "m nhìn text nó đang bị khác nhau" |
| 10 | **Number pad layout changes** | 11 | "dư available kìa… thêm dấu phẩy và currency và nút next"; "dùng outline primary và button xoá số màu xám"; "cho như kiểu button outline bth đừng như v ghê quá"; "th dùng màu gray… dấu check thành 2 ô"; "mấy cái button vs cái modal này chưa đúng IOS"; "sửa lại nha chỉ 3 cột th…"; "nhìn nó chìm quá"; "m bác cái này thành 4 cột lại đi…"; "…cào data lấy currence hiện tại đi chứ đừng cho user nhập…"; "ủa j v cái này nut check của t ở numpad dâu…"; "t mún chỏ và sửa đc á" |
| 11 | **Also update / deploy the web app** | 7 | "push code lên r update code bên web lun"; "Push web"; "…xoá hết data khi push code lên web"; "web đâu"; "ủa bản web có bữa h mà"; "ủa bản web chưa update code mới hả update đi"; "push lên r cập nhật lun cái web" |
| 12 | **"Try again"** (retry after a cut-off or usage limit) | 7 | "Try again" ×7 |
| 13 | **UI jumps up and down** | 6 | "khi click check á nó bị tuột xuống dưới… ko làm cho UI nó nhảy lung tung"; "nó thục lên thục xuống kìa"; "cái chỗ này bị thụt lên thụt xuống á"; "…chỗ today ngày khi mở qua due nó thụt lên thụt xuống á"; "khi t vuốt nó hay bị thành click nhầm lm"; "…đừng nhảy ra thêm" |
| 14 | **App won't open on the iPhone (11-09)** | 6 | "ê app hết chạy đc trên Iphone t r"; "t thấy có j đâu"; "ủa nó đang bị j t có thấy chạy đc j đâu"; "Trống trơn"; "đâu m check lại cho t đi"; "Vẫn không mở" |
| 15 | **Pull / fetch the code** | 5 | "ủa m chưa lấy code hsr"; "m lên git lấy repo clone…"; "m đợi 5 p lấy code về…"; "lấy code về thử xem có bị lỗi j ko"; "m lấy code về đi" |
| 16 | **Dark/light mode colours and switch** | 5 | "darkmode bị sai r… qua tông đen xanh dương r"; "ê màu cũ của t đâu sao dùng đen th r"; "thêm cho switch dark vs light nữa"; "cho chỉnh nhanh dark vs light vs auto chứ"; "đâu hiện dropdown á" |
| 17 | **One global Sync button** | 4 | "t có mún cái nut sync tổng á chứ ko pảhi từng cái á"; "r nút sync tổng đâu…"; "t cần 1 nút sycn kiểu tẽxt xanh chưx nhỏ hơn cái asset chứ"; "ủa sao cái ip 17 lại ko có sync ta" |
| 18 | **Use Phosphor icons** | 4 | "ủa ko sài font phosphor hay huge icon hả…"; "…chart icon lấy từ phosphor…"; "m có đang dùng icon của phosphor ko"; "máy cái này dùng icon của của phosphor đi" |
| 19 | **Modal / sheet size** | 4 | "ê từng cái là phải mở modal con lên chứ…"; "ủa sao tới 2 màn thế chỉ 1 màn th chứ…"; "…mở thêm 1 modal nhỏ th chứ chứ ko phai thành modal lớn"; "ê t mún cái này full hoặc ít nhất đè hết…" |
| 20 | **No dark layer / slide-up when tapping +** | 3 | "…t ko mún có 1 cái lớp j đen chạy lên"; "t thấy vẫn còn gì đó chạy từ dưới lên…"; "ý t là cái effect bg opacity 4% á… t ko thíc effect đó" |
| 21 | **Holdings entered in their own unit (chỉ/phân, USD), shown in VND** | 3 | "…ng ta nhập theo đơn vị phân hoặc usd…"; "…cái gold thì t cần xem cái số lượng chỉ… nên có input loại của nó…"; "vàng thì có phân nữa mà" |
| 22 | **Total assets must not include debt / remove "total"** | 3 | "đâuf tiên là total asset thì ko tính mấy cái nợ…"; "ê total asset thì nó chỉ là asset…"; "bỏ cái total này lun" |
| 23 | **Savings heatmap: 4 levels** | 3 | "ko phải ý t là chỉ cần 4 cấp ít đủ plan và nhìu hơn" ×2 (sent twice); "less , on vs more ko nhận ra contrasst" |
| 24 | **Simulator cursor looks wrong** (forked session) | 3 | "ê con trỏ sao lạ v m"; "ê cái con chỏ mà t đang dùng trên simualator có hình ngón tay thấy lạ v"; "ý là t nhớ hồi trc là chấm tròn mà" |
| 25 | **Data didn't save** | 3 | "ê taị sao t updaet asset r màcũng trên cái simu 18pro lun nhưng data ko lưu"; "…thấy t update quài vẫn data cux…"; "thắc mắc sao t update data thì khi m push lên iphone thì t có mất data…" |
| 26 | **Keyboard / date picker missing in a form** | 2 | "ủa bàn phím, đâu sao chỉ chọn ko có bàn phím vs cả chỗ chọn date đâu"; "ê ngày chưa có mở date picker á" |
| 27 | **Desktop view for the project** | 2 | "web đâu"; "ý là t mún 1 bảng dashboard cho PJ này…" (dropped afterwards) |
| 28 | **Exact duplicate, no instruction** | 2 each | "r á" ×2; "I hit my usage limit… Please continue" ×2 |

---

## 2. Every message where Nin corrected Claude

These are grouped by topic, the most frequent first, and in time order within each group. A message is counted here when it says something was wrong, missing, not what was meant, or should be undone. These were picked out by hand from 148 messages that keyword cues flagged ("ko", "sai", "vẫn", "đừng", "ủa", "sao", "ý t là", "ko phải", "lại", "undo", "đâu").

### Visual: spacing, font, contrast, consistency (28)
- 10-30 07:01 "hình như chỗ này mlm ko đủ contrast như trên figma hay sao thấy ko phân biệt đc bg vs form lun"
- 10-30 08:04 "m check kỹ giúp t font đi… t thấy hình như đang ko có đc thống nhất"
- 10-31 10:48 "sao chỗ này m lm ko giống v từ borderradius tới text size vs cái bg-của active…"
- 11-01 05:55 "m câpj sao cho consistence dềuf đi chứ chứ nhìn v nhứ 1 style khác lun á"
- 11-18 09:26 "m thấy cái này nó bị kì ko chỗ bg headerr vs chart á…"
- 11-19 09:44 "t ko cần i con… tạj sao cái card thứ 3 ở chart lớn ko giống như mấy cái ở dưới update lại"
- 11-19 10:31 "vẫn ok á nhưng độ contrast lớp layer m sai r…"
- 11-19 10:54 "thấy nhìu cái bị làm update lại toàn bộ đi chứ ko để content như v đc."
- 11-19 17:02 "m cập nhật spacing chỗ table lại đi chứ nhìn ghê quá…"
- 11-19 17:09 "ai mướn chỉ cần card này th mà nhìn nó nổi quá chắc remove bg lại đi r"
- 11-19 17:13 "card kia ko cần update lại chỉ cần thêm tí border radius"
- 11-20 03:29 "ê thưa thế ko cần gap ngữa mâys cai này nha"
- 11-20 03:44 "cho này thêm 1 tí th nha border kiểu IOS đừng nổi quá"
- 11-20 03:45 "hình như font size đang khác nhau đúng ko…"
- 11-20 04:18 "hình như cái modal pop up chưa consistence đúng ko thấy bg đang dùng khác nhau…"
- 11-20 04:31 "m xem bên due card card khác sao bên đây khác á lm lại đi"
- 11-20 07:36 "button thì đúng r mà m update lại… set icon cho nó thẳng hàng đi chứ nhìn nó lên xuống á"
- 11-20 08:07 "spacing từ title tới list nhìu dữ v"
- 11-20 17:45 "gap cao quá"
- 11-20 17:48 "sao có gap giữa 2 cái này"
- 11-21 07:02 "cái text này chỗ text nó chưa đủ contrast text quá to quas bự"
- 11-21 09:11 "ê m coi nè sao trắng bốc thế"
- 11-21 09:20 "cái 1 height to thế ko bằng cái 2"
- 11-21 09:38 "padding quá nhìu"
- 11-22 15:31 "ê text regular th ko cần medium"
- 11-25 05:23 "m coi lại cái form này đúng style design system chưa chứu thấy nó bị loạn hết r nè…"
- 11-25 05:31 "nút add chỉ là style text vs icon ko có border vs padding như button Sync"
- 12-01 07:11 "m nhìn text nó đang bị khác nhau ko update lại đi"

### Number pad, modals, forms (17)
- 11-01 16:56 "sao m ko tự lm thêm mấy cái option cho t…"
- 11-21 08:56 "ê từng cái là phải mở modal con lên chứ ví dụ Gold thì phải co list dropdown chứ…"
- 11-21 09:26 "dư available kìa…"
- 11-22 12:54 "ê chăc cho như kiểu button outline bth đừng như v ghê quá"
- 11-22 14:02 "hình như mấy cái button vs cái modal này chưa đúng IOS đúng ko" / "tại 2 button màu xám chung vs button nhìn lại quá"
- 11-22 14:10 "ok r á nhưng nhìn nó chìm quá."
- 11-22 14:42 "m bác cái này thành 4 cột lại đi…" (reversing the 3-column ask)
- 11-22 14:45 "…m nên cào data lấy currence hiện tại đi chứ đừng cho user nhập…"
- 11-22 15:05 "e nhìn trống quá cho ó hiện lại đi"
- 11-22 15:38 "ủa sao tới 2 màn thế chỉ 1 màn th chứ…"
- 11-22 15:43 "ê mỗi khi t c thì mở thêm 1 modal nhỏ th chứ chứ ko phai thành modal lớn…"
- 11-22 15:46 "ê t đang put in thì chỉ cần tiền vs gía trị như như nào th chứ ao còn now vs gain á"
- 11-22 15:48 "ê t mún cái này full hoặc ít nhất đè hết sao bị lồi chữ ở ưới numpad kìa"
- 11-22 16:32 "ủa j v cái này nut check của t ở numpad dâu…"
- 11-22 16:45 "…lẻ phải xoá hết ý là t mún chỏ và sửa đc á"
- 11-23 10:41 "ủa bàn phím, đâu sao chỉ chọn ko có bàn phím vs cả chỗ chọn date đâu"
- 11-23 10:45 "ê ngày chưa có mở date picker á"

### Bank app autofill (11)
- 10-30 10:40 "ủa sao chỗ scan QR code ko mở app hẵng lun mà qua chrome r mới mở app"
- 10-31 10:59 "…mở app ngân hàng nhưng phải có thêm số tiền và đúng tài khoản cũng như ngân hàng"
- 10-31 11:04 "t ko cần lưu ảnh m cứ build đi r cái trên iphone của t t test r t báo m đc chưa"
- 10-31 11:08 "đầu tiên là nó mở app ngân hàng lên r nhưng nó chưa tự vô chuyển tiền…"
- 10-31 11:25 "hiện tại là mở app chưa tự động paste vô á"
- 10-31 11:27 "có app nếp trên IOS cũng build bằng claude làm đc nè…"
- 10-31 11:32 "chứ tại sao zalo vs app nếp - sổ chi tiêu làm được"
- 10-31 11:35 "…nhưng Nếp lm đc có nghĩ sex có 1 cách đúng ko và cách đó là cách gì"
- 10-31 11:42 "t thấy vẫn ko đc"
- 10-31 "…m tự research thêm tất cả các cách đichưa cần run chỉ cần research kỹ nào t kêu run thì run"
- 11-01 05:33 "t thấy là hiện tại là thêm 2 step… có cách nào bỏ bớt 1 step hong"

### Finance / assets / debt logic (11)
- 11-19 11:13 "chỗ total ko cần có giá trị th nhỉ vs m ko thấy lỗi à"
- 11-19 17:37 "thứ tự bị sai á dưới cái nằm dưới tên là in còn giá trị hiện tại là % chứ"
- 11-19 17:54 "th undo đi"
- 11-19 18:22 "ủa cái j đây update lại"
- 11-19 18:24 "đâuf tiên là total asset thì ko tính mấy cái nợ…"
- 11-20 03:22 "ê total asset thì nó chỉ là asset… thnahf ra tài sản thấp ở overview ít hơn nữ"
- 11-20 03:36 "ê bên debt sao m ko update j thế update hco t đi"
- 11-20 06:24 "t ko cần cái này t kiêu cần 1 cái kiểu click vô mở historyra á…"
- 11-22 16:10 "t có mún cái nut sync tổng á chứ ko pảhi từng cái á"
- 11-22 16:29 "r nút sync tổng đâu cái gold thì t cần xem cái số lượng chỉ… chứ sao mà ghi cía j thế…"
- 11-22 16:52 "ủa sao cái ip 17 lại ko có sync ta"

### Glass effect and + overlay (10)
- 10-30 06:42 "r á mà sao mất effect hết r"
- 10-30 06:47 "thấy trên này cũng v nè t kiểu như mất hết effect lun á"
- 10-30 07:36 "sao cái này effect lại v update lại đinhư hình 2 mới đungs chứ"
- 10-30 07:57 "sao cái effect của cái chat này vẫn sai v"
- 10-30 10:28 "ê khi click vô nút plus t ko mún có 1 cái lớp j đen chạy lên"
- 10-30 10:29 "t thấy vẫn còn gì đó chạy từ dưới lên khi click vô cái nút add mà"
- 10-30 10:32 "ý t là cái effect bg opacity 4% á… t ko thíc effect đó kiểu nó hiện ra th"
- 10-30 17:35 "ủa sao cái numpad ko có effect như này…"
- 11-01 05:47 "hình như cái style vs effect đang ko đúng ko…"
- 11-01 05:51 "ủa effect glass của t đâu r"

### Charts and analytics (10)
- 11-18 09:31 "t nói cái này lun nè nên tách thành 2 cột kế nhau…"
- 11-19 04:23 "…chứ đừng để nó trống kiểu v"
- 11-19 08:46 "Day thấy để chart bar nó bị xàm á…"
- 11-19 09:08 "…nhưng nó như kiểu tông kết quá mà để v content hơi sai sai…"
- 11-19 09:47 "combine thành 1 chart đc hong… đừng nhảy ra thêm…"
- 11-20 08:01 "m ghi lại cho tên chart cho dễ hiểu chứ"
- 11-20 17:43 "ê 0 sao nằm ở đây"
- 11-20 17:46 "sao nằm ở đây"
- 11-20 17:59 "ko phải ý t là chỉ cần 4 cấp ít đủ plan và nhìu hơn" (×2, the second adds "và ko có j")
- 11-20 18:05 "less , on vs more ko nhận ra contrasst"
- 11-20 18:10 "plan theo năm á mỗi năm 1 khác chứ đâu phải fix đâu"

### Layout jumping and motion (6)
- 10-31 10:51 "cái be havior khi chuyển tháng năm thì chỉ chuyển qua 1 cái sao mà nó animation khác v…"
- 11-01 05:40 "khi t vuốt nó hay bị thành click nhầm lm…"
- 11-18 08:06 "…khi click check á nó bị tuột xuống dưới… ko làm cho UI nó nhảy lung tung"
- 11-19 10:49 "nó thục lên thục xuống kìa vs cái chỗ done là check xanh lá chứ…"
- 11-19 11:00 / 11:02 "cái chỗ này bị thụt lên thụt xuống á…" then "hiệu ứng mờ r hiện ra chứ sao lại là trượt lên làm nhẹ th"
- 12-01 09:26 "m nhìn chỗ daily bị lỗi kìa, vs cái chỗ today ngày khi mở qua due nó thụt lên thụt xuống á"

### Setup, data, deploy, process (13)
- 10-28 15:45 "ủa m chưa lấy code hsr"
- 10-30 10:27 "nào t kêu m run test hay install thì mới lm nha"
- 10-30 10:43 "sao hết app trên này r"
- 11-09 06:55–07:07 "t thấy có j đâu" / "ủa nó đang bị j t có thấy chạy đc j đâu" / "đâu m check lại cho t đi" / "Vẫn không mở"
- 11-23 04:58 "ê taị sao t updaet asset r màcũng trên cái simu 18pro lun nhưng data ko lưu"
- 11-23 06:19 "…chứ m lại đưa cho t pảhi click vô từng cái á"
- 11-23 18:02 "…thấy t update quài vẫn data cux…"
- 11-25 17:29 "ý là t mún 1 bảng dashboard cho PJ này nè…" (Claude had read "web đâu" differently)
- 11-25 18:09 "team pử đâu"
- 11-26 07:55 / 07:57 "ủa bản web có bữa h mà" / "ủa bản web chưa update code mới hả update đi"
- 12-01 07:38 / 08:02 "ý là t mún view á" / "t cần trên trang web lun á chứ ko phải trên app…"
- 12-02 08:53 "ủa sao thấy còn sai quá tr nè blue nào nó ko hiện ra…"
- 12-02 09:10 "m check lại xemcos màu cam nó ko theo dãy màu thé"

### Dark mode colours (3)
- 11-19 10:29 "e darkmode bị sai r á về color bg á sao nó qua tông đen xanh dương r"
- 11-19 10:33 "ê màu cũ của t đâu sao dùng đen th r"
- 11-20 08:43 "đâu hiện dropdown á"

### Due, Belongings and other product logic (6)
- 10-30 10:02 "t ko cần weekly t chỉ cần month vs year th…"
- 11-23 10:21 / 10:32 "ko t nghĩ… chỉ cân thêm 1 cái opt kiểu như One off th chứ ko cần nhìu" / "t nghĩ ko cần debt đâu…"
- 11-23 11:20 "ý là due t vs m cần bàn lại cái nào gọi là due chứ lm hơi loạn á"
- 11-25 05:49 "text đọc nó hơi toxic xiu á vs kiểu cũng ko rõ nghĩa nữa…"
- 11-25 13:02 "ủa này chỉ view và delete th chứ… chứ ko nên nó có nút search ở đây"
- 11-27 10:51 "cái này chỉ là ghi nợ th chứ đâu cho check… nó là 1 call action chứ ko là check v đc"

---

## 3. Constraints stated more than once (by count)

| # | Constraint | Times | Where |
|---|---|---|---|
| 1 | **Match the Figma design** (colours, gradients, radius, text size, effects) | 12 | Figma design links sent 6 times (plus a figma.site link), plus "…ko đủ contrast như trên figma", "Đổi theo Figma", "sao chỗ này m lm ko giống v…", "effect giống trên figma", "nhớ giống color gradiant vs chi tiết nha" |
| 2 | **One consistent design system across screens** | 8 | See §1 #9; led to the rule file (`ios/DESIGN.md`) and later the web `/design-system` page |
| 3 | **Liquid Glass on every surface** | 8 | See §1 #8 |
| 4 | **Look and behave like native iOS** | 6 | "animation khi chuyển thì theo của apple IOS"; "m lm cái card innerr này sao cho nó giống như bên IOS"; "border kiểu IOS đừng nổi quá"; "mấy cái button vs cái modal này chưa đúng IOS"; "button outline bth"; "hiệu ứng mờ r hiện ra" (fade, not slide) |
| 5 | **No layout jumps on tap, swipe, check or tab change** | 6 | See §1 #13 |
| 6 | **Use Phosphor icons** | 4 | See §1 #18 |
| 7 | **Smaller / regular-weight text; don't make it bold or big** | 4 | "text regular th ko cần medium"; "giảm mày text lại"; "…thành upercase và fontsize giảm"; "text quá to quas bự" |
| 8 | **Borders and backgrounds subtle, not loud** | 4 | "nhìn nó nổi quá chắc remove bg"; "border kiểu IOS đừng nổi quá"; "button outline bth đừng như v ghê quá"; "th dùng màu gray đc chắc ko cần xanh đâu" |
| 9 | **One global Sync button, not per item** | 4 | See §1 #17 |
| 10 | **Don't fill the screen with empty space** | 3 | "…chứ đừng để nó trống kiểu v"; "…mà nó mờ hoặc ko hiện full cũng đc kiểu như ko bị trống quá"; "e nhìn trống quá cho ó hiện lại đi" |
| 11 | **Holdings in native units (chỉ/phân, USD), converted only for display** | 3 | See §1 #21 |
| 12 | **Total assets exclude debt** | 3 | See §1 #22 |
| 13 | **Small sheets for small picks; one sheet that grows, not two screens** | 3 | "…chỉ 1 màn th chứ…"; "…mở thêm 1 modal nhỏ th chứ chứ ko phai thành modal lớn"; "ê từng cái là phải mở modal con lên chứ" |
| 14 | **Run / install only when asked** (exception: auto-run on the 18 Pro Simulator) | 2 | "nào t kêu m run test hay install thì mới lm nha"; "…chưa cần run chỉ cần research kỹ nào t kêu run thì run" |
| 15 | **Keep the web in step with iOS when pushing** | 4 | "push code lên r update code bên web lun"; "Push web"; "ủa bản web chưa update code mới hả update đi"; "push lên r cập nhật lun cái web" |
| 16 | **No personal data on the web build** | 1 (+1 related) | "…m xoá hết data khi push code lên web. đi"; related: Nin's data set must be behind a passcode toggle (11-22 17:02) |
| 17 | **Fewer steps for the user; no retyping** | 3 | "…mục tiêu là giup cho user ko điền lại j hết"; "…có cách nào bỏ bớt 1 step hong"; "…user thấy phiền khi phải chọn ảnh trong khi đã điền số tiền 1 lần r" |
| 18 | **Keep it simple: One-off instead of a Debt feature** | 2 | "…chỉ cân thêm 1 cái opt kiểu như One off th chứ ko cần nhìu"; "t nghĩ ko cần debt đâu chỉ cần one off là ok" |
