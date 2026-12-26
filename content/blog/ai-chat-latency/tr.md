---
title: "Yapay zeka sohbetinde yavaş cevap neden daha iyi görünebilir"
description: "Intercom destek ajanını bilerek yavaşlattı ve çözüm oranı yükseldi. Bu rakamın neden yanıltabileceği ve sohbet hızının nasıl ölçüleceği."
date: 2026-12-28
tags: [performans, yapay-zeka]
sources:
  - title: "Intercom, Pedro Tabacof: Slower Feels Smarter? Experimenting with AI Agent Latency (10 Nisan 2025)"
    url: https://fin.ai/research/does-slower-seem-smarter-rethinking-latency-in-ai-agents
  - title: "Felicia Fang-Yi Tan, Moritz A. Messerschmidt, Wen Yin, Oded Nov: The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception (CHI 2026)"
    url: https://arxiv.org/abs/2604.06183
  - title: "Zihan Chen, Di Zhu, Lei Nico Zheng: Worth the Wait? How Response Time and Streaming Shape Judgments of Generative AI Answers and Chatbot Engagement (Kasım 2026, ön baskı)"
    url: https://arxiv.org/abs/2611.33050
  - title: "Honeycomb: How Honeycomb Helped Intercom Observe and Operate Fin.ai (10 Şubat 2026)"
    url: https://www.honeycomb.io/resources/case-studies/how-honeycomb-helped-intercom-observe-and-operate-fin-ai
  - title: "MDN: Using readable streams"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams
draft: false
---

Intercom, 2024’ün sonunda destek ajanı Fin’i bilerek yavaşlattı. Sohbetlerin yüzde 10’unda cevaplara 5, 10, 15 ya da 20 saniye eklendi, kalan yüzde 90 olduğu gibi bırakıldı. Sonuç ilk bakışta ters görünüyor: çözülen sohbet oranı 2 puana kadar yükseldi.

Ben gerçek kullanıcı ölçümü (RUM) üzerinde çalışıyorum. Bu deneyde ilgimi çeken taraf da hızın kendisinden çok, bir rakamın nasıl iyileşmiş gibi görünebildiği.

## Artışın çoğu sessizce giden kullanıcılardan geldi

Intercom iki tür çözüm sayıyor. Kullanıcı cevaptan sonra olumlu geri bildirim verirse çözüm “onaylı” oluyor. Kaynaklı bir cevap alıp hiçbir geri bildirim vermez ve insana da aktarılmazsa “varsayılan” çözüm sayılıyor.

Bekleme uzayınca daha çok kişi sohbeti bıraktı ve bu kişiler ikinci gruba yazıldı. 2 puanlık artışın büyük bölümü buradan geliyor. Onaylı çözümlerdeki artış yaklaşık 0,4 puan. Olumsuz geri bildirim artmamış, memnuniyet puanında da belirgin bir değişim çıkmamış.

Yani aynı grafik iki farklı şey anlatabiliyor. Sorunu çözülen kullanıcı da susuyor, beklemekten vazgeçen de. Yalnız toplam orana bakan bir ekip, ürünü yavaşlatmanın işe yaradığını düşünebilir.

Intercom bu sonuca bakıp Fin’i yavaşlatmadı. Yazılarında hâlâ hızlı bir ürün istediklerini söylüyorlar. Deneyi de kendi ürünlerinde yaptılar ve toplam sohbet sayısını paylaşmadılar, bu yüzden rakamları başka bir ürüne taşımak doğru olmaz.

## Beklemenin algıya etkisi gerçek ama küçük

New York Üniversitesi’nden Felicia Tan ve üç araştırmacının CHI 2026’da yayımlanan çalışması konuya daha kontrollü bakıyor. 240 kişi GPT-4o ile yazı ve danışma görevleri yaptı, ilk kelime 2, 9 ya da 20 saniyede geldi. 2 saniyede gelen cevaplar, diğer iki gruba göre daha az düşünülmüş bulundu. Faydalılık puanında 9 saniye 2 saniyeyi geçti, 20 saniye ise anlamlı bir fark yaratmadı. İnsanların kaç mesaj yazdığı ya da cevabı kopyalayıp kopyalamadığı da bekleme süresine göre değişmedi.

