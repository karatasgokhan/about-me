---
title: "Yapay zeka asistanını yaymadan önce düzeltme kapasitesini hesaplamak"
description: "Morgan Stanley’de kurulum haftalar, güven aylar sürdü. Kurum içi asistanı kaç kişiye açacağını düzeltme kapasitesinden hesaplamak için bir öneri."
date: 2026-12-30
tags: [yapay-zeka]
sources:
  - title: "CNBC haberi, NBC Bay Area’da: Morgan Stanley is testing an OpenAI-powered chatbot for its 16,000 financial advisors (14 Mart 2023)"
    url: https://www.nbcbayarea.com/news/business/money-report/morgan-stanley-is-testing-an-openai-powered-chatbot-for-its-16000-financial-advisors/3180376/
  - title: "Reuters haberi, The Star’da: Morgan Stanley to launch AI chatbot to woo wealthy (7 Eylül 2023)"
    url: https://thestar.com.my/tech/tech-news/2023/09/07/morgan-stanley-to-launch-ai-chatbot-to-woo-wealthy
  - title: "Podwise: Colin Jarvis söyleşisinin kaydı, Altimeter Capital (26 Kasım 2025)"
    url: https://podwise.ai/episodes/6302889
  - title: "ZenML: Forward Deployed Engineering: Bringing Enterprise LLM Applications to Production (Colin Jarvis söyleşisinin özeti)"
    url: https://www.zenml.io/llmops-database/forward-deployed-engineering-bringing-enterprise-llm-applications-to-production
  - title: "BestHub: Why OpenAI Sends Engineers On-Site: The FDE Playbook for Enterprise AI (aynı söyleşinin ikinci özeti)"
    url: https://www.besthub.dev/articles/why-openai-sends-engineers-on-site-the-fde-playbook-for-enterprise-ai-d6b4f3fd7cd2
  - title: "OpenAI: Morgan Stanley müşteri hikâyesi"
    url: https://openai.com/index/morgan-stanley/
  - title: "Berkeley J. Dietvorst, Joseph P. Simmons, Cade Massey: Algorithm Aversion (2015)"
    url: https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/20-Dietvorst-Simmons-Massey-2015.pdf
  - title: "Berkeley J. Dietvorst, Joseph P. Simmons, Cade Massey: Overcoming Algorithm Aversion"
    url: https://marketing.wharton.upenn.edu/wp-content/uploads/2020/07/Dietvorst-Overcoming-Algorithm-Aversion.pdf
  - title: "Cameron R. Jones, Julia Wong, Aaron S. Cohen, James Woolley, Benjamin K. Bergen: Do People Trust AI Assistants Even When They Are Consistently Wrong? (12 Kasım 2026, ön baskı)"
    url: https://arxiv.org/abs/2611.14833
  - title: "The Next Web: OpenAI’s Colin Jarvis says enterprise AI is stuck on deployment, not models (23 Eylül 2026)"
    url: https://thenextweb.com/news/openai-colin-jarvis-enterprise-ai-deployment-fde-humanx
  - title: "Google SRE Workbook: Example Error Budget Policy"
    url: https://sre.google/workbook/error-budget-policy/
  - title: "Eurokommerz: AI Rollout Plan for 1,000 Employees, Wave by Wave (11 Ekim 2026)"
    url: https://eurokommerz.at/blog/rolling-out-private-ai-to-1000-employees/
  - title: "ActiveWizards: What To Measure Before You Expand An AI Rollout (30 Haziran 2026)"
    url: https://activewizards.com/blog/what-to-measure-before-you-expand-an-ai-rollout/
draft: false
---

Mart 2023’te Morgan Stanley, GPT-4 ile çalışan araştırma asistanını yaklaşık 16.000 finans danışmanından 300’üyle deniyordu. Aynı yılın eylülünde Reuters, deneyen danışman sayısını 1.000 olarak yazdı ve geniş yayının o ay başlayacağını duyurdu.

OpenAI’da müşterilerin yanında çalışan mühendislik ekibini yöneten Colin Jarvis bu projeyi Kasım 2025’te bir söyleşide anlattı. Söyleşinin okuduğum iki özetine göre arama, koruma kuralları ve ilk testlerden oluşan teknik kısım altı ila sekiz haftada hazırdı. Danışmanların araca güvenmesi için dört ay daha gerekti. Bu süre pilotlarla, geri bildirim toplamakla ve testleri iyileştirmekle geçti.

