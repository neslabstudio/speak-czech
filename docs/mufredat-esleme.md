# Müfredat → uygulama eşlemesi

Bütün içerik tek dosyada: `icerik/mufredat.json` (29 ders, her metin `cs` / `tr` / `en`). Uygulama içeriği
`parcalar/js/02`–`05` ve `10` dosyalarından okur; bu dosyalar **elle yazılmaz**, `mufredat.json`'dan bir dönüştürücüyle
üretilir: `/usr/bin/ruby scripts/donustur.rb` (`--kontrol` yalnızca güncel mi diye bakar). Müfredat ya da sözlük eki
(`icerik/sozluk-ek.json`) değişince dönüştürücü yeniden çalıştırılır, sonra `scripts/denetim.rb`.

Dönüştürücüyü yazmanın en az riskli yolu, aşağıdaki **bugünkü veri biçimlerini aynen üretmektir**: o zaman ekran kodu
(`07`, `11`–`17`) değişmeden çalışır ve görünüm birebir korunur.

## 1. Dosyanın genel yapısı

```
{ name, version, format: [...açıklamalar...],
  hero: { female:{name:"Tereza",vocative:"Terezo"}, male:{name:"Martin",vocative:"Martine"} },
  speakers: { S:"{A}", J:"Jakub", N:"paní Nováková", V:"Věra", T:"Tomáš", D:"pan Dvořák", K:"Klára",
              P:"Petr", C:"Číšník", DR:"Doktorka", KL:"Klientka" },
  characters: [ {key, speaker, name, age, role{cs,tr,en}, job{…}, about{…}, likes{…}, style{…}} ×11 ],
  lessons: [ {no, title{cs,tr,en}, topic{tr,en}, place{tr,en}, scene{tr,en}, note{tr,en},
              speak[], reading[], words[], readingQuestions[], trueFalse[], grammar{tr,en},
              writing[], listening{…}} ×29 ] }
```

## 2. Alan alan eşleme

Ders numarası `no` → uygulamada `day` ve anahtar `g<no>` (ilerleme `P['g1']`…, dinleme `id:'g1'`…).

### Söyle → `PSETS` (`03-telaffuz-veri.js`, ilk satır `const PSETS = [`)

| mufredat.json | PSETS | İngilizce (`05-en-telaffuz.js`, `CEVIRI.en.P[day]`) |
|---|---|---|
| `topic.tr` | `{day, t}` | `t` ← `topic.en` |
| `speak[i].cs`, `.tr` | `p[i] = [cs, okunuş, tr]` | `p[i]` ← `speak[i].en` |

Okunuş müfredatta yok: `p[i][1]` boş kalır, `13-telaffuz.js` okunuşu her dilde `okunus()` kurallarıyla (`09-ses.js`)
üretir.

### Oku → `L` (`02-dersler-veri.js`, ilk satır `const L = [`)

| mufredat.json | L | İngilizce (`05-en-dersler.js`, `CEVIRI.en.L[day]`) |
|---|---|---|
| `topic.tr` | `{day, t}` | `t` ← `topic.en` |
| `reading[i]` `{speaker, cs, tr}` | `lines[i] = ["Etiket: cs", "Etiket: tr"]` | `lines[i]` ← `"Etiket: en"` |
| `readingQuestions[i]` `{cs, tr, answers}` | `cq[i] = [cs, tr, answers]` | `cq[i]` ← `en` |
| `trueFalse[i]` `{cs, answer, tr}` | `tf[i] = [cs, answer, tr]` (metinde "Konuşan: …" zaten var) | `tf[i]` ← `en` |
| `writing[i]` `{tr, answers}` | `w[i] = [tr, answers]` | `w[i]` ← `en` |

**Konuşan etiketi:** okuma satırının başına gelir, Türkçe ve İngilizce satırda kendi dilinde yazılır:
- **Ana karakter (S):** `{A}`.
- **Kadro:** `KADRO[].label || name`, ör. `Paní Nováková`, `Pan Dvořák`, `Číšník`, `Doktorka`, `Klientka`.
- **Türkçe ve İngilizce karşılıklar:** müfredatın Pravda/Nepravda cümleleriyle aynı: `Nováková Hanım` / `Mrs Nováková`,
  `Bay Dvořák` / `Mr Dvořák`, `Garson` / `Waiter`, `Doktor` / `Doctor`, `Müşteri` / `Client` (`donustur.rb`: `ETIKET`).
  Ekranda yalnızca Çekçe etiket görünür; çeviriden etiket silinir.

