# Blog yazısı yayınlama

Yeni yazı eklemek için bu dosyayı okumak yeterli. Kod değiştirmek gerekmez: dosyaları ekle, pull request aç. Gökhan birleştirince yazı yayına girer. `main` dalına doğrudan yazma, pull request'i kendin birleştirme.

## Klasör düzeni

```
content/blog/<slug>/tr.md     Türkçe metin
content/blog/<slug>/en.md     İngilizce metin
public/blog/<slug>/           Görseller
```

- `<slug>` adreste görünür: `https://gokhankaratas.com/tr/blog/<slug>`. Yalnız küçük `a-z`, `0-9` ve tek tire: `cerez-guvenligi`. Yayından sonra değiştirme, eski linkler kırılır.
- İki dil aynı slug'ı kullanır. Tek dil yazıldıysa öbür dosyayı hiç ekleme; yazı yalnız o dilde görünür.
- `content/blog/<slug>/` içine `tr.md` ve `en.md` dışında dosya koyma.

## Üst bilgi alanları

| Alan | Zorunlu | Kural |
| --- | --- | --- |
| `title` | evet | Sayfanın ana başlığı. Paylaşım görselinde de kullanılır; 70 karakteri geçmemesi iyi olur. |
| `description` | evet | Liste, arama sonucu ve paylaşım metni. 1-2 cümle, yaklaşık 150 karakter. |
| `date` | evet | `YYYY-MM-DD`. Yayın günü. İleri tarih yazıyı bekletmez, birleştirilince hemen yayınlanır. |
| `updated` | hayır | `YYYY-MM-DD`. Yayındaki yazı anlamlı biçimde değişince ekle. `date`'ten önce olamaz. |
| `tags` | evet | En az bir tane: `guvenlik`, `ihlal`, `geo`, `performans`, `yapay-zeka`. Başka etiket yok. İngilizce dosyada da aynen yazılır, ekrandaki adı site çevirir. |
| `sources` | evet | `title` ve `url` listesi. Sayfa sonunda "Kaynaklar" olarak çıkar. Kaynak yoksa `[]`. |
| `draft` | evet | `true`: canlıda, sitemap'te ve RSS'te görünmez. `false`: birleştirilince yayına girer. |

Listede olmayan bir alan derlemeyi durdurur. İçinde `:` ya da `#` geçen metinleri çift tırnağa al.

## Örnek yazı

`content/blog/cerez-guvenligi/tr.md`:

````markdown
---
title: "Oturum çerezini korumanın üç ayarı"
description: "HttpOnly, Secure ve SameSite ne yapar, hangisi neyi engellemez?"
date: 2027-01-15
tags: [guvenlik]
sources:
  - title: "MDN: Set-Cookie"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
draft: false
---

Giriş paragrafı. Başlığı burada tekrar etme.

## İlk bölüm

