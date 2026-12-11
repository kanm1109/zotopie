# Câu sửa hub link-in-bio: FAQ "cheapest for selling", ngày kiểm phí, câu Stan custom domain, mốc $320 — 11/12/2026

**Trạng thái:** ĐÃ DUYỆT 11/12/2026 — (a), (b), (d) duyệt nguyên bản; (c) theo đọc trực tiếp help.stan.store ngày 11/12/2026 (xem mục (c)). Bên code áp tuần sau.
**Worktree quét:** `~/workspace/zotopie-hub-faq-stan-2026-12-11`, từ `origin/main` commit `3ec2471` ("Merge fix/zotopie-starter-content"), trạng thái sạch.
**Phạm vi:** hub EN `src/data/best-pages.json` + 11 bản dịch `src/data/best-pages-<lang>.json` (ar, de, es, fr, id, it, ja, pt-br, th, tr, vi); entry Stan trong `src/data/tools.json` + 11 bản dịch `src/data/tools-<lang>.json`; file generated `src/data/generated/tools-enriched.json` (tự hết khi build lại, không sửa tay).
**Bản dịch là best-effort** (bám sát cấu trúc câu gốc) — cần người soát lại trước khi đăng. Nếu luồng duyệt muốn chắc, duyệt EN trước rồi mới áp bản dịch.

## Căn cứ chung (dùng cho cả 4 mục)

**Ngưỡng break-even (tính lại, khớp số liệu trang đã đúng):**
- Beacons Free (9%, $0/tháng) vs Linktree Pro ($17/tháng, 0%): 0,09 × S = 17 → S = **$188,89 ≈ $189/tháng**.
- Beacons Free vs Stan Creator ($29/tháng, 0%): 0,09 × S = 29 → S = **$322,22 ≈ $322/tháng**.
- Beacons Free vs Beacons Creator Plus ($30/tháng, 0%): 0,09 × S = 30 → S = **$333,33 ≈ $333/tháng** (đã đúng trong bài Photographers).
- Đối chiếu: trang Etsy `[21]` dùng $189 (đúng), trang Coaches `[22]` dùng $322 (đúng), bài `beacons-vs-stan-store-for-course-creators.md` ghi rõ "0.09 × S = 29 → S = $322.22/month ≈ $322" (đúng). Chỉ FAQ hub `[11].faqs[0]` và entry Stan trong `tools.json` là sai mốc.

**Ngày kiểm phí mới nhất = 10 December 2026.** Căn cứ trong repo:
- `review/zotopie-starter-fix-2026-12-10.md` (bản đã DUYỆT 10/12): mọi câu sửa đều đổi ngày kiểm thành "Prices checked 10 December 2026" / "Fees checked 10 Dec 2026" (mục A1, E-L3, E-L9…).
- 2 bài comparison đã áp xong trong worktree này: `how-much-does-linktree-take.md` L3 "Fees checked 10 Dec 2026", `linktree-vs-later-vs-beacons.md` L3 "Fees checked 10 Dec 2026".
- `src/data/link-in-bio-fees.mjs`: `VERIFIED_ON = '2026-12-10'`.
- Ghi chú 3 trong file review: "Câu 'Pricing checked: 2026-11-24' trong 3 bài comparison và các file dữ liệu nên đổi ngày thành 2026-12-10 khi sửa."

**Câu Stan custom domain — XÁC MINH ĐƯỢC, KHÔNG BỎ.** Xem chi tiết mục (c).

---

## (a) FAQ hub "Which link-in-bio tool is cheapest for selling?" — viết lại đáp án

**Vị trí:** EN `src/data/best-pages.json` `[11].faqs[0]` (slug `link-in-bio-tools`); 11 bản dịch `src/data/best-pages-<lang>.json` `[0].faqs[0]`. Chỉ thay câu trả lời (`.a`), giữ nguyên câu hỏi (`.q`).

**Lỗi của đáp án hiện tại:** lấy $320 làm ngưỡng chung cho cả Stan Creator lẫn Linktree Pro ("Below about $320/month … Above that, a flat 0% plan wins: Stan Store at $29/month or Linktree Pro at $17/month"). Sai 2 chỗ: (1) ngưỡng đúng của Linktree Pro là ~$189, không phải $320; (2) Stan Creator ($29) và Linktree Pro ($17) cùng phí 0% nhưng gói tháng khác nhau — trên ~$189 Linktree Pro đã rẻ hơn Stan Creator, nên không thể gộp chung "above $320 thì 0% thắng".

### EN — `best-pages.json` `[11].faqs[0].a`

- **Gốc:** `It depends on your monthly sales. Below about $320/month, Beacons' free plan (9% fee, $0 subscription) is cheapest because you only pay when you sell. Above that, a flat 0% plan wins: Stan Store at $29/month or Linktree Pro at $17/month with 0% seller fees. Run your numbers in our fee calculator.`
- **Sửa thành:** `It depends on your monthly sales. Below about $189/month, Beacons' free plan (9% fee, $0 subscription) is cheapest because you only pay when you sell. Above about $189/month, Linktree Pro ($17/month, 0% seller fee) keeps the most. Stan Creator ($29/month, 0%) beats Beacons Free from about $322/month in sales, but it never beats Linktree Pro on price — the same 0% fee with a higher monthly plan. Run your numbers in our fee calculator.`

### ES — `best-pages-es.json` `[0].faqs[0].a`