`14-okuma.js` bu etiketi ayırıp konuşanı ayrı satırda gösterir.

**Boşluk doldurma** (`cl`) yazılmaz; uygulama okuma metninden üretir (`clozeItems`). Kişi adları boşluk olmasın diye
`14-okuma.js`'deki `NONAME` listesinde: kadro (doktorka, klientka, číšník dahil), Bobík, Micka ve çekimli hâlleri.

### Konu → `KONU` (`04-konu-veri.js`, ilk satır `const KONU=[`)

`grammar.tr` alanları bugünkü biçimle **aynı adlarda**: `t, what, rows, cmp, tips, err, ex, more, q`.

- `rows[i] = [Çekçe, not, çeviri]`: ekranda orta sütunun başlığı "Not" (İngilizcesi "Note"); not boşsa okunuş
  (`okunus()`) yazılır.

- `KONU[i] = {d: no, ...grammar.tr}`
- İngilizce (`05-en-konu.js`): `CEVIRI.en.K[i] = {d: no, ...grammar.en}`. İngilizce anlatım çeviri değil, ayrı yazıldı.
- `q[i] = [soru, [seçenekler]]`: **ilk seçenek doğru cevap** (uygulama karıştırarak gösterir).
- Ders sayısı `KONU.length`'ten gelir (`COURSE_DAYS`).

### Dinle → `DINLE` (`05-dinle-veri.js`, ilk satır `/* Dinleme: …`)

| mufredat.json `listening` | DINLE | İngilizce (`05-en-dinle.js`, `CEVIRI.en.D[id]`) |
|---|---|---|
| — | `id:'g<no>'`, `day: no` | |
| `seconds` | `sec` | |
| `title.cs` / `title.tr` | `title` / `ttr` | `ttr` ← `title.en` |
| `scene.tr` | `scene` | `scene` ← `scene.en` |
| `lines[i]` `{speaker, cs, tr}` | `lines[i] = [konuşan, cs, tr]` (konuşan: `0` = ana karakter, yoksa `KADRO` anahtarı) | `lines[i]` ← `en` |
| `words[i]` `{cs, tr}` | `words[i] = [cs, tr]` | `words[i]` ← `en` |
| `questions[i]` `{tr, options, answer}` | `q[i] = [tr, options]` (**doğru cevap başa alınır**: `options[answer]` ilk sırada) | `q[i]` ← `[en, options]` |

### Kadro → `KADRO` ve `HERO_V` (`05-dinle-veri.js`)

| mufredat.json `characters[i]` | KADRO[anahtar] | İngilizce (`CEVIRI.en.KADRO[anahtar]`) |
|---|---|---|
| `name` | `name` (+ `label` okuma etiketi, `short` kısa ad) | |
| `role.tr` / `role.cs` | `role` / `czr` | `role` ← `role.en` |
| `age` | `age` | |
| `job`, `about`, `likes`, `style` `.tr` | aynı adlarda | `.en` |
| aynılarının `.cs` | `cz:{job, about, likes, style}` | |

**Konuşan kodu → anahtar:**

| Kod | Anahtar | Not |
|---|---|---|
| J | `jakub` | |
| K | `klara` | |
| V | `vera` | |
| N | `novakova` | `label:'Paní Nováková'`, `short:'Nováková'` |
| P | `petr` | |
| T | `tomas` | |
| D | `dvorak` | `label:'Pan Dvořák'`, `short:'Dvořák'` |
| C | `cisnik` | |
| DR | `doktorka` | yeni |
| KL | `klientka` | yeni |
| S | — | ana karakter: KADRO'da yok, satırda `0`. `characters`'taki kartı (`key:"hero"`) yeni; gösterilecekse ekranda yeri açılmalı. |

**Ses ayarları (`v`, tarayıcı sesi; bugünkü değerler korunur):**