Metin, `kod` ve [dış link](https://example.com).

![Görselde ne olduğunu anlatan metin](/blog/cerez-guvenligi/akis.webp)

### Alt başlık

```http
Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax
```

Bu sitedeki listeye [link](/tr/blog).
````

Depodaki çalışan örnek: `content/blog/ornek-yazi/` (`draft: true`).

## Metin kuralları

- Başlıklar `##` ile başlar. `#` kullanma, sayfanın ana başlığı `title` alanından gelir. `##` ve `###` içindekilere girer.
- Kod bloğunun dilini yaz (`ts`, `js`, `html`, `css`, `bash`, `json`, `http` ...). Dil tanınmazsa kod renksiz görünür.
- Ham HTML çalışmaz, ekranda düz metin olarak görünür. HTML yorumu da (`<!-- -->`) görünür, kullanma.
- Görsel yolu `/blog/<slug>/dosya.webp` biçimindedir. `png`, `jpg`, `webp`, `avif` ve `gif` kabul edilir. Dosya adında yalnız harf, rakam, `-` ve `_` olsun. Açıklama metni zorunlu. Öneri: `webp`, en çok 1200 px genişlik, 200 KB altı.
- Site içi link `/` ile başlar ve dili içerir: `/tr/blog/<slug>`. Aynı yazıdaki başlığa link: `#baslik-adi` (küçük harf, Türkçe karaktersiz, boşluk yerine tire).
- Yayınlanacak bir yazıdan taslak yazıya link verilemez.
- Dış linkler `https://` ile başlar. `rel="noopener noreferrer"` kendiliğinden eklenir.

## İçerik kuralları

- Her sayı, tarih, alıntı ve ihlal iddiası `sources` listesindeki bir kaynağa dayansın. Kaynağı aç ve oku, hafızadan yazma.
- Doğrulanmamış iddiayı kesin bilgi gibi yazma. İhlal yazılarında kurumun kendi açıklamasını ya da resmî bildirimi tercih et.
- Gökhan adına deneyim, görüş ya da müşteri bilgisi uydurma. Gerekiyorsa pull request açıklamasında sor.
- Depo herkese açık: secret, kişisel veri, işveren ya da müşteriye ait iç bilgi ekleme. Bu, taslaklar için de geçerli: taslak metin GitHub'da, taslağın görselleri de sitede doğrudan adresiyle açılabilir.
- Kaynaklardan uzun alıntı kopyalama. Görselin kullanım hakkı olsun.

## Yerelde bakma

```bash
yarn install
yarn dev
```

`http://localhost:3000/tr/blog` adresini aç. Taslaklar yalnız burada, "taslak" işaretiyle görünür.

Göndermeden önce:

```bash
yarn lint && yarn next typegen && yarn typecheck && yarn build
```

`yarn build` bütün yazıları, taslaklar dahil doğrular. Sorun varsa durur ve dosya adıyla birlikte hepsini listeler:

```
Error: Blog content has 2 problem(s):
  - content/blog/cerez-guvenligi/tr.md: invalid tag "web" (allowed: guvenlik, ihlal, geo, performans, yapay-zeka)
  - content/blog/cerez-guvenligi/tr.md: broken link "/tr/blog/olmayan": there is no such page
```

## Pull request

- Dal: güncel `main`'den `blog/<slug>`
- Commit mesajları, pull request başlığı ve açıklaması İngilizce yazılır. "Generated with Claude" ya da `Co-Authored-By` gibi satırlar eklenmez.
- Başlık: `Blog: <İngilizce yazı başlığı>`. Yazı yalnız Türkçeyse başlığı İngilizceye çevir. Güncellemede `Blog update: <başlık>`.
- Bir pull request'te bir yazı olsun, yalnız `content/blog/<slug>/` ve `public/blog/<slug>/` değişsin.

Açıklamaya bu listeyi koy:

```markdown
- [ ] Slug, branch name and folder name match
- [ ] `date` is the publication day, `draft: false`
- [ ] Both languages say the same thing (or one language was chosen on purpose)
- [ ] Every claim has a source in `sources`, and each source was opened and read
- [ ] No secrets, personal data, employer or client information
- [ ] Images have alt text and usage rights
- [ ] Checked with `yarn dev` in both languages, in light and dark themes
- [ ] `yarn build` passes
- [ ] Decisions Gökhan needs to make are listed below
```

Pull request açılınca lint, typecheck ve build çalışır. Kırmızıysa düzelt ve aynı dala gönder.

## Birleştirdikten sonra

`main`'e birleştirme sunucuda yeni derleme başlatır. Birkaç dakika sonra yazının adresini, `/tr/blog` listesini ve `/sitemap.xml` dosyasını aç. LinkedIn önizlemesi için adresi [Post Inspector](https://www.linkedin.com/post-inspector/)'a yapıştır.

Yazıyı yayından kaldırmak için `draft: true` yapan bir pull request aç.
