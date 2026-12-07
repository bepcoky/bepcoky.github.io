# Nhật ký dự án bepcoky.com

Mỗi phiên làm việc ghi: ngày, đã làm gì, tệp đã sửa, việc còn dở, quyết định mới. Mới nhất ở trên.

## 07/12/2026 (tối) – Lượt xem cộng dồn, thả tim, chia sẻ cho mọi bài

**Yêu cầu (anh Dũng):** mọi bài trên trang có con mắt đếm lượt xem cộng dồn, nút thả tim và nút chia sẻ. Phần lịch YouTube vẫn để trống tới khi anh báo.

**Đã làm (nhánh `dem-xem-tim-chia-se`):**
- `bai-dem.js` (mới, dùng chung): thanh 👁 lượt xem · ♥ thả tim · Chia sẻ. Chia sẻ: điện thoại mở bảng chia sẻ của máy (có Zalo, Messenger), máy tính có menu Facebook (sharer.php) và Chép link để dán vào Zalo. Zalo không có link chia sẻ chính thức nếu không có Zalo Official Account (nút Zalo của họ bắt buộc `data-oaid`), nên không gắn nút Zalo riêng. Worker lỗi: tim vẫn bấm, nhớ trong máy, số lượt xem tạm ẩn. Số nhỏ "👁 n ♥ n" trên thẻ danh sách.
- Gắn vào: 20 bài kiến thức + trang danh sách (`_cong-cu/dung_kien_thuc.py`, dựng lại), 9 bài kiểm chứng + thẻ ở trang chủ (`tools/kiem_chung.py`, dựng lại), 2 bài làm đẹp + mục lục `lam-dep/`, hộp đọc nhật ký bếp (`nk-<mã #bai=>`, thay nút "Chép link bài này" cũ), hộp đọc Đồ em dùng, thẻ kiến thức và thẻ nhật ký trên trang chủ.
- `_dem/worker.js`: `/post/view` đếm cộng dồn mỗi máy mỗi bài mỗi ngày; `/post/stats` lấy số nhiều bài một lần (tối đa 100); Worker tự tạo bảng `post_marks`; cron dọn dấu "đã xem" quá 2 ngày. `/hit`, `/ping`, `/stats` giữ nguyên.
- `sw.js` 2026-12-07c, lưu sẵn `bai-dem.js`; không lưu đệm yêu cầu workers.dev (như cũ).
- Thử bằng trình duyệt tự động với Worker giả lập (mã thật + SQLite): xem, tim, bỏ tim, tải lại, Worker lỗi, điện thoại, chế độ tối, link `#bai=`.

**Phát hiện:** Worker `bep-dem` đang chạy trên Cloudflare là bản khác bản trong kho (trang gốc trả "Bep Co Ky counter OK", `/post/stats` trả 404), nên phải dán mã mới.

**Việc anh Dũng làm tay:** dán `_dem/worker.js` vào Worker bep-dem và Deploy, các bước ở `_dem/HUONG-DAN.md` mục "Nâng cấp 07/12/2026". Chưa dán thì trang vẫn chạy, chỉ chưa hiện số.

**Còn dở:** khi có video YouTube, thêm lại lịch/video; ảnh og `img/og/bepcoky.jpg`; Worker `ngung_don` (tùy anh).

## 07/12/2026 – Gỡ affiliate, tạm bỏ lịch YouTube, bài cơm nguội

**Quyết định mới (anh Dũng):** bỏ hẳn tiếp thị liên kết (affiliate) trên bepcoky.com; tạm bỏ lịch đăng kênh YouTube vì chưa có clip, khi có video anh sẽ báo lại.

