# Tasarım: görünüm ve davranış

Bu belge uygulamanın nasıl göründüğünü ve her düğmenin ne yaptığını anlatır. Kodu `parcalar/` altındadır:
görünüm `stil.css`, ekranların HTML'i `sayfa-govde.html`, davranış `js/12-yardimci.js` … `js/17-baslat.js`.
Ekran görüntüleri `docs/ekranlar/` klasöründe (telefon boyu, 390 px, Türkçe arayüz, ana karakter Tereza; liste en
sonda). **Görüntülerdeki ders metinleri eski müfredattan** (21 ders); yalnızca görünüm ve davranış için bakılır. Yeni
içerik `icerik/mufredat.json`'dan gelir.

Bu tasarım proje sahibinin son kararıdır: yeni içerik bu görünüme yerleştirilir, görünüm içeriğe göre değiştirilmez.
Bir şey değişecekse önce proje sahibine sorulur, sonra bu belge de güncellenir.

## 1. Genel ilkeler

- **Telefon önce.** Tek sütun, en fazla 460 px genişlik, iki yanda 28 px boşluk (`.app`, `--gut-l/--gut-r`).
  Çentikli telefonlarda üst ve alt güvenli alan (`env(safe-area-inset-*)`) korunur.
- **Her ekran tek iş.** Üstte ortak bölüm, ortada içerik, altta düğmeler.
- **Kendiliğinden geçiş yok.** Doğru cevap verilince ekran değişmez; kullanıcı sonucu görür, sonra düğmeyle geçer.
  Bir bölümün son kartında "Sonraki"ye basınca sıradaki bitmemiş bölüm açılır.
- **Arayüz Çekçeye sabitlenmez.** Bütün yazılar `T()` ile çevrilir (`00-dil.js`); başka bir kurs (ör. İngilizce) aynı
  arayüzü kullanabilmeli.

## 2. Renkler ve yazı

Renkler `stil.css` başında değişken olarak tanımlı; başka yerde renk kodu yazılmaz.

| Değişken | Değer | Nerede |
|---|---|---|
| `--paper` | `#F4ECD8` | krem kâğıt zemin (hafif nokta dokusu ve kenarlara doğru koyulaşma) |
| `--card` | `#FBF6E9` | kartlar, kutular |
| `--ink` / `--ink-2` / `--muted` | `#151515` / `#3E3A34` / `#5A554D` | yazı |
| `--line` / `--line-2` | `#D8CBAE` / `#E2D6BC` | çizgiler |
| `--accent` | `#C8361E` | **kırmızı** (aşağıdaki sınırlı yerlerde) |
| `--ok` / `--ok-bg` | `#2F6B3A` / `#E2EAD2` | **yeşil**: doğru cevap |

- **Kırmızı yalnızca şunlarda:** şu anki bölümün háček işareti, cümlede háček'li harf, ana (kırmızı) düğme,
  yanlış cevap işareti (✗, kırmızı alt çizgi, yanlış harf).
- **Yazı tipleri (Google Fonts):** başlıklar ve büyük Çekçe cümleler **Fraunces** (serif), gövde **IBM Plex Sans**,
  okunuş **IBM Plex Mono**.
- **Görünüm (Ayarlar › Görünüm):** varsayılan **Krem kâğıt**; telefon ya da Claude karanlık modda olsa da kâğıt kalır.
  **Gece** her zaman koyu, **Telefona uy** telefonun temasını izler. Seçim bu cihazda saklanır (`cz-tema`).

## 3. Ortak üst bölüm (her ekranda)

`#lbar`, ekranın üstüne yapışık:

1. **Satır 1:**
   - Solda ders adı (`#lbTitle`, ör. "1 · Yeni komşu"); dokununca ders özeti ya da sonucu açılır.
   - Sağda sayaç (`#dayBtn`, ör. "1 / 29"); dokununca **Dersler** listesi açılır.
   - En sağda ayarlar düğmesi (`#prefBtn`).