- **Gốc:** `Depende de tus ventas mensuales. Por debajo de unos $320 al mes, el plan gratuito de Beacons (comisión del 9%, suscripción de $0) es el más barato porque solo pagas cuando vendes. Por encima de eso, gana un plan fijo con 0%: Stan Store a $29 al mes o Linktree Pro a $17 al mes con 0% de comisión por venta. Calcula tus números en nuestra calculadora de comisiones.`
- **Sửa thành:** `Depende de tus ventas mensuales. Por debajo de unos $189 al mes, el plan gratuito de Beacons (comisión del 9%, suscripción de $0) es el más barato porque solo pagas cuando vendes. Por encima de unos $189 al mes, Linktree Pro ($17 al mes, 0% de comisión por venta) es el que más te deja. Stan Creator ($29 al mes, 0%) supera al plan gratuito de Beacons a partir de unos $322 al mes en ventas, pero nunca supera a Linktree Pro en precio: la misma comisión del 0% con un plan mensual más caro. Calcula tus números en nuestra calculadora de comisiones.`

### FR — `best-pages-fr.json` `[0].faqs[0].a`

- **Gốc:** `Cela dépend de vos ventes mensuelles. En dessous d'environ 320 $ par mois, l'offre gratuite de Beacons (commission de 9 %, abonnement à 0 $) est la moins chère, car vous ne payez que lorsque vous vendez. Au-delà, les forfaits fixes à 0 % de commission l'emportent : Stan Store à 29 $ par mois ou Linktree Pro à 17 $ par mois avec 0 % de commission sur les ventes. Calculez vos chiffres avec notre calculateur de frais.`
- **Sửa thành:** `Cela dépend de vos ventes mensuelles. En dessous d'environ 189 $ par mois, l'offre gratuite de Beacons (commission de 9 %, abonnement à 0 $) est la moins chère, car vous ne payez que lorsque vous vendez. Au-delà d'environ 189 $ par mois, Linktree Pro (17 $ par mois, 0 % de commission sur les ventes) vous fait garder le plus. Stan Creator (29 $ par mois, 0 %) dépasse l'offre gratuite de Beacons à partir d'environ 322 $ de ventes par mois, mais il ne bat jamais Linktree Pro sur le prix : la même commission de 0 % avec un forfait mensuel plus cher. Calculez vos chiffres avec notre calculateur de frais.`

### DE — `best-pages-de.json` `[0].faqs[0].a`

- **Gốc:** `Das hängt von Ihren monatlichen Verkäufen ab. Unter etwa 320 $ im Monat ist der kostenlose Tarif von Beacons (9 % Gebühr, 0 $ Abo) am günstigsten, weil Sie nur zahlen, wenn Sie verkaufen. Darüber gewinnt ein fester Tarif mit 0 %: Stan Store für 29 $ im Monat oder Linktree Pro für 17 $ im Monat mit 0 % Verkaufsgebühr. Rechnen Sie Ihre Zahlen mit unserem Gebührenrechner durch.`
- **Sửa thành:** `Das hängt von Ihren monatlichen Verkäufen ab. Unter etwa 189 $ im Monat ist der kostenlose Tarif von Beacons (9 % Gebühr, 0 $ Abo) am günstigsten, weil Sie nur zahlen, wenn Sie verkaufen. Über etwa 189 $ im Monat behält Linktree Pro (17 $ im Monat, 0 % Verkaufsgebühr) am meisten. Stan Creator (29 $ im Monat, 0 %) schlägt den kostenlosen Tarif von Beacons ab etwa 322 $ Umsatz im Monat, schlägt aber Linktree Pro beim Preis nie — dieselbe 0-%-Gebühr bei einem teureren Monatstarif. Rechnen Sie Ihre Zahlen mit unserem Gebührenrechner durch.`

### IT — `best-pages-it.json` `[0].faqs[0].a`

- **Gốc:** `Dipende dalle tue vendite mensili. Sotto i circa 320 $/mese, il piano gratuito di Beacons (commissione del 9%, abbonamento di 0 $) è il più economico perché paghi solo quando vendi. Sopra quella soglia vince un piano fisso allo 0%: Stan Store a 29 $/mese o Linktree Pro a 17 $/mese con commissioni di vendita dello 0%. Fai i tuoi conti con il nostro calcolatore delle commissioni.`
- **Sửa thành:** `Dipende dalle tue vendite mensili. Sotto i circa 189 $/mese, il piano gratuito di Beacons (commissione del 9%, abbonamento di 0 $) è il più economico perché paghi solo quando vendi. Sopra i circa 189 $/mese, Linktree Pro (17 $/mese, commissioni di vendita dello 0%) ti lascia di più. Stan Creator (29 $/mese, 0%) supera il piano gratuito di Beacons a partire da circa 322 $/mese di vendite, ma non batte mai Linktree Pro sul prezzo: la stessa commissione dello 0% con un piano mensile più caro. Fai i tuoi conti con il nostro calcolatore delle commissioni.`

### PT-BR — `best-pages-pt-br.json` `[0].faqs[0].a`

- **Gốc:** `Depende das suas vendas mensais. Abaixo de cerca de $320 por mês, o plano grátis do Beacons (taxa de 9%, assinatura de $0) é o mais barato, porque você só paga quando vende. Acima disso, vence um plano fixo com 0%: Stan Store a $29 por mês ou Linktree Pro a $17 por mês com 0% de taxa por venda. Calcule os seus números na nossa calculadora de taxas.`
- **Sửa thành:** `Depende das suas vendas mensais. Abaixo de cerca de $189 por mês, o plano grátis do Beacons (taxa de 9%, assinatura de $0) é o mais barato, porque você só paga quando vende. Acima de cerca de $189 por mês, o Linktree Pro ($17 por mês, 0% de taxa por venda) é o que deixa você ficar com mais. O Stan Creator ($29 por mês, 0%) supera o plano grátis do Beacons a partir de cerca de $322 por mês em vendas, mas nunca supera o Linktree Pro no preço: a mesma taxa de 0% com um plano mensal mais caro. Calcule os seus números na nossa calculadora de taxas.`