| Anahtar | `v` |
|---|---|
| `jakub` | `{m:true,p:.5,r:.92,mp:.9}` |
| `klara` | `{p:1.35,r:1.12,vi:1}` |
| `vera` | `{p:.95,r:.98,vi:1}` |
| `novakova` | `{p:.8,r:.86,vi:0}` |
| `petr` | `{m:true,p:.56,r:1,mp:1}` |
| `tomas` | `{m:true,p:.64,r:1.08,mp:1.12}` |
| `dvorak` | `{m:true,p:.44,r:.88,mp:.78}` |
| `cisnik` | `{m:true,p:.6,r:1.02,mp:.95}` |
| `doktorka`, `klientka` | yeni, kadın sesi: ör. `{p:1.0,r:.95,vi:0}` ve `{p:1.15,r:1,vi:1}` (denenip ayarlanır) |

Alanların anlamı: `m` erkek sesi, `p` perde, `mp` erkek sesiyle perde, `r` hız, `vi` kaçıncı kadın sesi.

Ana karakterin sesi: `HERO_V = HERO.g==='m' ? {m:true,p:.6,r:1,mp:1.05} : {p:1.08,r:1,vi:0}`.

### Ders adları → `KURS.dersAd` (`17-akis.js`)

- `DERS_AD = {1: title.tr, 2: …}` (`02-dersler-veri.js`); `17-akis.js`: `KURS.dersAd = DERS_AD`.
- İngilizcesi `05-en-dersler.js`'de `UI_DIL.en`'e `"title.tr": "title.en"` olarak eklenir; `dersAd()` `T()` ile çevirir.
- Ders adının altında küçük yazı `L.t`'den gelir (`dersAlt`).
- `title.cs` (Çekçe başlık) bugün ders listesinde kullanılmıyor; istenirse eklenir.

### Kelimeler → sözlük (`10-sozluk.js`, ilk satır `/* Çekçe kelime → Türkçe karşılık …`)

Kelime kartı metindeki **her** kelimenin karşılığını ister. Biçimler:

- `GLOSS["biçim"] = "Türkçe anlam"`: anahtar küçük harf, sayfadaki biçim (çekimli hâl dahil).
- `GLOSS_EN["biçim"] = "English meaning"`.
- `LEMMA["biçim"] = ["sözlük hâli", "v"|"n", "TR anlam", "EN anlam"]`: çekimli biçimden sözlük hâline.
- `INF = new Set([...mastarlar])`.

**Kaynaklar:**
- `lessons[].words` ve `listening.words`: sözlük hâlleri, `cs/tr/en`. Dönüştürücü bunlardan üretir (öncelik sırasıyla):
  tek başına duran kelime (`pes`; `nahoře / dole` ↔ `yukarıda / aşağıda` sırayla eşlenir), çekimli biçim (`běhat: běháte?
  běhám`, `voda (vodu)`: sözlük hâliyle aynı başlayan biçim `LEMMA` alır), kalıbın parçası (`dobré ráno` → *dobré*,
  *ráno* = "dobré ráno: günaydın").
- Metinlerdeki çekimli biçimler (ör. *Bobíkem, Torontu, jedeme*) ve listelerde olmayan kelimeler **elle** yazılır:
  `icerik/sozluk-ek.json`. Aynı biçim için ek kazanır. Her girişte `tr`, `en`, `lemma` (sözlük hâli; biçimin kendisi
  sözlük hâliyse `null`) ve `durum` (`taslak` = Claude yazdı, gözden geçirilmedi; `onayli` = proje sahibi onayladı).
  Sözlük hâllerinin anlamı ve türü (`v` fiil, `n` isim/sıfat/zamir) `lemmalar` altında; orada olmayan sözlük hâli
  müfredatın kelime listesinden alınır (ör. `běhat`). `10-sozluk.js`'de elle
  yazılanlar ayrı bir blokta (`Object.assign(GLOSS, …)`) durur.
- Kaba sayımla metinlerde, hiçbir kelime listesinde olmayan 100'den fazla kelime var (ör. *ahoj, super, všechno, život,
  chce, pije, muž, čte*). Bir kısmı bilerek "önce duyulur, sonra öğretilir". Bunlar sözlüğe "duyulan kelime" olarak
  girer; müfredat değişmez.

**Kelime sayısı:** ders başına 21–32 yeni kelime **bilerek** böyle (proje sahibinin kararı). Eski "günde en fazla 8–10 /
12–15" sınırı artık yok; denetim kelime sayısını değil, her kelimenin karşılığı olup olmadığını denetler.

## 3. Yer tutucular