2. **háček şeridi (`#strip`, `renderStrip`):** beş bölüm yan yana: **Söyle · Oku · Konu · Yaz · Dinle**.
   - Her birinin üstünde bir háček `ˇ` işareti: gri = başlanmadı, koyu = bitti, kırmızı = şu an açık olan.
   - Dokununca o bölüm açılır.
   - Ders bitince şeridin sonuna **Sonuç** sekmesi eklenir; ders sonucuna her bölümden tek dokunuşla dönülür.
3. **Geçiş notu (`#flowNote`):** bölüm değişince kısa süre "Sıradaki bölüm: X" görünür.

## 4. Ders akışı

- **Sıra:** her ders beş bölümden oluşur: **Söyle → Oku → Konu → Yaz → Dinle**.
- **Açılış:** uygulama kaldığın dersle (`cz-ders`, bu cihazda) ve o dersin ilk bitmemiş bölümüyle açılır.
- **Serbest açma:** bölümler sırayla zorunlu değil; şeritten istenen bölüm açılır.
- **"Devam et" ve "Sıradaki bölüm":**
  - "Devam et" ilk bitmemiş bölümü açar.
  - Konu ve Dinle'nin sonunda "Sıradaki bölüm: X" düğmesi var. Ders bittiyse aynı düğmede "Ders sonucunu gör" yazar.
- **Dersler listesi (alttan açılan sayfa, `#shDers`):** bütün derslerin düz listesi (numara, başlık, altında küçük konu);
  her dersin yanında ilerleme işareti. Listenin başında karışık tekrar ("En zayıf kartlar").
- **Takvim yok:** ders tarihe bağlı değil; kullanıcı istediği hızda ilerler.

## 5. Bölümler

### 5.1 Söyle (`#telaffuz`, `13-telaffuz.js`)

- **Kart düzeni:**
  - Üstte hoparlör düğmesi ve sayaç (ör. 3 / 12).
  - Ortada büyük Çekçe cümle; háček'li harfler kırmızı.
  - Altında küçük Türkçe (ya da İngilizce) anlamı.
  - Okunuş Söyle'de görünmez; kelime kartında görünür.
- **Düğmeler:** **Önceki · kırmızı Söyle · Sonraki** ekranın ortasında yan yana. Yerleri bir kez belirlenir: klavye
  açılınca hiçbir şey yer değiştirmez.
- **Söyleme:** artifact'ta mikrofon izni yok. Kırmızı düğme görünmez bir dikte kutusunu (`#heard`) açar, kullanıcı
  klavyenin mikrofonuyla söyler.
  - Yazılan metin görünmez; cümlenin kelimeleri söylerken **yeşil** (doğru) ya da **kırmızı** (yanlış) olur.
    Yakın söylenen kelimede yalnızca yanlış harf kırmızıdır.
  - Hepsi doğruysa son kelimenin yanında yeşil yuvarlak **✓** çıkar, kırmızı düğme **Tekrar** olur ve Sonraki öne çıkar.
- **Kalıcılık:** doğru söylenen cümle kalıcıdır (`P[ders].sv`); geri dönünce yeşil kelimeler ve ✓ görünür, düğme Tekrar.
- **Sonraki:** dikte kullanılmadıysa kartı tamam sayar (kayıt zorunlu değil).
- **İpucu satırı:** en altta cümledeki her özel harf için bir ipucu (`KURS.ipucu`, `17-akis.js`), ör.
  "ř: Çekçeye özgü ses…".
- **Kaçırılan kelimeler:** `P[ders].sm`'de toplanır; ders sonucunda gösterilir.

### 5.2 Oku (`#panelRead`, `14-okuma.js`)

- **İki bölüm:** Metin ve Sorular (üstte iki sekme: `#rdSegT`, `#rdSegQ`, yanında sayaç).
- **Metin:**
  - Konuşmalı okuma metni; konuşanın adı ayrı satırda küçük büyük harf, cümle büyük serif.
  - Satırın sağında ▶ (o satırı okur) ve TR (o satırın çevirisi).
  - Kelimeye dokununca kelime kartı açılır.
  - Altta üç yuvarlak düğme: **Dinle · kırmızı Sorulara geç · Çeviri (Aa)**.