Gerçek kullanım verisi daha az iyimser. Kasım 2026’da arXiv’e konan, henüz hakemden geçtiğini görmediğim bir çalışma, Fransa’daki compar:IA platformundan 324 bin sohbeti inceledi. Akarak gelen cevaplarda yavaşlığın oylara ölçülebilir bir katkısı çıkmadı. İlk cevap yavaşladıkça ikinci soruyu soranların oranı ise düştü.

Aynı çalışmada bir ayrıntı daha var. Kelimesi kelimesine aynı metin, akarak geldiğinde bir anda ekrana düşmesine göre daha çok oy aldı. Bu bana süre kadar sunuş biçiminin de ölçülmesi gerektiğini söylüyor.

## Örnek senaryo

Bir destek ekibi düşün. Sohbet asistanında ilk kelime ortalama 7 saniyede geliyor. Ekip daha küçük bir modele geçiyor, süre 3 saniyeye iniyor, ertesi hafta çözülen sohbet oranı 1 puan düşüyor.

Bu düşüşün en az iki açıklaması var. Küçük model daha kötü cevap veriyor olabilir. Ya da eskiden beklerken vazgeçip çözülmüş sayılan kullanıcılar artık kalıyor ve “bu işime yaramadı” diyor. İlkinde modeli geri almak gerekir. İkincisinde ürün iyileşmiş, eski rakam yanıltıcıymış demektir.

Toplam orana bakarak ikisini ayıramazsın. Onaylı çözümleri, sohbeti yarıda bırakanları ve insana aktarılanları ayrı ayrı görmek gerekir. Model değişikliğiyle hız değişikliğini aynı gün yayına almak da ayrımı imkânsız hale getirir.

## Neyi, nerede ölçmeli

Intercom, Fin’de ilk kelimenin gelme süresini tarayıcıda ölçüyor: kullanıcı mesajı gönderdiği andan ilk kelimeler ekranda belirene kadar. Honeycomb’un yayımladığı vaka yazısına göre bu sürenin ortancası yüzde 60 kısaldı ve Mart 2025’te 8 saniyenin altına indi. Sunucuda ölçülen süre, kullanıcının ağda ve arayüzde beklediği kısmı göstermez.

Tarayıcıda başlangıç için şu kadarı yeterli. Örnek, sunucunun düz metin akıttığını varsayıyor:

```js
async function streamAnswer(body, onText) {
  const start = performance.now();
  let firstTextMs = null;
  let outcome = "failed";

  try {
    const res = await fetch("/api/chat", { method: "POST", body });
    if (!res.ok || !res.body) throw new Error(`chat ${res.status}`);

    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      onText(value);
      firstTextMs ??= performance.now() - start;
    }
    outcome = "completed";
  } finally {
    const totalMs = performance.now() - start;
    navigator.sendBeacon(
      "/api/metrics",
      JSON.stringify({ firstTextMs, totalMs, outcome }),
    );
  }
}
```

Bu kod sekmesini kapatan kullanıcıyı yakalamaz. Onu ayrı bir olay olarak, sayfa gizlenirken göndermek gerekir. Zaten en çok merak ettiğimiz grup da o.

Buradan sonra kendi ürününde uygulayabileceğin dört adım var:

1. İlk kelime süresinin ortancasını ve en yavaş yüzde 5’ini birlikte izle. Ortanca iyiyken küçük bir grup hâlâ çok bekliyor olabilir.
2. Çözülen sohbetleri onaylı ve varsayılan diye ayır, yarıda bırakanları üçüncü bir sütunda göster.
3. Bir A/B testi okurken iki grubun gecikmesini de karşılaştır. Yeni prompt cevabı 3 saniye uzattıysa sonuç prompttan değil beklemeden gelebilir.
4. Hızlandırmanın maliyetini de yaz. Intercom modeli normal akış bitmeden çağırarak 2 saniye kazandı, ancak doğrudan insana giden sohbetlerde bu çağrılar boşa gitti. Durum ancak finansın üç aylık incelemesinde fark edildi ve ekip sohbet başına maliyeti izlemeye başladı.