| mufredat.json | Uygulama (`01-karakter.js`, `heroText`) | Yapılacak |
|---|---|---|
| `{A}` | `{A}` | aynı |
| `{A5}` | `{A5}` (Terezo / Martine) | aynı; diğer hâller `{A2}`…`{A7}` de hazır |
| `{A'in}` `{A'i}` `{A'e}` `{A'le}` | aynı | aynı |
| `{A'den}` `{A'lerin}` | aynı | `trEk` ve `heroText`'e eklendi (Tereza'dan / Martin'den, Tereza'ların / Martin'lerin) |
| `{kadın\|erkek}` (ör. `{architektka\|architekt}`, `{she\|he}`) | `{g:kadın\|erkek}` | dönüştürücü `g:` ekler |

Ad ve memleket her iki dilde aynı (`HEROES.tr` = `HEROES.en`, bkz. `01-karakter.js`): Tereza / Martin, Kanada, Toronto
(`{H:zeme2}` → Kanady, `{H:narod}` → Kanaďanka / Kanaďan).

## 4. Dönüştürürken düzeltilecekler

- **Türkçe yazım:** özel adlara gelen `-lı/-li` ekinde kesme işareti kullanılmaz. `tr` metinlerde 23 yer:
  - `Prag'lı` → `Praglı`
  - `Prag'lıyım` → `Praglıyım`
  - `Kanada'lıyım` → `Kanadalıyım`
  - `Kanada'lı` → `Kanadalı`
  - `Ostrava'lıyım` → `Ostravalıyım`

  Dönüştürücü düzeltir (`mufredat.json` değişmez). Aynı kural `Ostrava'lı` → `Ostravalı` ve `Brno'lu` → `Brnolu` için de
  uygulanır; toplam 26 yer. Hangi düzeltmenin kaç kez yapıldığını `donustur.rb` çalışınca yazar.
- **Dinleme kelimeleri:** derslerin çoğunda 6, ama 14. ve 26. derste 4, 28. derste 2, 29. derste 1 (isteğe bağlı).
- **Seçmeli sorular:** dinleme sorularında `answer` hep 0, yani doğru cevap zaten ilk sırada; dönüştürücü yine de
  `options[answer]`'ı başa almalı.

## 5. Denetim (`scripts/denetim.rb`)

`/usr/bin/ruby scripts/denetim.rb` (hata varsa çıkış kodu 1; `--eksik` sözlükte karşılığı olmayan kelimeleri ilk
geçtikleri yerle listeler). Eski `mufredat-denetim.js` eski kurallara göre (12–15 kelime) yazıldığı için alınmadı.
Denetlenenler:

1. Her dersin her bölümü dolu; `tr` ve `en` sayıları `cs` ile aynı (çeviri uyuşmazlığı yok).
2. Bütün yer tutucular tanınıyor; `speaker` kodları `speakers`'ta var.
3. Okuma, dinleme, Söyle, Yaz ve soru metinlerindeki (cevaplar ve Konu örnekleri dahil, kadın ve erkek biçimleriyle) her
   kelimenin `GLOSS` ve `GLOSS_EN` karşılığı var. Bir biçimin çekimli olduğu kendiliğinden anlaşılamadığı için `LEMMA`
   şöyle denetlenir: `sozluk-ek.json`'daki her giriş sözlük hâlini bildirir (`lemma`), bildirilen hâl `lemmalar`'da
   ya da kelime listesinde vardır. Karşılığı yalnızca bir kalıptan gelen kelimeler uyarı olarak sayılır.
4. Dinleme süresi ≤ 65 sn (`seconds`); tek kişi anlatır (herhangi bir karakter, gerekirse ana karakter) ve satırların en az yarısında birinci şahıs geçer (já, jsem, můj, bydlím…).
5. Seçmeli soruların doğru cevabı seçenekler arasında ve üretilen veride başta; seçenekler birbirinden farklı.

Ayrıca: veri dosyaları müfredatla güncel, okuma etiketleri `KADRO` ile aynı, ders adları tek ve `UI_DIL.en` ile
çakışmıyor, metinlerde birleşik aksan işareti yok (kelime kartı kelimeyi bölmesin).

Bu bilgisayarda `node` yok; betikler **ruby** (`/usr/bin/ruby`) ya da **jsc** ile çalıştırılır:
`/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc`.
