#!/bin/sh
# Deneme sayfası: index.html'in yalnızca başlığı farklı kopyası (deneme.html), galeride asıl uygulamayla karışmasın.
#   scripts/deneme.sh → deneme.html (önce scripts/birlestir.sh)
cd "$(dirname "$0")/.." || exit 2
grep -q '^<title>Speak Czech</title>$' index.html || { echo "index.html'de <title>Speak Czech</title> yok"; exit 1; }
sed 's|^<title>Speak Czech</title>$|<title>Speak Czech · Deneme</title>|' index.html > deneme.html && echo "deneme.html üretildi"