CNBC’nin Mart 2023 haberi ise aracın bir yıldır geliştirildiğini söylüyor. O yüzden altı haftayı projenin tamamı gibi okumamak lazım. Beni ilgilendiren, çalışan bir sistemle kullanılan bir sistem arasındaki o dört ay.

## Güven neden kurulumdan yavaş ilerliyor

Wharton’dan Dietvorst, Simmons ve Massey 2015’te yayımlanan beş deneyde insanlara tahmin yaptırdı. Bir algoritmanın hata yaptığını görenler, algoritma insandan daha iyi tahmin ettiği halde ona daha az güvendi ve onu daha az seçti. Deneyler dil modelleriyle yapılmadı, konu öğrenci başarısı ve havayolu yolcu sayılarıydı. Yine de iş yerinde olabilecek şeye benziyor: asistan bir kez yanlış yönetmelik maddesi söyler, kişi eski yöntemine döner ve bunu kimseye haber vermez.

Ters yönde de bir risk var. Kasım 2026’da arXiv’e konan bir ön baskıda, cevabın doğru olup olmadığını öğrenmeyen katılımcıları sürekli yanlış yönlendiren model yüzde 48 oranında ikna etti. Yardımcı olan modelde oran yüzde 38’di. Hatayı gören kaçabiliyor, görmeyen inanmaya devam edebiliyor. İkisi de kullanım grafiğinde açıkça görünmez.

Bu yüzden yalnız kullanım oranına bakarak yaymaya karar vermek bana zayıf geliyor. OpenAI, Morgan Stanley’de danışman ekiplerinin yüzde 98’inden fazlasının asistanı benimsediğini yazıyor. Bu, satıcının kendi rakamı ve güvenin nasıl kurulduğunu anlatmıyor. Aynı sayfada anlatılan çalışma biçimi daha öğretici: danışmanlar ve prompt mühendisleri cevapları doğruluk ve tutarlılık açısından puanlamış, örnek sorulardan oluşan bir test seti de her gün çalıştırılmış.

## Örnek senaryo

Kurgu bir şirket düşün. İnsan kaynakları ve satın alma belgeleri üzerinde çalışan bir asistan 40 kişiye açılıyor. İlk hafta herkes deniyor. İkinci hafta 40 kişi de hâlâ kullanıyor ama sorulan soru sayısı yarıya iniyor. Yönetim, ilgiyi canlandırmak için aracı 400 kişiye birden açmak istiyor.

Kayıtlara bakınca 40 kişiden haftada 12 yanlış cevap bildirimi geldiği görülüyor. Bildirimlerin çoğu cevapsız kalmış, çünkü onlara bakacak kişi belli değil. Aynı oran sürerse 400 kişiden haftada 120 bildirim gelir. Araç büyür, cevapsız kalan insan sayısı da onunla büyür.

## Önerim, grubu düzeltme kapasitesine göre büyütmek

Yeni gruba geçiş kararını takvime ya da kullanım oranına bağlamak yerine, ekibin bir haftada kaç yanlış cevabı inceleyip bildiren kişiye dönebildiğine bağlardım. Hesap kısa:

1. **Kişi başına bildirim:** haftalık bildirim sayısını o haftaki aktif kullanıcıya böl. Senaryoda 12 / 40 = 0,3.
2. **Haftalık kapasite:** bu işe gerçekten ayrılan süreyi bir kaydın aldığı süreye böl. İki kişi beşer saat ayırıyor ve kayıt başına 20 dakika gidiyorsa 30 kayıt eder.
3. **Üst sınır:** kapasitenin yüzde 70’ini kullan, kalanı beklenmedik haftalara bırak. 21 / 0,3 = 70 aktif kullanıcı.

Yani bir sonraki adım 400 değil, en fazla 70 kişi. 400’e çıkmak için kişi başına bildirimin 0,3’ten yaklaşık 0,05’e inmesi ya da kapasitenin artması gerekir. Tartışma da “ne zaman açıyoruz” sorusundan “hangi hata türünü kapatırsak açabiliriz” konusuna kayar.

Bildirimleri ve cevapları tabloda tutuyorsan ilk hesap tek sorguyla çıkar:

