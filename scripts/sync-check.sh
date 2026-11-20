#!/bin/sh
# Repo ile telefondaki uygulamanın (artifact) aynı olup olmadığını denetler.
#   scripts/sync-check.sh                → index.html, artifact.json'daki son senkron sürümle aynı mı?
#   scripts/sync-check.sh <yayındaki.html> → ayrıca yayındaki sürüm index.html ile birebir aynı mı?
cd "$(dirname "$0")/.." || exit 2
# artifact.json'da önce uygulama, sonra deneme yazılır: asıl uygulama yayınlandıysa onun sha256'sı, yoksa denemeninki
want=$(sed -n 's/.*"sha256": *"\([0-9a-f]*\)".*/\1/p' artifact.json | head -n 1)
have=$(sha256sum index.html | cut -d' ' -f1)
status=0
if [ -d parcalar ]; then
  sh scripts/birlestir.sh --kontrol || status=1
fi
if [ "$have" = "$want" ]; then
  echo "index.html: son senkron sürümle aynı"
else
  echo "index.html: son senkrondan sonra değişmiş, uygulamaya yayınlanmalı"
  status=1
fi
if [ -n "$1" ]; then
  if cmp -s "$1" index.html; then
    echo "yayındaki sürüm: index.html ile birebir aynı"
  else
    echo "yayındaki sürüm: index.html'den FARKLI"
    diff "$1" index.html | grep -c '^[<>]' | sed 's/^/  farklı satır: /'
    status=1
  fi
fi
exit $status