### ID — `best-pages-id.json` `[0].faqs[0].a`

- **Gốc:** `Tergantung penjualan bulanan Anda. Di bawah sekitar $320 per bulan, paket gratis Beacons (biaya 9%, langganan $0) paling murah karena Anda hanya membayar saat berjualan. Di atas itu, paket tetap dengan biaya 0% yang menang: Stan Store $29 per bulan atau Linktree Pro $17 per bulan dengan biaya penjualan 0%. Hitung angka Anda di kalkulator biaya kami.`
- **Sửa thành:** `Tergantung penjualan bulanan Anda. Di bawah sekitar $189 per bulan, paket gratis Beacons (biaya 9%, langganan $0) paling murah karena Anda hanya membayar saat berjualan. Di atas sekitar $189 per bulan, Linktree Pro ($17 per bulan, biaya penjualan 0%) menyimpan paling banyak. Stan Creator ($29 per bulan, 0%) mengalahkan paket gratis Beacons mulai sekitar $322 penjualan per bulan, tetapi tidak pernah mengalahkan Linktree Pro soal harga — biaya 0% yang sama dengan paket bulanan yang lebih mahal. Hitung angka Anda di kalkulator biaya kami.`

### VI — `best-pages-vi.json` `[0].faqs[0].a`

- **Gốc:** `Tùy vào doanh số hàng tháng của bạn. Dưới khoảng 320 USD/tháng, gói miễn phí của Beacons (phí 9%, không mất phí gói) là rẻ nhất vì bạn chỉ trả khi bán được hàng. Trên mức đó, gói cố định 0% sẽ thắng: Stan Store 29 USD/tháng hoặc Linktree Pro 17 USD/tháng với phí bán hàng 0%. Hãy tính với số liệu của bạn trong máy tính phí của chúng tôi.`
- **Sửa thành:** `Tùy vào doanh số hàng tháng của bạn. Dưới khoảng 189 USD/tháng, gói miễn phí của Beacons (phí 9%, không mất phí gói) là rẻ nhất vì bạn chỉ trả khi bán được hàng. Trên khoảng 189 USD/tháng, Linktree Pro (17 USD/tháng, phí bán hàng 0%) giữ lại nhiều nhất. Stan Creator (29 USD/tháng, 0%) vượt gói miễn phí của Beacons từ khoảng 322 USD/tháng doanh số, nhưng không bao giờ rẻ hơn Linktree Pro — cùng mức phí 0% với gói tháng đắt hơn. Hãy tính với số liệu của bạn trong máy tính phí của chúng tôi.`

### TH — `best-pages-th.json` `[0].faqs[0].a`

- **Gốc:** `ขึ้นอยู่กับยอดขายรายเดือนของคุณ เมื่อยอดขายต่ำกว่าประมาณ 320 ดอลลาร์สหรัฐ/เดือน แพ็กเกจฟรีของ Beacons (ค่าธรรมเนียม 9% ไม่มีค่าบริการแพ็กเกจ) ถูกที่สุด เพราะคุณจ่ายเฉพาะเมื่อขายได้ เมื่อเกินระดับนั้น แพ็กเกจคงที่แบบ 0% จะชนะ: Stan Store 29 ดอลลาร์สหรัฐ/เดือน หรือ Linktree Pro 17 ดอลลาร์สหรัฐ/เดือนที่หักค่าธรรมเนียมการขาย 0% ลองคำนวณด้วยตัวเลขของคุณในเครื่องคิดค่าธรรมเนียมของเรา`
- **Sửa thành:** `ขึ้นอยู่กับยอดขายรายเดือนของคุณ เมื่อยอดขายต่ำกว่าประมาณ 189 ดอลลาร์สหรัฐ/เดือน แพ็กเกจฟรีของ Beacons (ค่าธรรมเนียม 9% ไม่มีค่าบริการแพ็กเกจ) ถูกที่สุด เพราะคุณจ่ายเฉพาะเมื่อขายได้ เมื่อเกินประมาณ 189 ดอลลาร์สหรัฐ/เดือน Linktree Pro (17 ดอลลาร์สหรัฐ/เดือน หักค่าธรรมเนียมการขาย 0%) ช่วยให้คุณได้รับมากที่สุด Stan Creator (29 ดอลลาร์สหรัฐ/เดือน 0%) เริ่มชนะแพ็กเกจฟรีของ Beaconsตั้งแต่ยอดขายประมาณ 322 ดอลลาร์สหรัฐ/เดือน แต่ไม่เคยชนะ Linktree Pro ด้านราคาเลย — ค่าธรรมเนียม 0% เท่ากันแต่แพ็กเกจรายเดือนแพงกว่า ลองคำนวณด้วยตัวเลขของคุณในเครื่องคิดค่าธรรมเนียมของเรา`

### JA — `best-pages-ja.json` `[0].faqs[0].a`

- **Gốc:** `月間売上によって変わります。月約320ドル未満なら、Beaconsの無料プラン（手数料9%、月額0ドル）が最も安いです。売れたときだけ支払うからです。その金額を超えると、定額0%プランが勝ちます：月額29ドルのStan Storeか、月額17ドルのLinktree Pro（販売手数料0%）です。手数料計算機で自分の数字を試してみてください。`
- **Sửa thành:** `月間売上によって変わります。月約189ドル未満なら、Beaconsの無料プラン（手数料9%、月額0ドル）が最も安いです。売れたときだけ支払うからです。月約189ドルを超えると、Linktree Pro（月額17ドル、販売手数料0%）が最も多く残せます。Stan Creator（月額29ドル、0%）は月約322ドルの売上からBeaconsの無料プランを上回りますが、Linktree Proに価格で勝つことはありません。同じ手数料0%で月額が高いからです。手数料計算機で自分の数字を試してみてください。`