- **Sorular ekranının alt düğmeleri:** **Metin · kırmızı Bitir · Baştan**. Bitir sıradaki bölüme geçer.
- **Sorular:** alt alta liste, üç tür:
  1. **Çekçe sorular** (`Otázky`): metne göre Çekçe cevap yazılır; kısa cevap yeter. Sorunun çevirisi "TR" ile görünür.
  2. **Boşluk doldurma** (`Doplňte`): metindeki cümlelerden eksik kelime. Bu sorular metinden kendiliğinden üretilir
     (`clozeItems`); içerik dosyasında yazılmaz.
  3. **Pravda / Nepravda:** cümle metne göre doğru mu? İki düğme.
     - Seçilen düğme doğruysa yeşil ✓, yanlışsa kırmızı ✗.
- **Kontrol et** (kırmızı) her yazılı sorunun altında:
  - Doğru cevapta yalnızca yazı kutusu yeşil olur, sağında yeşil ✓ görünür.
  - Yanlışta alt çizgi kırmızı olur, sağında kırmızı ✗ görünür; düğme **Tekrar dene** olur.
  - Renk, yeniden kontrol edilene kadar kalır.
- **Yardım düğmeleri:** Kontrol et'in altında küçük yuvarlak kenarlı **TR · İlk harfler · Cevabı göster**.
- **Sonuç kutusu:** kontrol edince sorunun altında açılır.
  - Doğruda: "Doğru!", puan (%100), cevap ve okunuşu.
  - Yanlışta: "Bir daha dene", puan, "Senin yazdığın" (yanlış harfler üstü çizili) ve kısa açıklama.
- **Yanlışı silme:** kırmızı ✗'e ya da "Tekrar dene"ye dokunmak yanlış yazıyı siler ve kutuya odaklanır
  (`okMark`, `okClear`).
- **Çekçe harfler:** harf tuşları gizli başlar; "ˇ Çekçe harfler" düğmesiyle açılır (á č ď é ě í ň ó ř š ť ú ů ý ž).

### 5.3 Konu (`#panelKonu`, `16-konu.js`)

- **Anlatım:** başlık, kısa açıklama, örnek tablosu, dille karşılaştırma notu, "Akılda tut" maddeleri, sık yapılan hata,
  örnek cümleler, ek bölümler.
- **Örnek tablosu:** üç sütun, başlıkları **Çekçe · Not · Türkçe** (İngilizce arayüzde Czech · Note · English). Not
  sütununda müfredattaki not durur (ör. "mít + -i hâli", "kalıp"); not boşsa okunuş yazılır (Plex Mono).
  `09-konu.jpg`'de bu sütunun eski başlığı ("Okunuş") görünür.
- **Sorular (`mcQuiz`, `12-yardimci.js`):** "Kendini dene" başlığı ve sayaç (ör. 1/2). Çoktan seçmeli; seçenekler
  alt alta yuvarlak kenarlı kutular. Seçenek sırası karışık, ama her açılışta aynı.
  - Seçim önce yalnızca işaretlenir.
  - Kırmızı **Kontrol et** ile kaydedilir: doğru seçilen kutu yeşil ✓, yanlış kırmızı ✗ (sayfa yeniden açılınca da).
  - Yanlış varsa düğme **Tekrar dene** olur: yanlışların işareti silinir, yeniden seçilip kontrol edilir.
  - Altta ayrı sonuç kutusu yok; değerlendirme ders sonunda.
- **Bitiş:** en altta "Sıradaki bölüm: X" düğmesi.

### 5.4 Yaz (`#panelWrite`, `15-yazma.js`)

- **Üst satır:** sayaç (ör. 1 / 7) ve sağda baştan başlatma simgesi.
- **Tek kart:**
  - Soru (Türkçe ya da İngilizce cümle, hep iki satır yüksekliğinde) ve altında yazı kutusu ("Çekçesini yaz").
  - Kutunun altında yan yana: **"ˇ Çekçe harfler"** (açılınca harf tuşları tek satır) ve **İpucu**.
- **İpucu:** her dokunuşta bir sonraki düzeye geçer:
  1. her kelimenin ilk harfi ve uzunluğu,
  2. karışık kelimeler,
  3. cevap,
  4. kapalı.
