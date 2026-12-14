# Z4 — Đề xuất cập nhật trang /compare/lemon-squeezy-vs-samcart/ (14/12/2026)

Chọn từ sổ từ khóa mục Z4 (thứ Hai 14/12, anh đã duyệt cập nhật Z4 + Z5).
Trang này sinh từ dữ liệu (`src/data/tools.json` + `src/pages/compare/[pair].astro`),
không đi qua cổng bài Telegram được (validator chặn slug trùng) → file này là bản
đề xuất sửa cho bên code áp dụng, giống danh sách sửa Starter 10/12.

## Vì sao cập nhật

- GSC 90 ngày: 49 hiển thị, vị trí 6,8, 0 bấm — trang có vị trí tốt nhất trong
  các trang có hiển thị (trừ hub). Truy vấn 28 ngày: "lemon squeezy" 14,
  "samcart pricing" 8 hiển thị (báo cáo traffic 12/12).
- **Sự kiện mới làm đổi kết luận trang:** Lemon Squeezy đang đóng cửa.
  Nguồn chính thức docs.lemonsqueezy.com/migration (kiểm tra 14/12/2026):
  ngừng nhận đăng ký mới từ 16/11/2026; ngừng xử lý giao dịch 31/03/2027
  (kể cả gia hạn đăng ký), không gia hạn thêm; công cụ chuyển đổi sang
  Stripe Managed Payments mở 02/12/2026 cho cửa hàng đủ điều kiện;
  Lemon Squeezy khuyến nghị chuyển sang Managed Payments.
- Nếu trang vẫn khuyên người bán mới chọn Lemon Squeezy thì sai thực tế:
  họ không đăng ký được nữa.

## Sửa cụ thể đề xuất

1. **Tiêu đề mới:** `Lemon Squeezy vs SamCart (2027): Lemon Squeezy Is Shutting Down`
2. **Mô tả meta mới:** `Lemon Squeezy stopped new sign-ups on Nov 16, 2026 and stops processing on Mar 31, 2027. Compare its 5% + 50¢ fee with SamCart Core ($79/mo) and see where to move.`
3. **Đoạn kết luận (verdict) viết lại, đặt cảnh báo đóng cửa lên đầu trang:**
   - Người bán mới: không chọn được Lemon Squeezy nữa (đóng đăng ký 16/11/2026).
     Muốn bên thứ ba lo thuế (merchant of record — bên bán hàng chính thức chịu
     trách nhiệm thuế thay người bán) thì xem Stripe Managed Payments;
     muốn trang thanh toán + bán thêm (order bump/upsell — đề xuất mua thêm
     lúc thanh toán) và tự lo thuế thì SamCart.
   - Người bán đang dùng Lemon Squeezy: còn chạy đến 31/03/2027, phải chuyển
     đi trước mốc đó; phí hiện tại 5% + 50¢/đơn (chưa gồm phụ phí quốc tế/
     PayPal/đăng ký) chỉ còn ý nghĩa so sánh chi phí trong thời gian chuyển đổi.
   - SamCart: Core $79/tháng, Pro $199/tháng (order bump/upsell cần Pro),
     SamPay 2,9% + 30¢/đơn, công cụ thu thuế cộng 0,5% (Core) / 0,35% (Pro).
     Số này kiểm qua nguồn phụ tháng 12/2026 — bên code đối chiếu trang giá
     chính thức samcart.com/pricing trước khi đăng.
4. **Thêm bảng hòa vốn (số đã tính tay 14/12/2026):** sản phẩm $20:
   Lemon Squeezy lấy $1,50/đơn. SamCart Core tốn $79 + $0,88/đơn
   (SamPay 2,9% + 30¢) → hòa vốn ở khoảng 127 đơn/tháng (doanh số khoảng
   $2.548/tháng); nếu dùng thêm công cụ thu thuế 0,5% ($0,10/đơn) thì hòa vốn
   khoảng 152 đơn/tháng. Dưới mốc đó Lemon Squeezy rẻ hơn (khi còn dùng được),
   trên mốc đó SamCart Core rẻ hơn — nhưng từ 31/03/2027 Lemon Squeezy không
   còn là lựa chọn nữa.
5. **Link nội bộ:** từ trang này link tới trang máy tính phí link-in-bio
   (/tools/link-in-bio-fee-calculator/ — đã live) ở đoạn nói về phí bán hàng;
   không link trang chưa live.
6. **Dữ liệu công cụ:** cập nhật mục lemon-squeezy trong dữ liệu (trạng thái
   đóng cửa + mốc 31/03/2027) để mọi trang so sánh/thay thế khác nhắc tới
   Lemon Squeezy không còn khuyên đăng ký mới. Việc này thuộc bên code
   (dữ liệu + component), Muse chỉ đề xuất.

## Kiểm chứng

- Đóng cửa Lemon Squeezy: docs.lemonsqueezy.com/migration (chính thức, kiểm 14/12/2026).
- Phí Lemon Squeezy 5% + 50¢, SamCart Core $79/Pro $199, SamPay 2,9% + 30¢,
  thu thuế 0,5%/0,35%: nhiều nguồn phụ khớp nhau tháng 11–12/2026
  (growstackguide.com kiểm 12/11/2026; plugandpay.com kiểm lại 04/12/2026) —
  bên code kiểm lại trang chính thức trước khi áp.
- Toán hòa vốn tính tay + script 14/12/2026: 79/(1,50−0,88) = 127,4 đơn;
  79/(1,50−0,98) = 151,9 đơn.