### AR — `best-pages-ar.json` `[0].faqs[0].a`

- **Gốc:** `يعتمد ذلك على مبيعاتك الشهرية. دون نحو 320 دولارًا شهريًا، تكون خطة Beacons المجانية (رسوم 9%، اشتراك 0 دولار) هي الأرخص لأنك تدفع فقط عندما تبيع. وفوق ذلك المستوى، تفوز خطة ثابتة برسوم 0%: Stan Store بسعر 29 دولارًا شهريًا أو Linktree Pro بسعر 17 دولارًا شهريًا مع رسوم بيع 0%. جرّب أرقامك في حاسبة الرسوم.`
- **Sửa thành:** `يعتمد ذلك على مبيعاتك الشهرية. دون نحو 189 دولارًا شهريًا، تكون خطة Beacons المجانية (رسوم 9%، اشتراك 0 دولار) هي الأرخص لأنك تدفع فقط عندما تبيع. وفوق نحو 189 دولارًا شهريًا، يحتفظ Linktree Pro (17 دولارًا شهريًا، رسوم بيع 0%) بأكبر قدر. ويتفوق Stan Creator (29 دولارًا شهريًا، 0%) على خطة Beacons المجانية بدءًا من نحو 322 دولارًا شهريًا في المبيعات، لكنه لا يتفوق على Linktree Pro في السعر أبدًا — الرسوم نفسها 0% مع اشتراك شهري أعلى. جرّب أرقامك في حاسبة الرسوم.`

### TR — `best-pages-tr.json` `[0].faqs[0].a`

- **Gốc:** `Aylık satışlarınıza bağlıdır. Yaklaşık 320 $/ay altında, Beacons'ın ücretsiz planı (%9 ücret, 0 $ abonelik) en ucuzudur, çünkü yalnızca satış yaptığınızda ödeme yaparsınız. Bu seviyenin üzerinde sabit %0 plan kazanır: 29 $/aylık Stan Store veya %0 satıcı ücretiyle 17 $/aylık Linktree Pro. Rakamlarınızı ücret hesaplayıcımızda deneyin.`
- **Sửa thành:** `Aylık satışlarınıza bağlıdır. Yaklaşık 189 $/ay altında, Beacons'ın ücretsiz planı (%9 ücret, 0 $ abonelik) en ucuzudur, çünkü yalnızca satış yaptığınızda ödeme yaparsınız. Yaklaşık 189 $/ay üzerinde, Linktree Pro (17 $/ay, %0 satıcı ücreti) en çok bırakanıdır. Stan Creator (29 $/ay, %0), aylık yaklaşık 322 $ satıştan itibaren Beacons'ın ücretsiz planını geçer, ama fiyat konusunda Linktree Pro'yu asla geçemez — aynı %0 ücretle daha pahalı bir aylık plan. Rakamlarınızı ücret hesaplayıcımızda deneyin.`

---

## (b) Mô tả hub "Fees checked 24 Nov 2026" → ngày kiểm mới nhất (10 Dec 2026)

**Ngày mới: 10 December 2026** (căn cứ ở "Căn cứ chung" trên). Chỉ đổi cụm ngày, giữ nguyên phần còn lại của câu.

### B1. Mô tả hub — EN + 11 bản dịch (`[11].metaDesc` / `[0].metaDesc`)

| File | Gốc (chỉ cụm ngày) | Sửa thành (chỉ cụm ngày) |
|---|---|---|
| `best-pages.json` `[11].metaDesc` | `Fees checked 24 Nov 2026.` | `Fees checked 10 Dec 2026.` |
| `best-pages-es.json` | `Precios verificados el 24 nov 2026.` | `Precios verificados el 10 dic 2026.` |
| `best-pages-fr.json` | `Prix vérifiés le 24 nov. 2026.` | `Prix vérifiés le 10 déc. 2026.` |
| `best-pages-de.json` | `Preise geprüft am 24. Nov. 2026.` | `Preise geprüft am 10. Dez. 2026.` |
| `best-pages-it.json` | `Commissioni verificate il 24 novembre 2026.` | `Commissioni verificate il 10 dicembre 2026.` |
| `best-pages-pt-br.json` | `Preços verificados em 24 nov 2026.` | `Preços verificados em 10 dez 2026.` |
| `best-pages-id.json` | `Harga diverifikasi 24 Nov 2026.` | `Harga diverifikasi 10 Des 2026.` |
| `best-pages-vi.json` | `Giá đã kiểm tra 24/11/2026.` | `Giá đã kiểm tra 10/12/2026.` |
| `best-pages-th.json` | `ตรวจสอบราคาแล้ว 24/11/2026` | `ตรวจสอบราคาแล้ว 10/12/2026` |
| `best-pages-ja.json` | `料金は2026年11月24日確認済み。` | `料金は2026年12月10日確認済み。` |
| `best-pages-ar.json` | `تم التحقق من الرسوم في 24 نوفمبر 2026.` | `تم التحقق من الرسوم في 10 ديسمبر 2026.` |
| `best-pages-tr.json` | `24 Kasım 2026'da kontrol edildi.` | `10 Aralık 2026'da kontrol edildi.` |

### B2. Cùng file `best-pages.json` — trang Etsy `[21]` và Coaches `[22]` (cùng ngày kiểm cũ, cùng đợt sửa)

