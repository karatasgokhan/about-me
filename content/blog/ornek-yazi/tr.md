---
title: "Üçüncü taraf script'leri SRI ile sabitlemek"
description: "Subresource Integrity, CDN'den gelen bir dosya değiştiğinde tarayıcının onu çalıştırmasını engeller. Nasıl eklenir, nerede yetmez?"
date: 2026-12-26
tags: [guvenlik, performans]
sources:
  - title: "MDN: Subresource Integrity"
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity
  - title: "W3C: Subresource Integrity"
    url: https://www.w3.org/TR/SRI/
draft: true
---

Sayfaya eklenen her üçüncü taraf script, sayfanın kendi koduyla aynı yetkilerle çalışır. Dosyanın bulunduğu sunucu ele geçirilirse değişen kod, ziyaretçinin tarayıcısına doğrudan ulaşır.

Subresource Integrity (SRI) bu riski daraltır: beklenen dosyanın özetini HTML'e yazarsın, tarayıcı da inen dosyayı bu özetle karşılaştırır.

![widget.js dosyasının özeti integrity değeriyle eşleşirse çalışıyor, eşleşmezse engelleniyor](/blog/ornek-yazi/sri-akisi.webp)

## Nasıl eklenir?

Önce dosyanın özetini üret:

```bash
# Çıktının başına "sha384-" eklenir
openssl dgst -sha384 -binary widget.js | openssl base64 -A
```

Sonra değeri `integrity` özelliğine yaz:

```html
<script
  src="https://cdn.example.com/widget-1.4.2.js"
  integrity="sha384-OZET_DEGERI"
  crossorigin="anonymous"
></script>
```

### crossorigin neden gerekli?

Dosya başka bir kaynaktan geliyorsa tarayıcı içeriği yalnızca CORS izni varken doğrulayabilir. Sunucu bu izni vermiyorsa script yüklenmez.

## Nerede yetmez?

| Durum | SRI yardımcı olur mu? |
| --- | --- |
| Sürümü sabit bir CDN dosyası | Evet |
| Adresi aynı kalıp içeriği değişen script | Hayır, her güncellemede kırılır |
| Script'in sonradan yüklediği dosyalar | Hayır, yalnız ilk dosya doğrulanır |

> Adresi aynı kalıp içeriği değişen bir script için en sağlam yol, dosyayı kendi sunucundan sunmaktır.

## Kısa kontrol listesi

- Script gerçekten gerekli mi?
- Sürüm numaralı bir adres kullanılıyor mu?
- `integrity` ve `crossorigin` birlikte yazıldı mı?

Üretim adımı için [Nasıl eklenir?](#nasil-eklenir) bölümüne dönebilirsin. İngilizcesi: [Pinning third-party scripts with SRI](/en/blog/ornek-yazi).
