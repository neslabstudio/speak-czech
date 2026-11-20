#!/bin/sh
# Tek dosyalık uygulamayı (index.html ya da yayından indirilen sürüm) parcalar/ altına böler.
#   scripts/bol.sh                → index.html'i böler
#   scripts/bol.sh <yayindaki.html> → yayından gelen sürümü böler (sonra scripts/birlestir.sh çalıştır)
# Her parça aşağıdaki işaret satırlarından biriyle başlar. Bir işaret bulunamazsa hiçbir şeye dokunmadan durur.
cd "$(dirname "$0")/.." || exit 2
src=${1:-index.html}
[ -f "$src" ] || { echo "dosya yok: $src"; exit 2; }
tmp=$(mktemp -d) || exit 2
mkdir -p "$tmp/js"
awk -v out="$tmp" '
BEGIN{
  # sıra önemli: JS parçaları bu sırayla birleştirilir
  n=split("^/\\* -+ dil -+ \\*/$\t00-dil.js;" \
          "^/\\* -+ içerik -+ \\*/$\t01-karakter.js;" \
          "^const L = \\[\t02-dersler-veri.js;" \
          "^const PSETS = \\[\t03-telaffuz-veri.js;" \
          "^const KONU=\\[\t04-konu-veri.js;" \
          "^/\\* Dinleme: \t05-dinle-veri.js;" \
          "^/\\* çeviri en: okuma\t05-en-dersler.js;" \
          "^/\\* çeviri en: dinleme\t05-en-dinle.js;" \
          "^/\\* çeviri en: konu\t05-en-konu.js;" \
          "^/\\* çeviri en: telaffuz\t05-en-telaffuz.js;" \
          "^\\[L,PSETS,KONU,DINLE\\]\\.forEach\\(heroize\\)\t06-veri-hazirla.js;" \
          "^/\\* -+ dinleme -+ \\*/$\t07-dinle.js;" \
          "^/\\* kurs uzunluğu\t08-ilerleme.js;" \
          "^/\\* -+ ses -+ \\*/$\t09-ses.js;" \
          "^/\\* Çekçe kelime → Türkçe karşılık\t10-sozluk.js;" \
          "^function hideInfo\\(\t11-kelime-kutusu.js;" \
          "^/\\* -+ yardımcılar -+ \\*/$\t12-yardimci.js;" \
          "^/\\* -+ telaffuz kartları -+ \\*/$\t13-telaffuz.js;" \
          "^/\\* -+ çizim -+ \\*/$\t14-okuma.js;" \
          "^function renderWriting\\(\t15-yazma.js;" \
          "^function renderKonu\\(\t16-konu.js;" \
          "^/\\* -+ akış -+ \\*/$\t17-akis.js;" \
          "^function renderAll\\(\t17-baslat.js", P, ";")
  for(i=1;i<=n;i++){split(P[i],x,"\t");RE[i]=x[1];NM[i]=x[2]}
  part="sayfa-bas.html"; nxt=1; st=0
}
st==0 && /^<style>$/ {st=1; part="stil.css"; next}
st==1 && /^<\/style>$/ {st=2; part="sayfa-govde.html"; next}
st==2 && /^<script>$/ {st=3; part=""; next}
st==3 && /^<\/script>$/ {st=4; part="sayfa-son.html"; next}
st==3 && nxt<=n && $0 ~ RE[nxt] {part="js/" NM[nxt]; nxt++}
{ if(part==""){print "işaretten önce JS satırı: " NR > "/dev/stderr"; bad=1; exit 1}
  print > (out "/" part) }
END{
  if(bad)exit 1
  if(st!=4){print "eksik <style>/<script> bloğu" > "/dev/stderr"; exit 1}
  if(nxt<=n){print "bulunamayan işaret: " RE[nxt] " (" NM[nxt] ")" > "/dev/stderr"; exit 1}
}' "$src" || { rm -rf "$tmp"; echo "bölünemedi, parcalar/ değişmedi"; exit 1; }
# sayfa-son.html boş satırlardan oluşabilir; yoksa da oluştur
[ -f "$tmp/sayfa-son.html" ] || : > "$tmp/sayfa-son.html"
# kaynak satır sonuyla bitmiyorsa awk'nin eklediği son satır sonunu geri al (birebir aynı kalsın)
if [ -s "$src" ] && [ "$(tail -c 1 "$src" | od -An -c | tr -d ' ')" != '\n' ]; then
  sz=$(wc -c < "$tmp/sayfa-son.html"); head -c $((sz-1)) "$tmp/sayfa-son.html" > "$tmp/son" && mv "$tmp/son" "$tmp/sayfa-son.html"
fi
rm -rf parcalar && mv "$tmp" parcalar
echo "parcalar/ güncellendi ($src)"