```sql
WITH week AS (
  SELECT
    (SELECT COUNT(DISTINCT user_id) FROM answers
      WHERE created_at >= :week_start AND created_at < :week_end) AS active_users,
    (SELECT COUNT(*) FROM reports
      WHERE created_at >= :week_start AND created_at < :week_end) AS reports
)
SELECT
  active_users,
  reports,
  FLOOR(70 * :weekly_capacity * active_users / (100.0 * NULLIF(reports, 0))) AS max_active_users
FROM week;
```

Hiç bildirim yoksa sorgu boş döner. Bunu sınır yok diye okumamak gerekir. Bildirimler o hafta için bir sınır vermez ve başka bir kanıt yoksa grup olduğu gibi kalır.

Bu düşüncenin akrabaları var. Google’ın SRE ekibi hata bütçesi aşılınca yeni sürümleri durduruyor. Eurokommerz’in yayımladığı bir yayma planı, sonraki gruba geçmeden yanlış cevap bildirimlerinin kapanmasını istiyor. ActiveWizards da kuyrukların yeni yükü kaldırıp kaldıramayacağına bakmayı öneriyor. Benim eklemek istediğim, kapıyı açık ya da kapalı diye bırakmayıp sonraki grubun büyüklüğünü bu kapasiteden hesaplamak.

Zayıf tarafı belli: insanlar bildirmeyi bırakırsa formül daha büyük bir gruba izin verir. Bu yüzden her hafta rastgele seçilen cevapları da biri okumalı. Örneklemdeki hata oranını kişi başına düşen haftalık cevap sayısıyla çarpınca bildirim oranıyla karşılaştırılabilir bir sayı çıkar. Hesapta ikisinden büyük olanı kullanırım. Yüzde 70 de ölçülmüş bir değer değil, başlangıç payı. Hesabı gerçek bir yayında sınanmış bir yöntem olarak değil, denenebilecek bir öneri olarak yazıyorum.

## Küçük bir denemede ne çıktı

Hesabı Python ve SQL ile küçük bir demoya çevirdim. Demo, kurgu bir şirketin dört haftasıyla bilgisayarımda, komut satırında ve Chrome’da denendi. Yukarıdaki senaryo burada da 70 kişi verdi.

En belirgin fark bildirimler azaldığında çıktı. Aynı 40 kişi haftada 12 yerine 3 bildirim gönderince, yalnız bildirimlere bakan hesap 280 kişiye izin verdi. Aynı haftada rastgele okunan 50 cevabın 4’ü yanlıştı. Bu oran 200 cevabın tamamında yaklaşık 16 yanlış demek ve sınırı 52 kişiye indiriyor.

Hiç bildirim gelmeyen ve örneklem de okunmayan haftada demo sayı vermiyor ve grubun olduğu gibi kalmasını söylüyor. Temiz çıkan küçük bir örneklem de yetmiyor. 5 cevap okuyup hata görmemek, gerçek hata oranının yüzde 45’e kadar çıkabileceği ihtimalini ortadan kaldırmıyor. 50 cevapta bu sınır yüzde 6’ya iniyor (yüzde 95 güvenle).

Dört haftanın hepsi uydurma ve içinde gerçek kullanıcı yok. Deneme hesabın nasıl davrandığını gösteriyor, gerçek bir yayında doğru grup büyüklüğünü verip vermediğini göstermiyor.

## İlk ay için dört adım

- Pilot grubuna birkaç şüpheci al. Aracı seven kişi yanlış cevabı hoş görebilir, şüpheci nerede takıldığını söyler.
- Her cevabın altında kaynak belgeyi göster ve yanlış cevabı tek tıkla bildirme yolu koy. Bildirime bakacak kişinin adı baştan belli olsun.
- Kayıt kapanınca bildiren kişiye ne değiştiğini yaz. Belge eskiyse belgeyi, arama yanlış belgeyi getirdiyse aramayı düzelt ve soruyu test setine ekle.
- Kullanıcıya cevabı düzeltme imkânı ver. Dietvorst ve arkadaşlarının sonraki çalışmasında, değiştirilemeyen modeli seçenlerin oranı yüzde 32 iken tahmini biraz değiştirebilenlerde bu oran yüzde 73 ile 76 arasına çıktı.

Jarvis Eylül 2026’da ekibinin kullanım miktarıyla değil, projenin canlıya çıkıp gerçek bir ölçüyü değiştirmesiyle değerlendirildiğini söyledi. Kurum içi bir asistanda o ölçülerden biri, bildirilen yanlışların kaçının bir insandan cevap aldığı olabilir. İkinci hafta kullanım düştüğünde ilk açacağım liste bu olurdu.