| Vị trí | Gốc (chỉ cụm ngày) | Sửa thành (chỉ cụm ngày) |
|---|---|---|
| `[21].metaDesc` (Etsy) | `Fees checked 24 Nov 2026.` | `Fees checked 10 Dec 2026.` |
| `[21].intro` (đuôi câu) | `…every fee on this page was checked on 24 November 2026; use the fee calculator…` | `…every fee on this page was checked on 10 December 2026; use the fee calculator…` |
| `[21].faqs[1].a` (đuôi câu, danh sách "keeps $500") | `…Fees checked 24 November 2026.` | `…Fees checked 10 December 2026.` |
| `[22].metaDesc` (Coaches) | `Fees checked 24 Nov 2026.` | `Fees checked 10 Dec 2026.` |
| `[22].intro` (đuôi câu) | `…every fee on this page was checked on 24 November 2026; use the fee calculator…` | `…every fee on this page was checked on 10 December 2026; use the fee calculator…` |
| `[22].faqs[1].a` (đuôi câu, danh sách "keeps $500") | `…Fees checked 24 November 2026.` | `…Fees checked 10 December 2026.` |

### B3. Phát hiện thêm cùng đợt — overview Beacons + Stan trong `tools.json` và 11 bản dịch (cùng ngày kiểm cũ 24 Nov 2026)

Chỉ đổi cụm ngày trong câu "Prices checked …", giữ nguyên phần còn lại của overview. (Không đổi `updatedDate` / `addedDate` "2026-11-24" — đó là ngày ghi hồ sơ, không phải ngày kiểm phí. Không đổi câu "lnk.bio's pricing page returned a 404 on 24 November 2026" trong `[21].faqs[2].a` — đó là sự kiện lịch sử.)

| File / entry | Gốc (chỉ cụm ngày) | Sửa thành (chỉ cụm ngày) |
|---|---|---|
| `tools.json` — Beacons `.overview`, Stan `.overview` | `Prices checked 24 November 2026` | `Prices checked 10 December 2026` |
| `tools-es.json` — Beacons, Stan | `Precios verificados el 24 de noviembre de 2026` | `Precios verificados el 10 de diciembre de 2026` |
| `tools-fr.json` — Beacons, Stan | `Prix vérifiés le 24 novembre 2026` | `Prix vérifiés le 10 décembre 2026` |
| `tools-de.json` — Beacons, Stan | `Preise geprüft am 24. November 2026` | `Preise geprüft am 10. Dezember 2026` |
| `tools-it.json` — Beacons, Stan | `Prezzi verificati il 24 novembre 2026` | `Prezzi verificati il 10 dicembre 2026` |
| `tools-pt-br.json` — Beacons, Stan | `Preços verificados em 24 de novembro de 2026` | `Preços verificados em 10 de dezembro de 2026` |
| `tools-id.json` — Beacons, Stan | `Harga diverifikasi 24 November 2026` | `Harga diverifikasi 10 Desember 2026` |
| `tools-vi.json` — Beacons, Stan | `Giá đã kiểm tra ngày 24 tháng 11 năm 2026` | `Giá đã kiểm tra ngày 10 tháng 12 năm 2026` |
| `tools-th.json` — Beacons, Stan | `ตรวจสอบราคาแล้ววันที่ 24 พฤศจิกายน 2026` | `ตรวจสอบราคาแล้ววันที่ 10 ธันวาคม 2026` |
| `tools-ja.json` — Beacons, Stan | `料金は2026年11月24日確認済み` | `料金は2026年12月10日確認済み` |
| `tools-ar.json` — Beacons, Stan | `تم التحقق من الأسعار في 24 نوفمبر 2026` | `تم التحقق من الأسعار في 10 ديسمبر 2026` |
| `tools-tr.json` — Beacons, Stan | `Fiyatlar 24 Kasım 2026'da kontrol edildi` | `Fiyatlar 10 Aralık 2026'da kontrol edildi` |

---

## (c) Câu Stan custom domain — ĐÃ ĐỌC TRỰC TIẾP help.stan.store 11/12/2026; giữ câu, bỏ đuôi "not yet released"

**Vị trí:** EN `src/data/tools.json` — entry Stan Store (`slug: stan-store`), `cons[1]`; 11 bản dịch `src/data/tools-<lang>.json` — entry Stan Store, `cons[1]` (cùng câu, bản dịch). Mirror: `src/data/generated/tools-enriched.json` L8117 — file generated, tự hết khi sửa `tools.json` và chạy lại `scripts/merge-data.mjs` (không sửa tay).

**Kết quả xác minh — ĐỌC TRỰC TIẾP help.stan.store ngày 11/12/2026 (bản cuối):** Trang so sánh gói https://help.stan.store/article/31-creator-vs-creator-pro (tiêu đề "Creator vs. Creator Pro vs. Creator Max", "Last updated on November 27, 2026") liệt kê 3 gói: Creator $29/tháng ($300/năm), Creator Pro $99/tháng ($948/năm), Creator Max $299/tháng ($3.000/năm). Mục Creator Max liệt kê "Custom Domains" và "Admin Seats" dưới "Currently available". **Không tìm thấy cụm "not yet released to all creators" (hay tương tự) trên trang** — tìm từ "released" không có kết quả. Vì vậy đuôi "— not yet released to all creators" trong bản sửa nháp (lấy từ nguồn thứ cấp More.you) ĐƯỢC BỎ ở cả 12 ngôn ngữ. Các nguồn thứ cấp (InBio 28/11, PlugAndPay 04/12) chỉ dùng để đối chiếu giá $299 và custom domain — đã khớp với trang chính thức. Trang giá cũ stan.store/pricing hiện trả 404 — nguồn chính thức hiện tại là bản so sánh gói trong trung tâm trợ giúp.

