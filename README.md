# Çekçe Pratik

Telefonda kullanılan bir Çekçe öğrenme uygulaması: 29 ders, her derste Söyle · Oku · Konu · Yaz · Dinle.
Arayüz Türkçe ya da İngilizce; ana karakter Tereza ya da Martin.

## Klasörler

| Yol | İçerik |
|---|---|
| `icerik/mufredat.json` | bütün ders içeriği (Çekçe, Türkçe, İngilizce) |
| `parcalar/` | uygulamanın kodu: sayfa iskeleti, görünüm (`stil.css`), davranış (`js/`) |
| `scripts/` | `donustur.rb` (müfredattan veri dosyaları), `denetim.rb` (müfredat ve veri denetimi), `birlestir.sh` (parçalardan `index.html`), `bol.sh` (tersi), `sync-check.sh` (yayınla aynı mı) |
| `docs/` | tasarım, çalışma şekli, müfredat eşlemesi, ekran görüntüleri |
| `CLAUDE.md` | bu projede çalışan Claude oturumlarının kuralları |

## Durum

- **Hazır:** müfredat, uygulamanın görünüm ve davranış kodu, belgeler; dönüştürücü (`scripts/donustur.rb`), denetim
  (`scripts/denetim.rb`) ve üretilen veri dosyaları (`parcalar/js/02`–`05`, `10`).
- **Gözden geçirilecek:** kelime kartı sözlüğünün elle yazılan eki (`icerik/sozluk-ek.json`, bütün girişler
  `"durum": "taslak"`). Denetim temiz geçiyor; proje sahibi onayladığı girişleri `onayli` yapar.
- **Yayında:** asıl uygulama ve deneme sayfası (bağlantılar ve sürüm `artifact.json`'da).

## İlk adımlar

1. **Depo:** bu klasörde git deposu oluştur. Commit'lerde kişisel e-posta görünmesin diye GitHub'ın "noreply" adresini
   kullan (GitHub › Settings › Emails).
2. **Oturum:** bu klasörde yeni bir Claude Code oturumu aç. İlk iş:
   - `docs/mufredat-esleme.md`'ye göre dönüştürücüyü yaz,
   - veri dosyalarını üret,
   - uygulamayı birleştirip yerelde dene,
   - yeni bir **deneme** artifact'ında yayınla.
3. **Onay:** deneme sayfasını telefonda dene. Onaylayınca asıl uygulama yeni bir bağlantıda yayınlanır; eski ilerleme
   taşınmaz.