- **Düğmeler:** **Önceki · kırmızı Kontrol et · Sonraki** (`#wCtl`, açık kartın içine taşınır). Söyle ile aynı boy ve
  hizada: kırmızı düğme şeridin 221 px altında.
- **Sonuç:**
  - Doğruda kutu yeşil ve ✓.
  - Yanlışta kırmızı ve ✗, düğme **Tekrar dene**; sonuçta harf düzeyinde renkli işaret (yanlış harf kırmızı ve üstü çizili).
  - ✗ ya da "Tekrar dene" yanlış yazıyı siler.
- **Claude kontrolü:** "Claude'a sor" düğmesi yok; yanlış görünen ama farklı yazılmış olabilecek cevaba Claude
  kendiliğinden bakar (varsa).

### 5.5 Dinle (`#panelDinle`, `07-dinle.js`)

- **Üst:** başlık (Çekçe), ders, kısa sahne açıklaması.
- **Karakter kartları:** Çekçe (`KADRO[].cz`); dokununca Türkçe ya da İngilizce tanıtım.
- **Oynatıcı:** üç yuvarlak düğme **Baştan · kırmızı Dinle · Metni göster**, üstte süre (0:00 / 0:30). Düğmeler metnin
  üstünde; kaydırınca üst bölümün altında yapışık kalır (`--lbarh`).
- **Anlatım:** her dinleme **tek kişinin anlattığı** yaklaşık 30–40 saniyelik bir anlatım. Metin satır satır, okunan satır
  vurgulu.
- **Ek bölümler:**
  - "Önemli kelimeler": Çekçe kelime, altında okunuş, yanında anlam.
  - Sorular: Konu ile aynı `mcQuiz` davranışı.
  - "Sıradaki bölüm" düğmesi.

## 6. Ders sonucu (`#vHome` içinde `#homeAn`)

Ders bitince ders ekranında değerlendirme (`lessonScores`, `renderAnalysis`):

- **Başlık:** dersin büyük başlığı, altında konu.
- **Bölüm çubukları:** beş bölüm alt alta (ör. "Söyle · MLUVENÍ · %90"), her birinin altında ince çubuk.
- **Toplam puan:** büyük serif yüzde ve kısa yorum: ≥90 "Çok iyi!…", ≥70 "İyi gidiyor…", altı "Bir kez daha tekrar…".
- **En iyi bölüm / zorlanılan bölüm.**
- **Söyle'de kaçırılan kelimeler:** dokununca kelime kartı açılır ve okunur.
- **Zayıf bölüm:** "X bölümünü tekrar et" düğmesi.
- **Sıradaki ders:** kullanıcı **"Sıradaki ders"** ile geçer (kendiliğinden geçmez).
- **Alt düğmeler:** **Dersler · kırmızı Sıradaki ders · Ayarlar**. Ders bitmemişse ortadaki düğme "Devam et"tir.

## 7. Kelime kartı (alttan açılan sayfa, `#shWord`)

Metindeki herhangi bir Çekçe kelimeye dokununca açılır:

- kelime,
- okunuş (hecelere ayrılmış, Plex Mono, `hece(okunus(w))`),
- dinle düğmesi,
- Türkçe anlam ve altında İngilizcesi,
- tür ve sözlük hâli (ör. çekimli fiilin mastarı),
- varsa not.

Anlamı olmayan kelimede kart boş açılır; bu yüzden metinlerdeki **her** kelimenin sözlükte karşılığı olmalı.

## 8. İlk açılış ve ayarlar

- **İlk açılış (`#onb`, `openPrefs(true)`):** "Hoş geldin!" ekranı.
  - **Dil:** Türkçe / English (seçince ekran hemen o dilde yeniden yazılır).
  - **"Çekçeyi nasıl konuşacaksın?":** Kadın olarak (ana karakter Tereza) / Erkek olarak (ana karakter Martin).
  - Kısa not: Çekçede kadın ve erkek bazı kelimeleri farklı söyler (Jsem architektka / Jsem architekt).
  - Alttaki yuvarlak kırmızı düğme **Başla**.
  - Seçenekler yuvarlak kenarlı; seçilinin önünde kırmızı háček.
