# Tasarım referansları: inceleme notları

Kasım 2026'da tarayıcıda, sayfa sayfa incelendi (ekran görüntüsü + hesaplanmış CSS değerleri).
Her sitede "ne gördüm" ve "bu siteye ne aldım" ayrı tutuldu.

## brittanychiang.com (ana sayfa, /archive)

- **Düzen:** Masaüstünde iki sütun. Sol sütun `sticky`, ekran yüksekliğinde (%48): ad (48px, 700),
  rol, tek cümle, bölüm navigasyonu, altta sosyal ikonlar. Sağ sütun (%52) kayar: About, Experience, Projects.
- **Navigasyon:** Her linkin solunda 32px'lik çizgi; aktif ya da hover'da 64px'e uzar, metin parlar.
  12px, büyük harf, aralıklı.
- **Deneyim girişi:** Sol 2/8 kolonda tarih (12px, büyük harf, soluk), sağda "Rol · Şirket ↗", paragraf,
  etiket hapları (12px, tam yuvarlak, vurgu renginin %10'u zemin).
- **Hover:** Üzerine gelinen kartın arkasında hafif yüzey belirir, listedeki diğer kartlar %50 solar.
- **Zemin:** İmleci izleyen 600px'lik radyal ışık.
- **Kişisel içerik:** About'un son cümlesi (tırmanış, tenis, Zelda). Ayrı bölüm yok.
- **Arşiv:** Yıl / proje / yapıldığı yer / teknoloji / link kolonlu sade tablo.
- **Alınan:** iki sütunlu yapışkan düzen, çizgili aktif navigasyon, tarih + içerik deneyim satırı,
  hover'da yüzey ve diğerlerinin solması, etiket hapları.

## arslan.io (ana sayfa, /about)

- **Düzen:** 640px tek sütun, 18px gövde, 32px başlık. Koyu zemin `#17191e`.
- **Vurgu:** Tek renk turuncu `#ff4f00`: aktif nav linki, altındaki kısa çizgi ve buton.
- **Bölüm etiketi:** 12px, büyük harf, 2px harf aralığı, %45 opaklık ("THOUGHTS").
- **Liste:** "başlık ····· tarih" satırları, noktalı kılavuz çizgi, satır başına 8px dolgu.
- **Tema:** Nav'da güneş/ay ikonu olan tek düğme; `data-theme` ile çalışıyor.
- **Kişisel içerik:** "Design & Works" fotoğraflı 3'lü kart ızgarası; About'ta büyük çalışma odası fotoğrafı.
- **Alınan:** tek vurgu rengi disiplini, büyük harfli aralıklı bölüm etiketi, noktalı kılavuz satırları,
  tek düğmeli tema geçişi.

## leerob.com

- **Düzen:** Solda 600px metin sütunu, sağda ekran yüksekliğinde illüstrasyon. Serif (Iowan Old Style) 17px.
- **Bio:** "Default / Long" sekmesiyle kısa ve uzun biyografi arasında geçiş.
- **Listeler:** Notlar iki sütun madde; yazılar ince çizgili "başlık … ay yıl" satırları.
- **Alınan:** kimliğin ilk iki cümlede bitmesi, ince çizgili satır ritmi.

## paco.me

- **Düzen:** 640px sütun; başlıklar gövdeyle aynı boyda (16px), bölüm etiketleri 14px soluk gri.
- **Liste:** Building / Projects / Writing üç küçük sütun; her öğe ad + tek satır açıklama.
- **Link:** Alt çizgi rengi soluk, hover'da 0.24s ile belirginleşir, 2.5px offset.
- **Kişisel:** Sonda "Now" paragrafı (müzik). Footer'da yıl ve saat ikonu.
- **Alınan:** soluk alt çizgili link ve renk geçişi.

## emilkowal.ski

- **Düzen:** ~420px sütun, 14px. Ad + "Design Engineer", Today, Projects, Writing.
- **Satır:** Her proje tek `<a>`: ad (koyu) ve altında açıklama (gri). Hover'da satırın arkasında
  yuvarlak köşeli açık gri yüzey belirir (`-mx-4 px-4 rounded-md`).
- **Alınan:** satırın tamamını saran hover yüzeyi.

## rauno.me (ana sayfa, /projects)

- **Ana sayfa:** Yatay kayan büyük kartlar, dev tipografi, sarı/turuncu daireler; üstte konumu gösteren mini harita.
- **Projeler:** Yalnızca "ad ───── yıl" satırları, koyu zemin.
- **Etkileşim:** E-posta tıklanınca "Copied" durumu.
- **Alınan:** proje satırında ad ile durum arasındaki kılavuz çizgi. Ana sayfadaki gösteriş bilinçli olarak alınmadı.

## antfu.me (ana sayfa, /projects, /use, /photos)

- **Düzen:** 656px sütun, Inter 16px, koyu zemin üzerinde çok soluk nokta ızgarası.
- **Kimlik:** "Working at / Creator of / Core team of" satırları; her proje ikonlu küçük hap
  (`4px 6px` dolgu, 4px köşe, gri %13 zemin).
- **Link:** Alt kenarlık `rgba(125,125,125,.3)`, hover'da 0.3s ile belirginleşir.
- **Projeler sayfası:** Kategori başlığı arkada dev, soluk yazı; altında ikon + ad + tek satır, 3 sütun.
- **Kişisel:** Ana sayfada tek cümle; fotoğraflar ve "use" ayrı sayfalarda.
- **Tema:** Nav'ın sonunda tek ikon düğme, `html.dark` sınıfı.
- **Alınan:** soluk nokta ızgarası zemin, teknoloji hapları.

## ademilter.com

- **Düzen:** Açık zemin, 20px Inter, ~700px. Ad koyu, rol gri ve şirket linkli; iki paragraf, iki link, bir büyük fotoğraf.
- **Alınan:** ad/rol ikilisinde koyu-soluk kontrast.

## blog.fka.dev

- **Hero:** Büyük başlık, bir kelime italik, biri altı çizili, biri renkli; yanında renkli leke üzerinde fotoğraf.
- **Liste:** Görselli yazı kartları, tarih, kategori hapları. Nav'da tema anahtarı.
- **Alınan:** başlıkta tek kelimeyi vurgulama (italik + vurgu rengi alt çizgi).

## fka.dev

- GitHub Stars profilini çerçeve içinde gösteriyor; kendine ait tasarım yok. Alınan bir şey yok.

## joshwcomeau.com (ana sayfa, /about-josh)

- **Ton:** Oyunbaz; illüstrasyon, ses ve tema düğmeleri, etkileşimli About kartları (harita, bayrak, telaffuz).
- **Alınan:** tema düğmesinin her zaman görünür olması. Oyunbaz ton alınmadı.

## Ortak çıkarımlar

1. Kimlik (ad, rol, tek cümle) sayfanın ilk ekranında ve sabit.
2. Tek vurgu rengi; geri kalan her şey mürekkep ve soluk gri.
3. Karakter büyük bloklardan değil, küçük etkileşimlerden geliyor: hover yüzeyi, uzayan nav çizgisi,
   alt çizgi geçişi, tema düğmesi.
4. Proje ve deneyim girişleri kısa: başlık, bir paragraf, etiketler.
5. Koyu tema neredeyse hepsinde var; çoğu varsayılan olarak koyu.
