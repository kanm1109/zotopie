# Quét "Starter" toàn bộ nội dung Zotopie — danh sách + câu sửa (10/12/2026)

**BẢN ĐÃ CHỈNH THEO DUYỆT 10/12:** Anh đã DUYỆT danh sách sửa Starter (mục A–I) với 2 chỉnh: (1) đã bỏ câu về 12% trên gói Free (Inbox Tips / Pay to Unlock) ở mọi chỗ, EN và 11 bản dịch, vì không thấy trên trang giá chính thức; (2) bài Etsy L61 chỉ còn 'Beacons Free keeps $86.90; Linktree Pro keeps $78.90.' File này là bản đã chỉnh để bên code áp.

**Phạm vi:** worktree mới từ `origin/main`, commit `af94525` ("Merge fix/link-in-bio-linktree-oct2026: remove Linktree Starter, add Oct 2026 notice"). Tìm case-sensitive `Starter` trên toàn cây repo (trừ `.git`, `node_modules`, `dist`), cộng kiểm tra bổ sung `9%`, `425.50`, `430.00`, `77.90`, `860.00`, `cheapest selling tier`, `Starter or higher`. Hai bản nháp Photographers/Musicians KHÔNG nằm trong scan này (đã sửa riêng). Không sửa file nào, không push gì.

**Mẫu sửa — Model A (anh đã quyết 10/12):** Free và Starter KHÔNG bán được sản phẩm trả phí (chỉ chia sẻ sản phẩm miễn phí); bán có giá bắt đầu từ Pro với phí 0%.

## Tổng số

- Tổng cộng: **164 dòng chứa "Starter" trong 62 file**.
- **CẦN SỬA: 65 dòng** (64 dòng từ grep + 1 dòng phát hiện thêm qua kiểm tra bổ sung — câu intro bài Etsy, "cheapest selling tier", không chứa từ "Starter" nên grep không bắt được).
  - Trong đó **19 dòng thuộc file generated `src/data/generated/tools-enriched.json`** — do script `merge-data.mjs` sinh ra từ `tools.json`, tự hết khi sửa `tools.json` và build lại (không cần sửa tay).
  - **46 dòng cần sửa tay, thuộc 32 file**: `best-pages.json` (3), `best-pages-<lang>.json` (11), `tools.json` (3), `tools-<lang>.json` (13 dòng chứa 33 field cần sửa), 3 bài comparison (11 + 5 + 9 = 25, gồm 1 dòng intro phát hiện thêm), 5 file SVG (10 dòng — cần dựng lại biểu đồ).
- **OK (không cần sửa): 81 dòng** — gồm 12 trang máy tính phí (đã sửa đúng Model A), file dữ liệu máy tính, các "Starter" là tên gói của công cụ khác (không phải Linktree), caption ảnh chụp bảng giá (chỉ ghi giá tiền, giá vẫn đúng), "Later Starter" (gói thật của Later, bán được), script/build, bản nháp lưu trữ, tài liệu nội bộ.

---

## A. `src/data/best-pages.json` — 3 chỗ (hub EN + trang Etsy + trang Coaches)

### A1. `[11].faqs[1].a` — FAQ hub "cheapest tool to sell" (câu anh đã nêu: "Starter takes a 9% seller fee")
- **Gốc:** `Linktree's free plan cannot sell paid products. Starter ($9/month) takes a 9% seller fee. Pro ($17/month) and Premium ($35/month) take 0%. Prices checked 24 November 2026, USD, monthly billing; prices vary by region.`
- **Sửa thành:** `Linktree's Free and Starter plans cannot sell paid products — they can only share free products. Selling at a price starts on Pro ($17/month) at a 0% seller fee; Premium ($35/month) also takes 0%. Prices checked 10 December 2026, USD, monthly billing; prices vary by region.`

### A2. `[21].faqs[1].a` — FAQ trang Etsy, danh sách "keeps $500" (20 đơn $25)
- **Gốc:** danh sách có `<li>Linktree Starter keeps $425.50</li>` và trong `alt` của ảnh: `...Beacons Free $434.50, Linktree Starter $425.50`.
- **Sửa thành:** xóa dòng `<li>Linktree Starter keeps $425.50</li>` khỏi danh sách và khỏi `alt` của ảnh. Các dòng còn lại giữ nguyên (Pro $462.50, Later Starter $454.50, Stan Creator $450.50, Beacons Creator Plus $449.50, Beacons Free $434.50).

### A3. `[22].faqs[1].a` — FAQ trang Coaches, danh sách "keeps $500" (5 đơn $100)
- **Gốc:** danh sách có `<li>Linktree Starter keeps $430.00</li>` và trong `alt` của ảnh: `...Beacons Free $439.00, Linktree Starter $430.00`.
- **Sửa thành:** xóa dòng `<li>Linktree Starter keeps $430.00</li>` khỏi danh sách và khỏi `alt` của ảnh. Các dòng còn lại giữ nguyên (Pro $467.00, Stan Creator $455.00, Beacons Creator Plus $454.00, Beacons Free $439.00).