**Lỗi của câu gốc:** (1) "reportedly" — giờ đã xác minh được từ nguồn chính thức, không còn là "nghe nói"; (2) "not listed on the pricing page" — gây hiểu lầm: gói này CÓ trong bản so sánh gói của trung tâm trợ giúp (cập nhật 27/11/2026), chỉ là trang giá cũ không còn hiển thị.

### EN — `tools.json`, Stan `cons[1]`

- **Gốc:** `A custom domain reportedly needs the Creator Max plan ($299/mo), not listed on the pricing page`
- **Sửa thành:** `A custom domain needs the Creator Max plan ($299/mo, listed in Stan's help centre plan comparison, updated 27 Nov 2026)`

### ES — `tools-es.json`, Stan `cons[1]`

- **Gốc:** `Según se informa, un dominio propio requiere el plan Creator Max ($299 al mes), que no aparece en la página de precios`
- **Sửa thành:** `Un dominio propio requiere el plan Creator Max ($299 al mes, listado en la comparación de planes del centro de ayuda de Stan, actualizada el 27 nov 2026)`

### FR — `tools-fr.json`, Stan `cons[1]`

- **Gốc:** `Selon les rapports, un domaine personnalisé nécessite le forfait Creator Max (299 $ par mois), qui n'apparaît pas sur la page des tarifs`
- **Sửa thành:** `Un domaine personnalisé nécessite le forfait Creator Max (299 $ par mois, listé dans le comparatif des forfaits du centre d'aide de Stan, mis à jour le 27 nov. 2026)`

### DE — `tools-de.json`, Stan `cons[1]`

- **Gốc:** `Berichten zufolge braucht eine eigene Domain den Creator-Max-Tarif (299 $ im Monat), der auf der Preisseite nicht erscheint`
- **Sửa thành:** `Eine eigene Domain braucht den Creator-Max-Tarif (299 $ im Monat, gelistet im Tarifvergleich des Stan-Hilfebereichs, aktualisiert am 27. Nov. 2026)`

### IT — `tools-it.json`, Stan `cons[1]`

- **Gốc:** `Secondo quanto riportato, un dominio personalizzato richiederebbe il piano Creator Max (299 $/mese), non elencato nella pagina dei prezzi`
- **Sửa thành:** `Un dominio personalizzato richiede il piano Creator Max (299 $/mese, elencato nel confronto piani del centro assistenza Stan, aggiornato il 27 nov 2026)`

### PT-BR — `tools-pt-br.json`, Stan `cons[1]`

- **Gốc:** `Segundo relatos, um domínio próprio exige o plano Creator Max ($299 por mês), que não aparece na página de preços`
- **Sửa thành:** `Um domínio próprio exige o plano Creator Max ($299 por mês, listado na comparação de planos da central de ajuda do Stan, atualizada em 27 nov 2026)`

### ID — `tools-id.json`, Stan `cons[1]`

- **Gốc:** `Menurut laporan, domain sendiri membutuhkan paket Creator Max ($299 per bulan), yang tidak muncul di halaman harga`
- **Sửa thành:** `Domain sendiri membutuhkan paket Creator Max ($299 per bulan, tercantum dalam perbandingan paket di pusat bantuan Stan, diperbarui 27 Nov 2026)`

### VI — `tools-vi.json`, Stan `cons[1]`

- **Gốc:** `Theo báo cáo, tên miền riêng cần gói Creator Max (299 USD/tháng), không có trên trang giá`
- **Sửa thành:** `Tên miền riêng cần gói Creator Max (299 USD/tháng, có trong bảng so sánh gói của trung tâm trợ giúp Stan, cập nhật ngày 27/11/2026)`

### TH — `tools-th.json`, Stan `cons[1]`

- **Gốc:** `ตามรายงาน โดเมนของตัวเองต้องใช้แพ็กเกจ Creator Max (299 ดอลลาร์สหรัฐ/เดือน) ซึ่งไม่มีในหน้าราคา`
- **Sửa thành:** `โดเมนของตัวเองต้องใช้แพ็กเกจ Creator Max (299 ดอลลาร์สหรัฐ/เดือน ตามตารางเปรียบเทียบแพ็กเกจในศูนย์ช่วยเหลือของ Stan อัปเดต 27 พ.ย. 2026)`

### JA — `tools-ja.json`, Stan `cons[1]`

- **Gốc:** `報道によると、カスタムドメインには料金ページに載っていないCreator Max（月額299ドル）が必要とのこと`
- **Sửa thành:** `カスタムドメインにはCreator Max（月額299ドル、Stanヘルプセンターのプラン比較に掲載、2026年11月27日更新）が必要です。`

### AR — `tools-ar.json`, Stan `cons[1]`

- **Gốc:** `يُقال إن النطاق المخصص يتطلب خطة Creator Max (299 دولارًا شهريًا)، وهي غير مدرجة في صفحة الأسعار`
- **Sửa thành:** `يتطلب النطاق المخصص خطة Creator Max (299 دولارًا شهريًا، مدرجة في مقارنة خطط مركز مساعدة Stan، المحدَّثة في 27 نوفمبر 2026)`

### TR — `tools-tr.json`, Stan `cons[1]`

- **Gốc:** `Bildirildiğine göre özel alan adı, fiyat sayfasında listelenmeyen Creator Max planını (299 $/ay) gerektiriyor`
- **Sửa thành:** `Özel alan adı, Creator Max planını (299 $/ay, Stan yardım merkezinin plan karşılaştırmasında listeleniyor, 27 Kasım 2026'da güncellendi) gerektirir`

