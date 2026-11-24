# Uygulama nasıl çalışır

## 1. Kullanıcı gözünden

1. **İlk açılış:** "Hoş geldin!" ekranında arayüz dili (Türkçe / English) ve "Çekçeyi nasıl konuşacaksın?"
   (Kadın olarak → ana karakter **Tereza**, Erkek olarak → **Martin**) seçilir.
   - Ad ve memleket (Kanada, Toronto) iki dilde de aynıdır. Dil yalnızca arayüzü ve çevirileri değiştirir.
   - Cinsiyet, alıştırmalardaki Çekçe biçimleri değiştirir (architektka / architekt, ráda / rád, byla / byl).
2. **Ders:** uygulama kaldığın dersin ilk bitmemiş bölümüyle açılır. Her ders beş bölüm:
   **Söyle → Oku → Konu → Yaz → Dinle**.
   - Bölümler üstteki háček şeridinden serbestçe açılır.
   - Bir bölümün sonunda bir sonraki bitmemiş bölüme geçilir.
3. **Ders sonu:** beş bölüm bitince değerlendirme gelir (puan, en iyi ve zayıf bölüm, kaçırılan kelimeler).
   Sıradaki derse kullanıcı "Sıradaki ders" ile geçer.
4. **Dersler listesi:** üstteki sayaçtan bütün dersler; istenen ders açılır. Takvim yok.
5. **Kelime kartı:** metindeki her kelimeye dokununca anlamı, okunuşu, sözlük hâli ve sesi.

Görünüm ve her düğmenin davranışı: `docs/tasarim.md`.

## 2. Teknik yapı

Uygulama tek bir HTML dosyasıdır (`index.html`). Claude'da **artifact** olarak yayınlanır, telefonda claude.ai
bağlantısıyla açılır.

### 2.1 Parçalar ve birleştirme

`index.html` elle düzenlenmez; `parcalar/` altındaki dosyalardan `scripts/birlestir.sh` ile üretilir:

```
sayfa-bas.html  +  <style> stil.css </style>  +  sayfa-govde.html  +  <script> js/*.js (ad sırasıyla) </script>  +  sayfa-son.html
```

- **Ortak kapsam:** JS dosyaları ad sırasıyla tek `<script>` içinde birleşir ve aynı kapsamı paylaşır. Sıra önemlidir:
  önce veri, sonra veriyi kullanan kod.
- **İşaret satırları:** her JS dosyası belli bir ilk satırla başlar. `scripts/bol.sh` tek dosyayı bu işaretlere göre
  yeniden parçalara böler; ilk satırları değiştirme. Yeni dosya eklenirse `bol.sh`'deki işaret listesine de eklenir.
- **Kontrol:** `scripts/birlestir.sh --kontrol`, index.html'in parçalarla aynı olup olmadığını söyler.

| Dosya | Görev |
|---|---|
| `js/00-dil.js` | arayüz dili (`DIL`) ve cinsiyet (`CINS`) seçimi, `T()` çeviri, `UI_DIL.en` arayüz çevirileri |
| `js/01-karakter.js` | ana karakter (`HEROES` → `HERO`): Tereza / Martin, Çekçe hâlleri, memleket; yer tutucuları dolduran `heroText` |
| `js/02`–`05` (üretilir: `scripts/donustur.rb`) | ders içeriği: `L`, `PSETS`, `KONU`, `KADRO`, `DINLE`, `HERO_V`, İngilizce çeviriler `CEVIRI.en` |
| `js/06-veri-hazirla.js` | çevirileri uygular (`applyCeviri`), yer tutucuları doldurur, `DBY` |
| `js/07-dinle.js` | Dinle ekranı ve oynatıcı |
| `js/08-ilerleme.js` | cevap karşılaştırma, ilerleme (`P`), senkron, Claude kontrolü (`sampleFn`) |
| `js/09-ses.js` | Çekçe ses seçimi, karakter sesleri, sesli okuma, okunuş kuralları (`okunus`) |
| `js/10-sozluk.js` (üretilir: `scripts/donustur.rb`) | `GLOSS`, `GLOSS_EN`, `LEMMA`, `INF`: kelime kartının sözlüğü |
| `js/11`–`16` | kelime kutusu, yardımcılar (`mcQuiz`), Söyle, Oku, Yaz, Konu ekranları |
| `js/17-akis.js` | `KURS` (ders adları, harfler, telaffuz ipuçları), `STEPS` (beş bölüm), şerit, ders sonucu, kelime kartı, ekran geçişleri |
| `js/17-baslat.js` | açılış, olaylar, ilk açılış / ayarlar ekranı |

