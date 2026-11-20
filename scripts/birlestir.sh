#!/bin/sh
# parcalar/ altındaki dosyaları birleştirip yayınlanacak tek dosyayı (index.html) üretir.
#   scripts/birlestir.sh           → index.html'i yeniden yazar
#   scripts/birlestir.sh --kontrol → yazmaz; index.html parçalarla aynı mı, onu söyler
cd "$(dirname "$0")/.." || exit 2
build(){
  cat parcalar/sayfa-bas.html
  echo '<style>'; cat parcalar/stil.css; echo '</style>'
  cat parcalar/sayfa-govde.html
  echo '<script>'; cat parcalar/js/*.js; echo '</script>'
  cat parcalar/sayfa-son.html
}
if [ "$1" = "--kontrol" ]; then
  if build | cmp -s - index.html; then echo "parçalar: index.html ile aynı"; exit 0; fi
  echo "parçalar: index.html ile FARKLI (scripts/birlestir.sh çalıştır)"; exit 1
fi
build > index.html.tmp && mv index.html.tmp index.html && echo "index.html parçalardan üretildi"