## B. `src/data/best-pages-<lang>.json` — 11 file, mỗi file 1 FAQ (`[0].faqs[1].a`, cùng câu FAQ "cheapest to sell" như A1, bản dịch)

Mỗi file chỉ có 1 entry (hub); các chỗ nhắc "9%" khác trong file đều là Beacons Free 9% (đúng, không sửa). Câu sửa dưới đây thay toàn bộ câu trả lời FAQ đó. **Bản dịch là best-effort (bám sát cấu trúc câu gốc) — cần người soát lại trước khi đăng.**

| File | Câu sửa (thay toàn bộ câu trả lời FAQ) |
|---|---|
| `best-pages-es.json` | `Los planes gratuito y Starter de Linktree no permiten vender productos de pago: solo pueden compartir productos gratuitos. Vender con precio empieza en Pro ($17 al mes) con 0% de comisión; Premium ($35 al mes) también cobra 0%. Precios verificados el 10 de diciembre de 2026, USD, facturación mensual; los precios varían según la región.` |
| `best-pages-fr.json` | `Les offres gratuite et Starter de Linktree ne permettent pas de vendre des produits payants : elles ne peuvent partager que des produits gratuits. Vendre à un prix commence avec Pro (17 $ par mois) à 0 % de commission ; Premium (35 $ par mois) prélève aussi 0 %. Prix vérifiés le 10 décembre 2026, en USD, facturation mensuelle ; les prix varient selon la région.` |
| `best-pages-de.json` | `Die Tarife Free und Starter von Linktree können keine bezahlten Produkte verkaufen — sie können nur kostenlose Produkte teilen. Der Verkauf zu einem Preis beginnt bei Pro (17 $ im Monat) mit 0 % Verkaufsgebühr; Premium (35 $ im Monat) nimmt ebenfalls 0 %. Preise geprüft am 10. Dezember 2026, USD, Monatsabrechnung; die Preise variieren je nach Region.` |
| `best-pages-it.json` | `I piani Free e Starter di Linktree non possono vendere prodotti a pagamento: possono condividere solo prodotti gratuiti. Vendere a un prezzo inizia con Pro (17 $/mese) con lo 0% di commissioni di vendita; anche Premium (35 $/mese) trattiene lo 0%. Prezzi verificati il 10 dicembre 2026, USD, fatturazione mensile; i prezzi variano in base alla regione.` |
| `best-pages-pt-br.json` | `Os planos grátis e Starter do Linktree não permitem vender produtos pagos: só podem compartilhar produtos gratuitos. Vender com preço começa no Pro ($17 por mês) com 0% de taxa; o Premium ($35 por mês) também cobra 0%. Preços verificados em 10 de dezembro de 2026, USD, cobrança mensal; os preços variam por região.` |
| `best-pages-id.json` | `Paket Free dan Starter Linktree tidak bisa menjual produk berbayar — keduanya hanya bisa membagikan produk gratis. Berjualan dengan harga dimulai dari Pro ($17 per bulan) dengan biaya penjualan 0%; Premium ($35 per bulan) juga 0%. Harga diverifikasi 10 Desember 2026, USD, tagihan bulanan; harga berbeda-beda menurut wilayah.` |
| `best-pages-vi.json` | `Gói Free và Starter của Linktree không bán được sản phẩm trả phí — chỉ chia sẻ được sản phẩm miễn phí. Bán có giá bắt đầu từ gói Pro (17 USD/tháng) với phí bán hàng 0%; Premium (35 USD/tháng) cũng lấy 0%. Giá đã kiểm tra ngày 10 tháng 12 năm 2026, USD, tính theo tháng; giá có thể khác nhau tùy khu vực.` |
| `best-pages-th.json` | `แพ็กเกจ Free และ Starter ของ Linktree ขายสินค้าแบบเสียเงินไม่ได้ — แชร์ได้เฉพาะสินค้าฟรีเท่านั้น การขายแบบมีราคาจะเริ่มที่แพ็กเกจ Pro (17 ดอลลาร์สหรัฐ/เดือน) โดยมีค่าธรรมเนียมการขาย 0% ส่วน Premium (35 ดอลลาร์สหรัฐ/เดือน) ก็หัก 0% เช่นกัน ตรวจสอบราคาแล้ววันที่ 10 ธันวาคม 2026 ดอลลาร์สหรัฐ คิดรายเดือน ราคาอาจแตกต่างกันไปตามภูมิภาค` |
| `best-pages-ja.json` | `Linktreeの無料プランとStarterプランでは有料商品を販売できません。無料の商品を共有することしかできません。有料での販売はPro（月額17ドル）からで、販売手数料は0%です。Premium（月額35ドル）も0%です。料金は2026年12月10日確認済み（米ドル、月払い）。料金は地域によって異なります。` |
| `best-pages-ar.json` | `لا يمكن بيع المنتجات المدفوعة في خطتي Free وStarter من Linktree، إذ يمكنهما مشاركة المنتجات المجانية فقط. ويبدأ البيع بسعر من خطة Pro (17 دولارًا شهريًا) برسوم بيع 0%؛ أما Premium (35 دولارًا شهريًا) فتأخذ 0% أيضًا. تم التحقق من الأسعار في 10 ديسمبر 2026، بالدولار الأمريكي، مع الفوترة الشهرية؛ وتختلف الأسعار حسب المنطقة.` |
| `best-pages-tr.json` | `Linktree'nin Free ve Starter planlarıyla ücretli ürün satılamaz — yalnızca ücretsiz ürünler paylaşılabilir. Fiyatlı satış Pro (17 $/ay) ile başlar ve satıcı ücreti %0'dır; Premium (35 $/ay) da %0 alır. Fiyatlar 10 Aralık 2026'da kontrol edildi, ABD doları, aylık faturalandırma; fiyatlar bölgeye göre değişir.` |