**Lưu ý thêm (không phải câu sửa, để bên code / anh quyết):** overview của Stan trong `tools.json` hiện chỉ liệt kê 2 gói (Creator $29, Creator Pro $99, "both with a 14-day free trial") — chưa có Creator Max. Khi áp câu (c) thì cân nhắc có bổ sung Creator Max vào overview hay không; file này không đưa câu sửa overview vì ngoài phạm vi yêu cầu.

---

## (d) Quét mốc "$320" gắn sai trong repo — toàn bộ vị trí + câu sửa

**Định nghĩa sai:** ngưỡng đúng là **~$322** (29 ÷ 0,09 = 322,22 — Stan Creator vs Beacons Free). "$320" là làm tròn cẩu thả của $322, hoặc bị gắn nhầm tool/ngưỡng khác.

### D1. Đã liệt kê ở mục (a) — FAQ hub (1 EN + 11 bản dịch)

`src/data/best-pages.json` `[11].faqs[0].a` và `src/data/best-pages-<lang>.json` `[0].faqs[0].a` — lỗi nặng nhất: dùng $320 làm ngưỡng chung cho cả Linktree Pro (ngưỡng đúng $189). Câu sửa ở mục (a).

### D2. Entry Stan trong `tools.json` + 11 bản dịch — $320 → $322 (2 field/entry: `bestFor[1]` và `verdict.summary`)

| File | Field | Gốc (chỉ cụm sai) | Sửa thành (chỉ cụm sai) |
|---|---|---|---|
| `tools.json` | `bestFor[1]` | `Creators with steady sales over ~$320/month (where $29 flat beats a 9% fee)` | `Creators with steady sales over ~$322/month (where $29 flat beats a 9% fee)` |
| `tools.json` | `verdict.summary` | `…beats a 9% platform fee past about $320/month in sales.` | `…beats a 9% platform fee past about $322/month in sales.` |
| `tools-es.json` | `bestFor[1]` | `Creadores con ventas estables por encima de ~$320 al mes (donde $29 fijos superan una comisión del 9%)` | `Creadores con ventas estables por encima de ~$322 al mes (donde $29 fijos superan una comisión del 9%)` |
| `tools-es.json` | `verdict.summary` | `…superan una comisión del 9% a partir de unos $320 al mes en ventas.` | `…superan una comisión del 9% a partir de unos $322 al mes en ventas.` |
| `tools-fr.json` | `bestFor[1]` | `Créateurs avec des ventes stables au-dessus d'environ 320 $ par mois (là où 29 $ fixes battent la commission de 9 %)` | `Créateurs avec des ventes stables au-dessus d'environ 322 $ par mois (là où 29 $ fixes battent la commission de 9 %)` |
| `tools-fr.json` | `verdict.summary` | `…battent la commission de 9 % à partir d'environ 320 $ de ventes par mois.` | `…battent la commission de 9 % à partir d'environ 322 $ de ventes par mois.` |
| `tools-de.json` | `bestFor[1]` | `Creator mit stabilen Verkäufen über etwa 320 $ im Monat (wo 29 $ fest die 9 % Gebühr schlagen)` | `Creator mit stabilen Verkäufen über etwa 322 $ im Monat (wo 29 $ fest die 9 % Gebühr schlagen)` |
| `tools-de.json` | `verdict.summary` | `…schlagen die 9 % Gebühr ab etwa 320 $ Verkäufen im Monat.` | `…schlagen die 9 % Gebühr ab etwa 322 $ Verkäufen im Monat.` |
| `tools-it.json` | `bestFor[1]` | `Creator con vendite costanti oltre ~320 $/mese (dove la tariffa fissa di 29 $ batte una commissione del 9%)` | `Creator con vendite costanti oltre ~322 $/mese (dove la tariffa fissa di 29 $ batte una commissione del 9%)` |
| `tools-it.json` | `verdict.summary` | `…battono una commissione della piattaforma del 9% oltre circa 320 $/mese di vendite.` | `…battono una commissione della piattaforma del 9% oltre circa 322 $/mese di vendite.` |
| `tools-pt-br.json` | `bestFor[1]` | `Criadores com vendas estáveis acima de ~$320 por mês (onde $29 fixos superam uma taxa de 9%)` | `Criadores com vendas estáveis acima de ~$322 por mês (onde $29 fixos superam uma taxa de 9%)` |
| `tools-pt-br.json` | `verdict.summary` | `…superam uma taxa de 9% a partir de cerca de $320 por mês em vendas.` | `…superam uma taxa de 9% a partir de cerca de $322 por mês em vendas.` |
| `tools-id.json` | `bestFor[1]` | `Kreator dengan penjualan stabil di atas ~$320 per bulan (di mana $29 tetap mengalahkan biaya 9%)` | `Kreator dengan penjualan stabil di atas ~$322 per bulan (di mana $29 tetap mengalahkan biaya 9%)` |
| `tools-id.json` | `verdict.summary` | `…mengalahkan biaya 9% mulai sekitar $320 penjualan per bulan.` | `…mengalahkan biaya 9% mulai sekitar $322 penjualan per bulan.` |
| `tools-vi.json` | `bestFor[1]` | `Nhà sáng tạo có doanh số ổn định trên ~320 USD/tháng (nơi 29 USD cố định thắng phí 9%)` | `Nhà sáng tạo có doanh số ổn định trên ~322 USD/tháng (nơi 29 USD cố định thắng phí 9%)` |
| `tools-vi.json` | `verdict.summary` | `…thắng phí nền tảng 9% khi doanh số vượt khoảng 320 USD/tháng.` | `…thắng phí nền tảng 9% khi doanh số vượt khoảng 322 USD/tháng.` |
| `tools-th.json` | `bestFor[1]` | `ครีเอเตอร์ที่มียอดขายคงที่มากกว่า ~320 ดอลลาร์สหรัฐ/เดือน (จุดที่ค่าบริการคงที่ 29 ดอลลาร์สหรัฐชนะค่าธรรมเนียม 9%)` | `ครีเอเตอร์ที่มียอดขายคงที่มากกว่า ~322 ดอลลาร์สหรัฐ/เดือน (จุดที่ค่าบริการคงที่ 29 ดอลลาร์สหรัฐชนะค่าธรรมเนียม 9%)` |
| `tools-th.json` | `verdict.summary` | `…ชนะค่าธรรมเนียมแพลตฟอร์ม 9% เมื่อยอดขายเกินประมาณ 320 ดอลลาร์สหรัฐ/เดือน…` | `…ชนะค่าธรรมเนียมแพลตฟอร์ม 9% เมื่อยอดขายเกินประมาณ 322 ดอลลาร์สหรัฐ/เดือน…` |
| `tools-ja.json` | `bestFor[1]` | `月約320ドル以上コンスタントに売るクリエイター（定額29ドルが9%手数料より安くなる水準）` | `月約322ドル以上コンスタントに売るクリエイター（定額29ドルが9%手数料より安くなる水準）` |
| `tools-ja.json` | `verdict.summary` | `…月約320ドルを超えると9%のプラットフォーム手数料より安くなります。` | `…月約322ドルを超えると9%のプラットフォーム手数料より安くなります。` |
| `tools-ar.json` | `bestFor[1]` | `صنّاع المحتوى ذوو المبيعات المستقرة التي تتجاوز 320 دولارًا شهريًا تقريبًا (حيث يتفوق مبلغ 29 دولارًا الثابت على رسوم 9%)` | `صنّاع المحتوى ذوو المبيعات المستقرة التي تتجاوز 322 دولارًا شهريًا تقريبًا (حيث يتفوق مبلغ 29 دولارًا الثابت على رسوم 9%)` |
| `tools-ar.json` | `verdict.summary` | `…يتفوق على رسوم منصة 9% بعد تجاوز نحو 320 دولارًا شهريًا في المبيعات.` | `…يتفوق على رسوم منصة 9% بعد تجاوز نحو 322 دولارًا شهريًا في المبيعات.` |
| `tools-tr.json` | `bestFor[1]` | `Aylık satışları ~320 $ üzerinde istikrarlı olan içerik üreticiler (29 $ sabit ücretin %9 ücreti yendiği nokta)` | `Aylık satışları ~322 $ üzerinde istikrarlı olan içerik üreticiler (29 $ sabit ücretin %9 ücreti yendiği nokta)` |
| `tools-tr.json` | `verdict.summary` | `…aylık satışlar yaklaşık 320 $'ı aştığında %9 platform ücretini yener.` | `…aylık satışlar yaklaşık 322 $'ı aştığında %9 platform ücretini yener.` |