## Önerim, görülmeyen cevabı çözüm saymamak

Intercom, yazısının bir dipnotunda gönderilen cevabın görüldüğü ya da okunduğu anlamına gelmediğini söylüyor, ama bunu ölçmeye girmiyor. Bence varsayılan çözümün eksik parçası tam olarak bu. Sunucu cevabı göndermiş olabilir, ama kullanıcı o sırada başka bir sekmeye geçmiş ya da sayfayı kapatmış olabilir. Bunu sunucu bilemez, tarayıcı büyük ölçüde bilir.

Bu yüzden sessiz kalan sohbetleri tek bir grup yerine üçe ayırırdım:

1. **Gördü ve sustu:** cevap, sayfa açıkken ekrana geldi ve okunacak kadar kaldı. Varsayılan çözüme yalnız bu grup girer.
2. **Görmeden gitti:** ilk kelime gelmeden sayfadan ayrıldı ve geri dönmedi. Bu bir çözüm değil, bekleme kaybıdır. Dönüp cevabı okuyan kişi ise ilk gruba girer.
3. **Yarıda bıraktı:** cevabın bir kısmını gördü ama okuyacak kadar kalmadı. Bu grubu çözüme katmadan ayrı izlemek gerekir, çünkü aradığını ilk cümlede bulmuş da olabilir.

Böyle bir ayrım olsaydı, yavaşlatılan bir üründe ikinci grup büyür ve artışın nereden geldiği aynı gün görünürdü. Yöntemin bir sınırı var: cevabı görmek, sorunun çözüldüğünü kanıtlamaz. Yalnızca hiç görülmemiş ya da yarıda kalmış cevapları başarı hanesinden çıkarır. Bunu ölçülmüş bir sonuç olarak değil, denenebilecek bir öneri olarak yazıyorum. Kuralın çalışan küçük bir örneği [seen-or-not](https://github.com/karatasgokhan/seen-or-not) reposunda.

## Küçük bir denemede ne çıktı

Fikri küçük bir demoya çevirdim. Demo, bilgisayarımda yerel çalışan bir modelle (gemma4:e4b) ve iPhone simülatöründeki Safari’de denendi. Cevap gelmeden çıkan, yarıda çıkan ve kalıp okuyan üç durum da doğru ayrıldı. Sayfaya geri dönüp cevabı okuyan ise ilk gruba geçti.

Aynı model ve aynı bilgisayarda, bilerek eklenen bekleme çıkarıldığında, ilk kelime dört sohbette 0,4 ile 4,6 saniye arasında geldi. Tek bir ortalama bu farkı göstermezdi.

Bana en çok şey öğreten, çıkan bir hata oldu. Kullanıcı gittikten sonra model hata verirse sunucudaki kayıt “görmeden gitti” olarak kalıyordu. Oysa ortada kullanıcının sabırsızlığı değil, teknik bir arıza var. Şimdi hata gelince o kayıt geri alınıyor. Benzer bir ölçüm kuracaksan teknik hataları baştan ayır, yoksa modelin sorunu kullanıcı kaybı gibi görünür.

Bu, birkaç sohbetlik bir deneme ve içinde gerçek kullanıcı yok. Kuralın çalıştığını gösteriyor, gerçek bir üründe oranı ne kadar değiştireceğini göstermiyor.

## Cevabı bilerek yavaşlatmalı mı

Bu veriler bana yavaşlatmak için yeterli gelmiyor. Laboratuvardaki etki küçük, sahada ise yavaş cevap ikinci soruyu azaltıyor. Beklemek zorunlu olduğunda sistemin ne yaptığını göstermek daha dürüst bir yol: hangi belgeye baktığını ya da hangi adımda olduğunu yazmak gibi.

Hızlı bir sohbetin çözüm oranı düşerse ilk bakacağım yer model olmaz. Önce o oranın kimleri çözülmüş saydığına bakarım.