## C. `src/data/tools.json` — entry Linktree, 3 field

**C1. `.overview` (L5866)**
- **Gốc:** `...Selling paid products needs a paid plan. Prices checked 24 November 2026 (USD, monthly billing; annual billing is cheaper): Free $0, Starter $9/mo, Pro $17/mo, Premium $35/mo. Seller fees: 9% on Starter, 0% on Pro and Premium. The free plan cannot sell paid products.`
- **Sửa thành:** `...Selling paid products needs Pro or Premium. Prices checked 10 December 2026 (USD, monthly billing; annual billing is cheaper): Free $0, Starter $9/mo, Pro $17/mo, Premium $35/mo. Seller fees: Free and Starter cannot sell paid products (free products only); Pro and Premium take 0%.`

**C2. `.cons[3]` (L5878)**
- **Gốc:** `Starter still takes a 9% seller fee on top of the $9/mo subscription`
- **Sửa thành:** `Starter cannot sell paid products — it only shares free products, so the $9/mo buys no selling ability (selling starts on Pro at 0%)`

**C3. `.verdict.summary` (L5886)**
- **Gốc:** `...If you sell anything, Pro at $17/mo with 0% seller fees is the plan that makes sense; Starter's 9% fee makes it the worst value for sellers.`
- **Sửa thành:** `...If you sell anything, Pro at $17/mo with 0% seller fees is the plan that makes sense; Starter cannot sell at all, so it is not an option for sellers.`
- Lưu ý: `.bestFor[1]` ("Pro at 0% beats the free/9% options", mốc $189) KHÔNG sửa — mốc $189 là Beacons Free (9%) vs Linktree Pro, vẫn đúng; cụm "9% options" ở đây chỉ Beacons Free. (Tùy chọn: ghi rõ "Beacons Free" cho khỏi nhầm, không bắt buộc.)

## D. `src/data/tools-<lang>.json` — 11 file, mỗi file 3 field (overview, cons[3], verdict.summary) của entry Linktree

Cấu trúc giống hệt mục C (bản dịch). `bestFor[1]` giữ nguyên như mục C. **Bản dịch best-effort — cần soát lại trước khi đăng.** ES có 3 dòng riêng (file pretty-printed); 10 file còn lại là JSON 1 dòng (1 hit grep/file nhưng chứa cả 3 field).

**ES (`tools-es.json`):**
- overview → `...Vender productos de pago requiere Pro o Premium. Precios verificados el 10 de diciembre de 2026 (USD, facturación mensual; la facturación anual es más barata): Gratis $0, Starter $9 al mes, Pro $17 al mes, Premium $35 al mes. Comisiones por venta: los planes gratuito y Starter no pueden vender productos de pago (solo productos gratuitos); Pro y Premium cobran 0%.`
- cons[3] → `Starter no puede vender productos de pago: solo comparte productos gratuitos, así que los $9 al mes no compran ninguna capacidad de venta (vender empieza en Pro con 0%)`
- verdict → `...Si vendes algo, Pro a $17 al mes con 0% de comisión es el plan que tiene sentido; Starter no puede vender, así que no es una opción para vendedores.`

**FR (`tools-fr.json`):**
- overview → `...Vendre des produits payants nécessite Pro ou Premium. Prix vérifiés le 10 décembre 2026 (USD, facturation mensuelle ; la facturation annuelle est moins chère) : Gratuit 0 $, Starter 9 $ par mois, Pro 17 $ par mois, Premium 35 $ par mois. Commission par vente : les offres gratuite et Starter ne peuvent pas vendre de produits payants (produits gratuits uniquement) ; Pro et Premium prélèvent 0 %.`
- cons[3] → `Starter ne peut pas vendre de produits payants : il ne partage que des produits gratuits, donc les 9 $ par mois n'achètent aucune capacité de vente (vendre commence avec Pro à 0 %)`
- verdict → `...Si vous vendez, Pro à 17 $ par mois avec 0 % de commission est le forfait raisonnable ; Starter ne peut pas vendre, ce n'est donc pas une option pour les vendeurs.`

