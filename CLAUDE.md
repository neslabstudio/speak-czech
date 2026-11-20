# Çekçe Pratik

Telefonda kullanılan, Claude artifact'ı olarak yayınlanan bir Çekçe öğrenme uygulaması. 29 ders; her ders beş bölüm:
Söyle, Oku, Konu, Yaz, Dinle. Arayüz Türkçe ya da İngilizce.

## Önce oku

- `docs/tasarim.md`: görünüm ve her düğmenin davranışı (proje sahibinin son kararı).
- `docs/nasil-calisir.md`: kullanıcı akışı, teknik yapı, ilerleme ve senkron, yayınlama.
- `docs/mufredat-esleme.md`: `icerik/mufredat.json`'daki içeriğin uygulamaya nasıl aktarılacağı.
- `docs/ekranlar/`: bugünkü ekranların görüntüleri (telefon boyu).

## Kaynaklar

- **İçerik:** `icerik/mufredat.json`, tek kaynak. Uygulamanın veri dosyaları (`parcalar/js/02`–`05`, `10`) ondan
  `scripts/donustur.rb` ile üretilir, elle yazılmaz; sonra `scripts/denetim.rb`. Kelime kartı sözlüğünün müfredatta
  olmayan kısmı elle yazılır: `icerik/sozluk-ek.json`.
- **Uygulama:** `parcalar/`. `index.html` elle düzenlenmez; `scripts/birlestir.sh` ile parçalardan üretilir.
  JS dosyalarının ilk satırları `scripts/bol.sh`'in işaretleridir, değiştirme.
- **Bağlantılar:** yayındaki uygulamanın ve deneme sayfasının bağlantıları ve son sürüm `artifact.json`'da (ilk yayında
  oluşturulur).

## Kurallar

- **Kişisel bilgi yok.** İçeriğe, koda, yorumlara ve commit mesajlarına hiçbir gerçek kişinin kişisel bilgisi yazılmaz.
  Proje sahibi bir bilgiyi kullanma dediyse o bilgi hiçbir dosyaya, listeye, yoruma ya da commit mesajına yazılmaz.
- **Kadro sabit, kurgusal.** Ana karakter Tereza (kadın) / Martin (erkek): Kanadalı (Toronto), 31 yaşında mimar, Prag'da
  yaşıyor. Kullanıcı yalnızca arayüz dilini ve cinsiyeti seçer; ad ve hikâye herkes için aynı.
- **Tasarım sabit.** Görünüm `docs/tasarim.md`'deki gibi kalır; değişiklik önce proje sahibine sorulur, sonra belge
  güncellenir. Bütün ekranlarda aynı düğme dili (kırmızı ana düğme, Kontrol et → Tekrar dene, yeşil ✓ / kırmızı ✗).
- **Önce deneme.** Her değişiklik önce ayrı bir deneme artifact'ında denenir. Asıl uygulamaya yayın ve GitHub'a push
  **yalnızca proje sahibinin açık onayıyla**.
- **Yayında dikkat.** `force` hiç kullanılmaz; yayındaki daha yeni sürüm ezilmez. `capabilities` (db, user, sample) yalnızca
  ilk yayında verilir, sonra hiç verilmez.
- **Yayından sonra doğrula.** Artifact'ı yeniden oku, `index.html` ile birebir aynı olduğunu `scripts/sync-check.sh` ile
  gör, `artifact.json`'u güncelle, sonra commit.

## Bu bilgisayarda

- **Xcode kullanılmaz.** Lisans kabulü önerme. `python3` bu yüzden çalışmıyor.
- **Betikler:** `node` yok; betikler `/usr/bin/ruby` ya da `jsc` ile yazılır:
  `/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc`. JS sözdizimi denetimi:
  `jsc -e "checkSyntax('dosya.js')"`.
- **git:** gerekirse `/Library/Developer/CommandLineTools/usr/bin/git`.
- **Yerel deneme:** tarayıcı paneli büyük `file://` sayfalarını açmaz. `index.html`'i scratchpad'e kopyalayıp küçük bir yerel
  sunucuyla aç (ör. `ruby -run -e httpd <klasör> -p 8766`, `.claude/launch.json` ile), 375 px genişlikte dene.

## İleride

- **Ses dosyaları:** sabit ses Google Chirp 3 HD, kadın sesi Sulafat, erkek sesi Sadachbia. Ses dosyaları üretilip
  uygulamaya gömülecek. Bugün tarayıcının Çekçe sesi kullanılıyor.