**Đã làm (nhánh `go-affiliate-lich-youtube`):**
- Affiliate: xóa `lien-ket.js` (7 link s.shopee.vn + 1 link tìm kiếm Shopee) và mọi khung "🛒 tham khảo ở Shopee" trong 5 bài kiến thức (ốc bươu nhồi, phễu chóp nón, miếng rửa chén, chảo lồi giữa, tạp dề); bỏ trường `link:` trong `kien-thuc/_nguon/*.md`; sửa câu dẫn tới nút mua trong 4 bài. `_cong-cu/dung_kien_thuc.py` và `kien-thuc.css` không còn khung mua. Trang chủ: bỏ tab "Em giới thiệu" (lời công bố hoa hồng Shopee, nút "Xem trên Shopee"), bỏ dòng "Liên kết tiếp thị" ở Miễn trừ, CSS `.aff/.reviews/.rv`; tab "Đồ em dùng" giữ, hộp đọc bài không còn nút link. `gioi-thieu.js` bỏ trường link, sửa câu "pizza cho con". `README.md`, `_QUY-TAC.md` ghi quy tắc không làm affiliate.
- YouTube: `youtube/index.html` bỏ "Mỗi tuần lên sóng 4 buổi", "Tuần đầu ra mắt", khung trailer; thay bằng "Video đầu tiên đang được chuẩn bị"; giữ nút Đăng ký, logo, kênh cùng nhà. Ảnh `img/youtube-bang.webp` xóa dòng lịch; `img/youtube-bepcoky-01.webp` đổi "Trailer 01/12" → "Video sắp lên" (nguồn `_cong-cu/logo/the-youtube.html`). Trang chủ: khối YouTube nổi bật và mục hướng dẫn bỏ lịch/ngày trailer; bài nhật ký 28/11 bỏ lịch; bài "rãnh trên lưỡi dao" bỏ hẹn video 02/12.
- Bài mới `kien-thuc/com-nguoi-qua-dem` (An toàn thực phẩm, khung tóm tắt 3 dòng – cách làm – lưu ý an toàn – nguồn: Food Standards Scotland, UF/IFAS EDIS FS269) + hình `img/kien-thuc/com-nguoi-qua-dem.svg`; bài nhật ký 07/12 dẫn sang. Dựng lại kien-thuc, sitemap.
- `sw.js` phiên bản 2026-12-07a; `?v=` mới cho bai-viet.js, gioi-thieu.js, kien-thuc.js.

- Bổ sung (anh Dũng yêu cầu, giữ câu "chảo thép, chảo gang dày"): bài `kien-thuc/chon-va-nau-trung` (Nguyên liệu & món) – chọn trứng, cất trứng, xếp hạng cách nấu, 3 món chín vừa, ăn bao nhiêu, lưu ý an toàn; tham khảo Bs. Trần Văn Phúc số 0039, 0042, 0056 (không có đính chính về trứng), FDA, Evenepoel 1998. Hình `img/kien-thuc/nau-trung-cach-nao-bo.svg`, bài nhật ký 07/12 dẫn sang. `sw.js` 2026-12-07b.

**Còn dở:** khi có video YouTube, thêm lại lịch/video vào `youtube/index.html`; ảnh og `img/og/bepcoky.jpg` có thể còn chữ cũ; Worker `ngung_don` (tùy anh).

## 03/12/2026 (khuya) – Đưa giọng mới lên trang thật, viết lại nhật ký bếp

**Quyết định (anh Dũng):** đồng ý đưa lên trang thật; nhật ký bếp cũng viết lại theo giọng mới; giữ tên tập YouTube 04/12 "Em là Kỹ – người đứng bếp".

**Đã làm:** gộp PR #2 (giọng văn, dọn ảnh, bài methanol). Nhánh `nhat-ky-giong-moi`: viết lại 71/82 bài trong `bai-viet.js` (11 bài ngắn đã hợp giọng giữ nguyên), đổi 14 tiêu đề; giữ ngày, ảnh, giá, lịch Tết; bỏ chồng con ("Cụ Chí", "con zai", "các đại ca"), em dâu, bố mẹ, nội ngoại, tự giễu (chân ngắn, sở đoản, giảm cân, "10 người chỉ cần 4–5 người tin"), câu thô ("ib vùng kín"). Mẻ kim chi mặn: nói thẳng và nhận xử lý. `giong-van.md` mục 7 cập nhật. `sw.js` phiên bản 2026-12-03b, `index.html` đổi `?v=` của bai-viet.js. Lời Facebook gốc còn trong lịch sử git.

**Còn dở:** ảnh og `img/og/bepcoky.jpg` có thể còn chữ cũ; Worker `ngung_don` (tùy anh).

## 03/12/2026 (tối) – Dọn kho, giọng văn mới, bài methanol

**Quyết định mới (anh Dũng):** giọng bepcoky.com là người phụ nữ chu đáo, độc lập, tự tin, pha chút hài hước; bỏ con sen, bỏ giới thiệu kiểu quê quán Hải Phòng; giữ cách gọi chung (các bác, các mom, quý zị). Giọng đời tư chỉ ở Chuyện của Kỹ. Chi tiết: `giong-van.md`.

**Đã làm (nhánh `giong-van-moi`):**
- Xóa 169 ảnh `img/fb/` chỉ dùng cho bài đã chuyển (đã kiểm: đủ ở kho tranthiky).
- `giong-van.md` mới. Viết lại chữ trang chủ (Về Bếp, gian hàng, Em làm thế nào, Cùng Cô Kỹ, hướng dẫn, chân trang, mô tả), `loi-chao.js`, `youtube/index.html` (tên tập 04/12 đổi thành "Em là Kỹ – người đứng bếp"), `manifest`, `tu-vung.js` (1 câu), `_cong-cu/logo/og.html` (chữ mẫu ảnh chia sẻ, ảnh og cũ chưa vẽ lại).
- Bài kiến thức sửa giọng: whisky-la-gi (tiêu đề), nha-dam, kim-chi, ruou-bia-mo-dau, thuong-thuc-whisky; kiểm chứng: manhae, hướng dẫn mua. Dựng lại kien-thuc và kiem-chung.
- Bài mới `kien-thuc/ruou-methanol` (chuyên mục Rượu – bia) + hình `img/kien-thuc/ruou-methanol.svg`.