**DE (`tools-de.json`):**
- overview → `...Für den Verkauf bezahlter Produkte ist Pro oder Premium nötig. Preise geprüft am 10. Dezember 2026 (USD, Monatsabrechnung; Jahresabrechnung ist günstiger): Kostenlos 0 $, Starter 9 $ im Monat, Pro 17 $ im Monat, Premium 35 $ im Monat. Verkaufsgebühr: Die Tarife Free und Starter können keine bezahlten Produkte verkaufen (nur kostenlose Produkte); Pro und Premium nehmen 0 %.`
- cons[3] → `Starter kann keine bezahlten Produkte verkaufen — er teilt nur kostenlose Produkte, die 9 $ im Monat kaufen also keine Verkaufsfunktion (Verkauf beginnt bei Pro mit 0 %)`
- verdict → `...Wenn Sie verkaufen, ist Pro für 17 $ im Monat mit 0 % Verkaufsgebühr der vernünftige Tarif; Starter kann gar nicht verkaufen und ist daher keine Option für Verkäufer.`

**IT (`tools-it.json`):**
- overview → `...Per vendere prodotti a pagamento servono Pro o Premium. Prezzi verificati il 10 dicembre 2026 (USD, fatturazione mensile; la fatturazione annuale costa meno): Gratis 0 $, Starter 9 $/mese, Pro 17 $/mese, Premium 35 $/mese. Commissioni di vendita: i piani Free e Starter non possono vendere prodotti a pagamento (solo prodotti gratuiti); Pro e Premium trattengono lo 0%.`
- cons[3] → `Starter non può vendere prodotti a pagamento: condivide solo prodotti gratuiti, quindi i 9 $/mese non comprano alcuna capacità di vendita (vendere inizia con Pro allo 0%)`
- verdict → `...Se vendi qualcosa, Pro a 17 $/mese con lo 0% di commissioni di vendita è il piano sensato; Starter non può vendere affatto, quindi non è un'opzione per i venditori.`

**PT-BR (`tools-pt-br.json`):**
- overview → `...Vender produtos pagos exige Pro ou Premium. Preços verificados em 10 de dezembro de 2026 (USD, cobrança mensal; a cobrança anual é mais barata): Grátis $0, Starter $9 por mês, Pro $17 por mês, Premium $35 por mês. Taxas por venda: os planos grátis e Starter não permitem vender produtos pagos (só produtos gratuitos); Pro e Premium cobram 0%.`
- cons[3] → `O Starter não pode vender produtos pagos: só compartilha produtos gratuitos, então os $9 por mês não compram nenhuma capacidade de venda (vender começa no Pro com 0%)`
- verdict → `...Se você vende algo, o Pro a $17 por mês com 0% de taxa é o plano que faz sentido; o Starter não pode vender, então não é uma opção para vendedores.`

**ID (`tools-id.json`):**
- overview → `...Menjual produk berbayar membutuhkan Pro atau Premium. Harga diverifikasi 10 Desember 2026 (USD, tagihan bulanan; tagihan tahunan lebih murah): Gratis $0, Starter $9 per bulan, Pro $17 per bulan, Premium $35 per bulan. Biaya per penjualan: paket Free dan Starter tidak bisa menjual produk berbayar (hanya produk gratis); Pro dan Premium 0%.`
- cons[3] → `Starter tidak bisa menjual produk berbayar — hanya membagikan produk gratis, jadi $9 per bulan tidak membeli kemampuan berjualan apa pun (berjualan dimulai dari Pro dengan 0%)`
- verdict → `...Kalau Anda berjualan, Pro $17 per bulan dengan biaya 0% adalah paket yang masuk akal; Starter tidak bisa berjualan sama sekali, jadi bukan pilihan untuk penjual.`

**VI (`tools-vi.json`):**
- overview → `...Muốn bán sản phẩm trả phí cần dùng gói Pro hoặc Premium. Giá đã kiểm tra ngày 10 tháng 12 năm 2026 (USD, tính theo tháng; tính theo năm rẻ hơn): Miễn phí 0 USD, Starter 9 USD/tháng, Pro 17 USD/tháng, Premium 35 USD/tháng. Phí bán hàng: gói Free và Starter không bán được sản phẩm trả phí (chỉ chia sẻ sản phẩm miễn phí); Pro và Premium lấy 0%.`
- cons[3] → `Gói Starter không bán được sản phẩm trả phí — chỉ chia sẻ sản phẩm miễn phí, nên 9 USD/tháng không mua được khả năng bán hàng nào (bán hàng bắt đầu từ Pro với 0%)`
- verdict → `...Nếu bạn bán hàng, gói Pro 17 USD/tháng với phí bán hàng 0% là lựa chọn hợp lý; gói Starter hoàn toàn không bán được nên không phải lựa chọn cho người bán.`