İçeriğin `icerik/mufredat.json`'dan bu dosyalara nasıl aktarılacağı: `docs/mufredat-esleme.md`.

### 2.2 İlerleme ve senkron

| Kayıt | Nerede | Ne tutar |
|---|---|---|
| `P` | `localStorage` `cz-okuma-yazma-v3` | kalıcı ilerleme, yalnızca en iyi sonuç |
| `S` | bellek | o oturumun cevapları; sayfa her açılışta boş başlar |
| tercihler | `localStorage` `cz-prefs` | dil, cinsiyet, zaman damgası |
| cihaz ayarları | `cz-ders` (açık ders), `cz-tema`, `cz-okuma-yazma-rate`, `cz-hideOk` | yalnızca bu cihazda |

**P'nin anahtarları:**
- `P['g1']` … ders kartları:
  - `t` → Söyle puanları
  - `sv` → doğru söylenenler
  - `sm` → kaçırılan kelimeler
  - `cq` / `cl` / `tf` → Oku
  - `w` → Yaz
- `P['k1']` … Konu soruları.
- `P['dg1']` … Dinle soruları.

**Senkron (`initSync`):** artifact'ın `user` ve `db` yetenekleriyle ilerleme `data/users/<kullanıcı>/progress-v3`
belgesine yazılır. Telefon ve bilgisayar aynı claude.ai hesabıyla açılınca ilerleme birleşir: `mergeLocal` en iyi
sonucu tutar. Tercihlerde en yeni seçim kazanır.

**Claude kontrolü (`initSample`):** `sample` yeteneği varsa, yanlış görünen ama farklı yazılmış olabilecek cevaba Claude
kısa bir değerlendirme yazar. Yetenek yoksa bu kısım gizlenir, uygulama yine çalışır.

**Yetenekler:** yeni artifact ilk yayınlanırken `db`, `user` ve `sample` yetenekleri tanımlanmalı
(`artifact-capabilities` becerisi). Sonraki yayınlarda `capabilities` verilmez; verilirse senkron kopabilir.

### 2.3 Ses

- **Bugün:** tarayıcının Çekçe sesi (`speechSynthesis`, `09-ses.js`). Her karakterin perdesi ve hızı `KADRO[].v`'de,
  ana karakterinki `HERO_V`'de (cinsiyete göre).
- **Ses yoksa:** telefonda Çekçe ses yoksa ayarlarda nasıl indirileceği anlatılır. Windows'ta Edge önerilir;
  "Edge'de aç" düğmesi `ART_URL`'yi kullanır.
- **Plan:** sabit ses Google Chirp 3 HD: **Sulafat** (kadın) ve **Sadachbia** (erkek). Ses dosyaları üretilip uygulamaya
  gömülecek (henüz yapılmadı).

### 2.4 Cevap karşılaştırma

`08-ilerleme.js` cevabı kabul edilen bütün doğru cevaplarla karşılaştırır:
- büyük/küçük harfe ve noktalamaya bakmaz,
- harf farkına göre puan verir (`compare`, `bestCompare`),
- eksik aksanı (háček, čárka, kroužek) cevabın üstüne kırmızıyla ekler.

Sayılar yazıyla da kabul edilir (`numCz`).

## 3. Yayınlama ve doğrulama

1. **Önce deneme:** her değişiklik önce ayrı bir **deneme artifact'ında** denenir. Proje sahibi onaylamadan asıl uygulamaya
   yayınlanmaz.
2. **Birleştir:** `scripts/birlestir.sh` ile `index.html` üretilir.
3. **Yerel deneme:** sayfa yerel bir sunucudan açılır, telefon genişliğinde (375 px) Türkçe ve İngilizce, kadın ve erkek
   denenir. Tarayıcı paneli büyük `file://` sayfalarını açmaz; küçük bir yerel sunucu kullan.
4. **Yayınla:** Artifact aracıyla `file_path: index.html` ve uygulamanın `url`'si. İlk yayından sonra `capabilities`
   verilmez, `force` hiç kullanılmaz.
5. **Doğrula:** artifact yeniden okunur (`read`, `path: index.html`), indirilen dosya `index.html` ile birebir aynı olmalı
   (`scripts/sync-check.sh <indirilen dosya>`).
6. **Kaydet:** `artifact.json`'a artifact bağlantısı, yeni `version` ve `sha256` yazılır, sonra commit.
   Push yalnızca proje sahibinin onayıyla.