### D3. File generated — tự hết, không sửa tay

`src/data/generated/tools-enriched.json` L8123 (`bestFor`) và L8136 (`verdict.summary`) mirror đúng 2 field Stan của `tools.json` — sửa `tools.json` (D2) rồi chạy lại `scripts/merge-data.mjs` (hoặc build lại) là đồng bộ. Cùng file, L8117 là câu custom domain (mục (c)) — cũng tự hết theo cách này.

### D4. Đã kiểm tra, KHÔNG phải mốc $320 gắn sai — không sửa

- `docs/GROWTH_DASHBOARD.md` L308: bảng dự báo tăng trưởng "Month 3 | 320 clicks | 8% | $320–640" — 320 là số lượt bấm / doanh thu dự báo, không phải ngưỡng phí. Không sửa.
- Bài Photographers `content/articles/published/best-link-in-bio-for-photographers.md` L63–L75: dùng ~$322 nhất quán và đúng (kèm mốc Beacons Creator Plus ~$333). Không sửa.
- Bài `src/content/comparisons/beacons-vs-stan-store-for-course-creators.md` L3/L23/L73: "Break-even: 0.09 × S = 29 → S = $322.22/month ≈ $322" — đúng. Không sửa.
- Trang Etsy `[21]` ($189) và Coaches `[22]` ($322) trong `best-pages.json`, các bài comparison còn lại, dữ liệu máy tính phí (`src/data/link-in-bio-fees*.mjs`), template `.astro` của hub (nội dung lấy từ data, không hardcode số), thư mục `content/articles/pending/`, `rejected/`, `drafts/` — quét `320` không còn chỗ nào khác.

---

## Ghi chú cho bên code (thứ tự áp)

1. `tools.json` (+ 11 `tools-<lang>.json`) trước — vì hub và trang review lấy nội dung từ đó: mục (c) cons[1], mục (d) D2, mục (b) B3.
2. `best-pages.json` (+ 11 bản dịch): mục (a) faqs[0], mục (b) B1 + B2.
3. Chạy lại `scripts/merge-data.mjs` (hoặc build lại) để `tools-enriched.json` đồng bộ — mục (c) L8117 và (d) D3.
4. Không động vào: `updatedDate`/`addedDate` "2026-11-24", câu lnk.bio 404 ngày 24/11/2026, `docs/GROWTH_DASHBOARD.md`.
5. Sau khi áp: kiểm tra lại render hub EN + 1 bản dịch (khuyến nghị PT-BR) — FAQ "cheapest for selling" phải hiện $189 / $322, metaDesc hiện "10 Dec 2026".