**TH (`tools-th.json`):**
- overview → `...หากต้องการขายสินค้าแบบเสียเงินต้องใช้แพ็กเกจ Pro หรือ Premium ตรวจสอบราคาแล้ววันที่ 10 ธันวาคม 2026 (ดอลลาร์สหรัฐ คิดรายเดือน จ่ายรายปีถูกกว่า): ฟรี 0 ดอลลาร์สหรัฐ, Starter 9 ดอลลาร์สหรัฐ/เดือน, Pro 17 ดอลลาร์สหรัฐ/เดือน, Premium 35 ดอลลาร์สหรัฐ/เดือน ค่าธรรมเนียมการขาย: แพ็กเกจ Free และ Starter ขายสินค้าแบบเสียเงินไม่ได้ (แชร์ได้เฉพาะสินค้าฟรี) ส่วน Pro และ Premium หัก 0%`
- cons[3] → `แพ็กเกจ Starter ขายสินค้าแบบเสียเงินไม่ได้ — แชร์ได้เฉพาะสินค้าฟรีเท่านั้น ดังนั้นค่าบริการ 9 ดอลลาร์สหรัฐ/เดือนจึงไม่ได้ซื้อความสามารถในการขายใด ๆ (การขายจะเริ่มที่ Pro ด้วยค่าธรรมเนียม 0%)`
- verdict → `...หากคุณขายสินค้า แพ็กเกจ Pro 17 ดอลลาร์สหรัฐ/เดือนที่หักค่าธรรมเนียมการขาย 0% เป็นตัวเลือกที่สมเหตุสมผล ส่วนแพ็กเกจ Starter ขายไม่ได้เลย จึงไม่ใช่ตัวเลือกสำหรับผู้ขาย`

**JA (`tools-ja.json`):**
- overview → `...有料商品の販売にはProまたはPremiumが必要です。料金は2026年12月10日確認済み（米ドル、月払い。年払いのほうが安くなります）：無料0ドル、Starter月額9ドル、Pro月額17ドル、Premium月額35ドル。販売手数料：無料プランとStarterプランでは有料商品を販売できません（無料商品の共有のみ）。ProとPremiumは0%です。`
- cons[3] → `Starterプランでは有料商品を販売できません。無料商品の共有しかできないため、月額9ドルでは販売機能は得られません（販売はProの0%から始まります）`
- verdict → `...何か販売するなら、販売手数料0%の月額17ドルProが賢い選択です。Starterはまったく販売できないので、販売者にとって選択肢にはなりません。`

**AR (`tools-ar.json`):**
- overview → `...يتطلب بيع المنتجات المدفوعة خطة Pro أو Premium. تم التحقق من الأسعار في 10 ديسمبر 2026 (بالدولار الأمريكي، مع الفوترة الشهرية؛ والفوترة السنوية أرخص): المجانية 0 دولار، وStarter 9 دولارات شهريًا، وPro 17 دولارًا شهريًا، وPremium 35 دولارًا شهريًا. رسوم البيع: لا يمكن بيع المنتجات المدفوعة في خطتي Free وStarter (مشاركة المنتجات المجانية فقط)؛ وPro وPremium تأخذان 0%.`
- cons[3] → `لا يمكن لخطة Starter بيع المنتجات المدفوعة — فهي تشارك المنتجات المجانية فقط، لذا فإن 9 دولارات شهريًا لا تشتري أي قدرة على البيع (يبدأ البيع من Pro برسوم 0%)`
- verdict → `...وإذا كنت تبيع أي شيء، فإن خطة Pro بسعر 17 دولارًا شهريًا مع رسوم بيع 0% هي الخطة المنطقية؛ أما Starter فلا يمكنها البيع إطلاقًا، لذا فهي ليست خيارًا للبائعين.`

**TR (`tools-tr.json`):**
- overview → `...Ücretli ürün satmak için Pro veya Premium gerekir. Fiyatlar 10 Aralık 2026'da kontrol edildi (ABD doları, aylık faturalandırma; yıllık faturalandırma daha ucuzdur): Ücretsiz 0 $, Starter 9 $/ay, Pro 17 $/ay, Premium 35 $/ay. Satıcı ücretleri: Free ve Starter planlarıyla ücretli ürün satılamaz (yalnızca ücretsiz ürünler paylaşılabilir); Pro ve Premium %0 alır.`
- cons[3] → `Starter ücretli ürün satamaz — yalnızca ücretsiz ürünleri paylaşır, bu yüzden aylık 9 $, hiçbir satış yeteneği satın almaz (satış Pro'da %0 ile başlar)`
- verdict → `...Satış yapıyorsanız, %0 satıcı ücretiyle 17 $/aylık Pro mantıklı plandır; Starter hiç satış yapamaz, bu yüzden satıcılar için bir seçenek değildir.`

## E. `src/content/comparisons/how-much-does-linktree-take.md` — 11 chỗ