**Còn dở:** Nhật ký bếp (`bai-viet.js`) giữ nguyên lời Facebook gốc, chưa viết lại; ảnh og `img/og/bepcoky.jpg` có thể còn chữ cũ.

## 03/12/2026 – Tách nội dung cá nhân sang trang riêng

**Quyết định mới (anh Dũng):** bepcoky.com chỉ còn bán hàng và kiến thức chia sẻ. Toàn bộ bài cá nhân (chồng con, nội ngoại, nhà & vườn, sống khỏe, đi đây đó, bài hát về em, những điều em tin) chuyển sang trang riêng của Cô Kỹ, dự kiến tranthiky.github.io. Kế hoạch "3 chế độ giao diện" trong hướng dẫn dự án cũ không làm nữa.

**Phát hiện:** kho `tranthiky/tranthiky.github.io` không phải bản copy riêng – GitHub tự chuyển sang `bepcoky/bepcoky.github.io` (tài khoản tranthiky đã đổi tên thành bepcoky). Muốn có tranthiky.github.io thật thì phải tạo tài khoản GitHub `tranthiky` mới và kho `tranthiky.github.io`. DNS bepcoky.com hiện có CNAME `www` → `tranthiky.github.io`: khi tạo tài khoản mới nên đổi thành `bepcoky.github.io`.

**Đã làm (nhánh `tach-noi-dung-ca-nhan`):**
- `bai-viet.js`: còn 82 bài (`muc` bep, ban); chuyển 89 bài (nha, noingoai, vuon, khoe, di và 5 bài bếp/bán có chồng con là nhân vật chính). Trang cũng tự lọc chỉ hiện bep/ban.
- `index.html`: Về em → Về Bếp Cô Kỹ (không chồng con, Bố Mẹ); bỏ mục Nội ngoại, Nhà & vườn, Sống khỏe, Đi đây đó, Bài hát, Những điều em tin (giữ đếm ngược Tết); đổi đích 5 đồ vật trong căn bếp; sửa menu, chip, dải ảnh, câu chữ nhắc chồng con, chân trang bỏ link "trang của ông chủ".
- `menu-do-vat.js` (nhánh mới), `loi-chao.js` (3 câu), `youtube/index.html`, `kien-thuc/ruou-bia-mo-dau.*` (bỏ "ông chủ"), `manifest.webmanifest`, `sw.js` (phiên bản mới), `giao-dien.js` (chú thích), README, `_QUY-TAC.md`. Xóa `bai-hat.js` (chuyển sang trang riêng).
- Dựng sẵn trang "Chuyện của Kỹ" (nhánh `trang-ca-nhan-tranthiky`, thư mục gốc là trang): đủ 171 bài, các mục cá nhân, bài hát, khối dẫn sang bepcoky.com.
- Danh sách chuyển/giữ: `tach-trang/danh-sach-chuyen-giu.md` trong thư mục dự án.

**Cập nhật cuối phiên 03/12/2026:**
- Anh Dũng tạo kho `tranthiky/tranthiky.github.io` (tài khoản tranthiky vẫn còn, chỉ kho cũ đã chuyển sang bepcoky), mời `nguyenducdungvn` cộng tác. Claude đẩy trang Chuyện của Kỹ lên nhánh `main`; anh bật Pages → https://tranthiky.github.io/
- DNS Cloudflare: CNAME `www` của bepcoky.com đổi sang `bepcoky.github.io`.
- Anh duyệt, gộp PR #1 lên trang thật.

**Việc còn dở (cũ):**
- Anh Dũng duyệt danh sách và PR rồi mới gộp vào `main`. Chỉ gộp khi trang Chuyện của Kỹ đã chạy, để bài cá nhân không "mất chỗ".
- Chọn nơi đặt trang cá nhân (tạo tài khoản `tranthiky` hay kho mới dưới `bepcoky`), rồi đẩy nhánh `trang-ca-nhan-tranthiky` vào đó và bật GitHub Pages.
- Sau khi trang riêng chạy ổn: dọn ảnh trong `img/` chỉ còn bài cá nhân dùng.
- Giai đoạn 1 cũ (Worker `che_do`, `ngung_don`) chưa làm; `che_do` không cần nữa, `ngung_don` vẫn có ích nếu anh muốn.