- **Ayarlar (`#shSet`, "Ayarlar · nastavení"):**
  - **Dil ve karakter:** aynı seçim ekranı, "Kaydet / Vazgeç"; ilerleme silinmez.
  - **Okuma hızı:** sesli okumanın hızı.
  - **Görünüm:** Krem kâğıt / Gece / Telefona uy.
  - **Söyle:**
    - **Karışık deste:** başlanan derslerden en zayıf 12 kart.
    - **Okunuşu gizle (kendini sına).**
    - **"Söyleme kısmı nasıl çalışır?":** telefona Çekçe klavye ekleme ve dikte açma adımları (Android, iPhone).
  - **Senkron durumu:** "Bu cihazda saklanıyor" ya da hesapla senkron.

## 9. Düğme dili (bütün ekranlarda aynı)

| Durum | Görünüm |
|---|---|
| Ana iş (Söyle, Kontrol et, Başla, Kaydet) | kırmızı dolu yuvarlak düğme |
| Yanlıştan sonra | aynı düğme **Tekrar dene** (simgesi döner ok) |
| Doğru cevap | yeşil kutu/zemin + yeşil yuvarlak ✓ |
| Yanlış cevap | kırmızı alt çizgi / kırmızı ✗ (✗'e dokununca yanlış yazı silinir) |
| Seçmeli soru doğru / yanlış | seçilen kutu yeşil ✓ / kırmızı ✗ |
| Önceki / Sonraki | çerçeveli yuvarlak düğme, altında küçük yazı |

Yeni bir alıştırma türü eklenirse bu tablodaki davranışa uymalı.

## 10. Ekran görüntüleri (`docs/ekranlar/`)

| Dosya | Ne gösterir |
|---|---|
| `01-ilk-acilis.jpg` | ilk açılış: dil ve "Çekçeyi nasıl konuşacaksın?" |
| `02-soyle.jpg` | Söyle, başlangıç |
| `03-soyle-dogru.jpg` | Söyle, doğru söylenmiş: yeşil cümle, ✓, düğme Tekrar, Sonraki öne çıkmış |
| `04-soyle-yanlis-harf.jpg` | Söyle, yakın söylenmiş: yanlış harf kırmızı |
| `05-oku-metin.jpg` | Oku, metin |
| `06-oku-sorular-dogru.jpg` | Oku, Çekçe soru doğru: yeşil kutu, ✓, sonuç kutusu |
| `07-oku-sorular-yanlis.jpg` | Oku, yanlış: kırmızı alt çizgi, ✗, Tekrar dene |
| `08-oku-pravda-nepravda.jpg` | Pravda / Nepravda: doğru seçim yeşil ✓, yanlış kırmızı ✗ |
| `09-konu.jpg` | Konu anlatımı ve tablo |
| `10-konu-sorular.jpg` | Konu soruları kontrol edilmiş: yeşil ✓, kırmızı ✗, Tekrar dene, Sıradaki bölüm |
| `11-yaz.jpg` | Yaz, boş kart |
| `12-yaz-ipucu.jpg` | Yaz, ipucu (karışık kelimeler) |
| `13-yaz-yanlis.jpg` | Yaz, yanlış: kırmızı ✗, harf düzeyinde işaret, Tekrar dene |
| `14-yaz-dogru.jpg` | Yaz, doğru: yeşil kutu, ✓, Sonraki öne çıkmış |
| `15-dinle.jpg` | Dinle: başlık, oynatıcı, önemli kelimeler |
| `16-dinle-sorular.jpg` | Dinle soruları |
| `17a-ders-sonucu.jpg` | ders sonucu: bölüm çubukları, şeritte Sonuç sekmesi |
| `17b-ders-sonucu-degerlendirme.jpg` | toplam puan, en iyi / zorlanılan bölüm, kaçırılan kelimeler, Sıradaki ders |
| `18-dersler.jpg` | Dersler listesi |
| `19-kelime-karti.jpg` | kelime kartı |
| `20-ayarlar.jpg` | ayarlar |