| Dòng | Gốc | Sửa thành |
|---|---|---|
| L3 (frontmatter description) | `Linktree Starter takes 9% + $9/month; Pro and Premium take 0%. Worked examples at $100, $500 and $1,000 a month. Fees checked 24 Nov 2026.` | `Linktree Free and Starter cannot sell paid products; Pro and Premium take 0%. Worked examples at $100, $500 and $1,000 a month. Fees checked 10 Dec 2026.` |
| L9 | `Pricing checked: 2026-11-24` | `Pricing checked: 2026-12-10` |
| L19 (Short answer) | `Starter takes **9% of every sale plus $9/month**.` | `Starter cannot sell paid products at all — like Free, it can only share free products.` |
| L26 (bảng phí, dòng Starter) | `\| Starter \| $9/month \| $7/month \| 9% \|` | `\| Starter \| $9/month \| $7/month \| Cannot sell paid products (free products only) \|` |
| L45 (bảng $100, dòng Starter) | `\| Starter \| $9.00 + $9.00 = $18.00 \| $22.10 \| $77.90 \|` | Xóa dòng Starter. |
| L54 (bảng $500, dòng Starter) | `\| Starter \| $9.00 + $45.00 = $54.00 \| $74.50 \| $425.50 \|` | Xóa dòng Starter. |
| L58 (alt ảnh biểu đồ) | `...Linktree Pro $462.50, Linktree Premium $444.50, Linktree Starter $425.50` | `...Linktree Pro $462.50, Linktree Premium $444.50` (và dựng lại SVG, mục H). |
| L65 (bảng $1,000, dòng Starter) | `\| Starter \| $9.00 + $90.00 = $99.00 \| $140.00 \| $860.00 \|` | Xóa dòng Starter. |
| L69–L71 (mục "When does Pro become cheaper than Starter?") | Toàn bộ mục so sánh break-even $89/$78 giữa Starter và Pro. | XÓA cả mục. Thay bằng 1 câu dưới bảng phí: `Starter cannot sell paid products at any sales volume, so there is no break-even point against Pro — Pro ($17/month, 0%) is the cheapest Linktree plan that can sell.` |
| L87 (FAQ) | `To sell anything you need Starter or higher.` | `To sell anything you need Pro or higher (Pro $17/month or Premium $35/month, both 0%). Free and Starter can only share free products.` |
| L95 (FAQ annual billing) | `$7/month Starter, $14/month Pro, $30/month Premium when billed yearly. The 9% / 0% seller fees are the same.` | `$7/month Starter, $14/month Pro, $30/month Premium when billed yearly. Seller fees: Pro and Premium take 0%; Free and Starter cannot sell paid products.` |

## F. `src/content/comparisons/linktree-vs-later-vs-beacons.md` — 5 chỗ

| Dòng | Gốc | Sửa thành |
|---|---|---|
| L23 (bảng giá, dòng Linktree) | `Starter $9; Pro $17; Premium $35 (annual: $7 / $14 / $30)` \| `Starter 9%; Pro 0%; Premium 0%` | `Starter $9 (cannot sell); Pro $17; Premium $35 (annual: $7 / $14 / $30)` \| `Starter cannot sell paid products; Pro 0%; Premium 0%` |
| L43 (bảng platform cost) | Cột `Linktree Starter` với $18.00 / $54.00 / $99.00 | Xóa toàn bộ cột Linktree Starter. |
| L53 (break-even) | `**Linktree Starter vs Linktree Pro:** 0.09 × S = 8 → S = **$88.89/month ≈ $89**.` | Xóa dòng này. |
| L64 (bảng keeps $500) | `\| Linktree Starter \| $54.00 \| $425.50 \|` | Xóa dòng này. |
| L68 (alt ảnh biểu đồ) | `...Beacons Free $434.50, Linktree Starter $425.50` | `...Beacons Free $434.50` (và dựng lại SVG, mục H). |

## G. `src/content/comparisons/linktree-vs-beacons-for-etsy-sellers.md` — 9 chỗ

| Dòng | Gốc | Sửa thành |
|---|---|---|
| L13 (intro) | `...the same 9% seller fee as Linktree's cheapest selling tier.` | Viết lại câu: `If you sell under ~$189/month, Beacons Free keeps the most of your sale: $0 plan fee and a 9% seller fee. Above ~$189/month, Linktree Pro ($17/month, 0% seller fee) keeps the most.` (Linktree's cheapest plan that can sell is Pro.) |
| L24 (break-even) | `**Linktree Starter vs Linktree Pro:** $9 + 9% vs $17 + 0%. Break-even: 0.09 × S = 8 → S = **$88.89/month ≈ $89**. Above ~$89/month, Pro beats Starter.` | Xóa dòng này. |
| L25 (break-even) | `**Linktree Starter vs Beacons Free:** same 9% seller fee, but Starter adds a $9/month plan fee — Beacons Free is **$9/month cheaper at every sales level**.` | Xóa dòng này. |
| L33 (bảng phí) | `Starter $9; Pro $17; Premium $35 (annual: $7 / $14 / $30)` | `Starter $9 (cannot sell); Pro $17; Premium $35 (annual: $7 / $14 / $30)` |
| L34 (bảng phí) | `Starter 9%; Pro 0%; Premium 0%` | `Starter cannot sell paid products; Pro 0%; Premium 0%` |
| L55 (bảng $500) | `\| Linktree Starter \| $9 + $45.00 \| $425.50 \|` | Xóa dòng này. |
| L59 (alt ảnh biểu đồ) | `...Beacons Free $434.50, Linktree Starter $425.50, Beacons Creator $424.50` | `...Beacons Free $434.50, Beacons Creator $424.50` (và dựng lại SVG, mục H). |
| L61 (ví dụ $100) | `Beacons Free keeps **$86.90**; Linktree Starter keeps $77.90; Linktree Pro keeps $78.90.` | `Beacons Free keeps **$86.90**; Linktree Pro keeps $78.90.` |
| L70 (FAQ "Does Linktree take a %?") | `Starter takes 9% per sale on top of the $9/month plan. Pro and Premium take 0% — you pay only the plan fee plus payment processing. Free takes 0% because it cannot sell paid products.` | `Free and Starter cannot sell paid products, so they take nothing — they can only share free products. Pro and Premium take 0% — you pay only the plan fee plus payment processing.` |

## H. Biểu đồ SVG `public/images/comparisons/*.svg` — 5 file, dựng lại (không sửa tay từng dòng)

Các file này vẽ cột "Linktree Starter" ($425.50 / $430.00) — cần dựng lại KHÔNG có cột đó, cập nhật `aria-label`, xóa nhãn `<text>Linktree Starter</text>` và cột tương ứng. Giữ nguyên các cột "Later Starter" (Later Starter là gói bán được thật). **Không tìm thấy script sinh biểu đồ trong `scripts/`** (grep `keeps-500` trong `scripts/` không có kết quả) — cần dựng lại bằng tay hoặc viết script mới (việc bên code).

| File | Cột cần xóa | `aria-label` sau khi sửa |
|---|---|---|
| `linktree-vs-later-vs-beacons-keeps-500.svg` | Linktree Starter $425.50 | `Bar chart: amount kept at $500/month in sales — Linktree Pro $462.50, Later Starter $454.50, Beacons Creator Plus $449.50, Beacons Free $434.50` |
| `linktree-vs-beacons-for-etsy-sellers-keeps-500.svg` | Linktree Starter $425.50 | `Bar chart: amount kept at $500/month in sales — Linktree Pro $462.50, Beacons Creator Plus $449.50, Linktree Premium $444.50, Beacons Free $434.50, Beacons Creator $424.50` |
| `link-in-bio-for-etsy-sellers-keeps-500.svg` | Linktree Starter $425.50 | `Bar chart: amount kept at $500/month in sales — Linktree Pro $462.50, Later Starter $454.50, Stan Creator $450.50, Beacons Creator Plus $449.50, Beacons Free $434.50` |
| `link-in-bio-for-coaches-keeps-500.svg` | Linktree Starter $430.00 | `Bar chart: amount kept at $500/month in sales — Linktree Pro $467.00, Stan Creator $455.00, Beacons Creator Plus $454.00, Beacons Free $439.00` |
| `how-much-does-linktree-take-keeps-500.svg` | Linktree Starter $425.50 | `Bar chart: amount kept at $500/month in sales — Linktree Pro $462.50, Linktree Premium $444.50` |

Lưu ý: 2 file `link-in-bio-for-etsy-sellers-keeps-500.svg` và `link-in-bio-for-coaches-keeps-500.svg` được nhúng từ FAQ của hub EN (mục A2/A3) — sửa FAQ và dựng lại SVG phải đi cùng nhau.

## I. `src/data/generated/tools-enriched.json` — 19 dòng, TỰ HẾT (không sửa tay)

File generated, mirror đúng 3 field Linktree của `tools.json` (overview L7998, cons L8010, verdict L8027) + 16 dòng tên gói "Starter" của công cụ khác (OK). Sửa `tools.json` rồi chạy lại `scripts/merge-data.mjs` (hoặc build lại) là xong.

---

## ĐÃ ĐÚNG — không cần sửa (81 dòng)

**Máy tính phí — đã sửa xong, KHÔNG cần động (12 file, 12 dòng):** cả 12 trang máy tính (`tools/link-in-bio-fee-calculator.astro` + 11 bản dịch) chỉ còn đúng 1 dòng nhắc Starter là ghi chú Oct 2026 ("Free and Starter plans cannot sell paid products, so they are not in the comparison") — đúng Model A. **Đã xác minh bảng so sánh trong máy tính không còn dòng Starter:** `src/data/link-in-bio-fees.mjs` chỉ có Pro/Premium cho Linktree (comment đầu file cũng ghi đúng: "Free $0 and Starter $9/mo cannot sell paid products (Oct 2026 pricing update)", `VERIFIED_ON = '2026-12-10'`). Các câu "9%" còn lại trong trang máy tính đều là câu chung về Beacons Free 9% ("a free plan with a 9% platform fee can cost more than a paid plan with 0%") — đúng, không sửa.

**`src/data/tools.json` — 16 dòng OK:** toàn bộ là tên gói "Starter" của công cụ KHÁC (không phải Linktree): Copy.ai Starter $36, Synthesia Starter $29, Bettermode Starter $49, Ghost Starter $9, HubSpot Starter, Brevo Starter $25, RedTrack Starter $69, Voluum Starter $37, Rebrandly Starter $13, ThriveCart Starter $18, gói Starter $9.99 của công cụ AI-detection, và tier "Starter" trong pricingBreakdown của chính công cụ đó.

**`src/data/tools-<lang>.json` — 11 dòng OK:** `bestFor[1]` mỗi file ("Pro at 0% beats the free/9% options", mốc $189) — không khẳng định Starter bán được; mốc $189 vẫn đúng (Beacons Free 9% vs Linktree Pro).

**`src/data/best-pages.json` — 1 dòng OK:** `[21].faqs[2].a` nhắc "Later ... its Starter plan is $25 a month" — gói của Later, đúng.

**3 bài comparison — các dòng OK:** caption ảnh chụp bảng giá Linktree (`linktree-pricing.jpg`, alt chỉ liệt kê giá $7/$9/$14/$17/$30/$35 — giá vẫn đúng; ảnh chụp 24/11/2026, sau đợt đổi phí tháng 10 nên bảng trong ảnh là bảng mới) và mọi câu nhắc "Later Starter" ($25/tháng, gói bán được thật) trong bài `linktree-vs-later-vs-beacons.md` — tổng 12 dòng OK trong 3 bài.

**Review công cụ khác — 14 dòng OK:** `synthesia-review.md` (4), `hyperwrite-review.md` (4), `awario-review.md` (3), `gummysearch-review.md` (1), `arcads-review.md` (1, mục "Starter Plans" là gói của Arcads), `best-meeting-ai-tools.md` (1) — tất cả là tên gói của chính công cụ được review.

**Không phải nội dung live (không cần sửa):** `scripts/enrich-g3x-batch2/3/4/5.mjs` (12 dòng — script enrichment một lần, chứa overview các công cụ khác); `drafts/archived/` (8 dòng — bản nháp lưu trữ: synthesia 4, awario 3, GummySearch 1); `docs/GROWTH_ROADMAP.md`, `docs/DATA_ENRICHMENT_TIER2.md`, `README.md` (3 dòng — tài liệu nội bộ / tiêu đề template "Astro Starter Kit").

**Đã kiểm tra thêm và sạch:** không có "Starter" trong `astro.config.mjs`, `robots.txt`, sitemap; bài `beacons-vs-stan-store-for-course-creators.md` không nhắc Starter (biểu đồ của nó không có Linktree Starter); các template hub (`.astro` trong `src/pages/`) không hardcode Starter — nội dung hub lấy từ `best-pages.json`/`tools.json` (đã liệt kê ở mục A–D).

---

## Ghi chú cho luồng duyệt

1. **Thứ tự sửa gợi ý:** `tools.json` (+ `tools-<lang>.json`) trước — vì hub và trang review lấy nội dung từ đó; rồi `best-pages.json` (+ 11 bản dịch); rồi 3 bài comparison; cuối cùng dựng lại 5 SVG và chạy lại `merge-data.mjs` để `tools-enriched.json` đồng bộ.
2. **Con số giữ lại sau khi sửa vẫn đúng:** Pro $462.50 ($500, 20 đơn $25), Pro $467.00 (5 đơn $100, coaches), Premium $444.50, Beacons Free $434.50/$439.00, Later Starter $454.50, Stan Creator $450.50/$455.00, Beacons Creator Plus $449.50/$454.00 — các mốc break-even còn lại vẫn đúng: Beacons Free vs Linktree Pro $189, Beacons Free vs Later Starter $278, Beacons Free vs Beacons Plus $333, Beacons Free vs Stan Creator $322. Chỉ các mốc liên quan Starter ($89 Starter vs Pro, $78 annual) bị xóa vì không còn ý nghĩa.
3. **Câu "Pricing checked: 2026-11-24"** trong 3 bài comparison và các file dữ liệu nên đổi ngày thành 2026-12-10 khi sửa (đã ghi trong từng mục).
4. **Bản dịch là best-effort** (đặc biệt TH/JA/AR/TR) — cần người soát lại trước khi đăng. Nếu luồng duyệt muốn chắc, có thể duyệt EN trước rồi mới áp bản dịch (giống cách làm 2 bản nháp Photographers/Musicians).
5. **Chưa sửa gì trong repo** — worktree quét còn nguyên trạng thái sạch tại `af94525`; chưa đẩy nhánh nào.
