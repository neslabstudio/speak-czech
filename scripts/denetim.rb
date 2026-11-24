#!/usr/bin/ruby
# encoding: utf-8
# Müfredat ve üretilen veri dosyaları için denetim (docs/mufredat-esleme.md, bölüm 5).
#   /usr/bin/ruby scripts/denetim.rb          → özet; hata varsa çıkış kodu 1
#   /usr/bin/ruby scripts/denetim.rb --eksik  → ayrıca sözlükte karşılığı olmayan ve yalnızca kalıptan karşılığı olan
#                                               bütün kelimeleri, ilk geçtikleri yerle birlikte listeler
# Denetlenenler:
#   1. her dersin her bölümü dolu; her metnin cs / tr / en hâli var (çeviri eksik değil)
#   2. yer tutucular tanınıyor; konuşan kodları "speakers"ta, KADRO'da ve okuma etiketlerinde var
#   3. dokunulabilen her Çekçe kelimenin (Söyle, Oku, sorular ve cevaplar, Yaz, Dinle, Konu örnekleri; kadın ve erkek
#      biçimleriyle) GLOSS ve GLOSS_EN karşılığı var; sozluk-ek.json'daki her giriş sözlük hâlini bildiriyor
#      (lemma: null ya da "lemmalar"da ya da kelime listesinde olan bir sözlük hâli) ve LEMMA'sı üretiliyor
#   4. dinleme süresi 1–65 sn
#   5. seçmeli soruların doğru cevabı seçenekler arasında ve başta; seçenekler birbirinden farklı
#   ayrıca: veri dosyaları müfredatla güncel; ders adları tek ve UI_DIL.en ile çakışmıyor; birleşik aksan işareti yok
require_relative 'donustur'

HATA = []
UYARI = []
def hata(s) HATA << s end
def uyari(s) UYARI << s end
def bos?(x) x.nil? || (x.respond_to?(:empty?) && x.empty?) end

m = mufredat
ls = dersler

# ---------------------------------------------------------------- 1. bölümler ve çeviriler
def metin(yer, x, diller)
  diller.each { |d| hata("#{yer}: #{d} yok") if bos?(x[d]) }
end

hata("ders sayısı #{ls.size}, numaralar 1–#{ls.size} değil") unless ls.map { |l| l['no'] } == (1..ls.size).to_a
ls.each do |l|
  n = "ders #{l['no']}"
  metin("#{n} title", l['title'], %w[cs tr en])
  %w[topic place scene note].each { |k| metin("#{n} #{k}", l[k] || {}, %w[tr en]) }
  { 'speak' => %w[cs tr en], 'reading' => %w[speaker cs tr en], 'words' => %w[cs tr en],
    'readingQuestions' => %w[cs tr en answers], 'trueFalse' => %w[cs tr en], 'writing' => %w[cs tr en answers] }.each do |k, alan|
    hata("#{n} #{k}: boş") if bos?(l[k])
    (l[k] || []).each_with_index { |x, i| metin("#{n} #{k}[#{i}]", x, alan) }
  end
  (l['trueFalse'] || []).each_with_index { |t, i| hata("#{n} trueFalse[#{i}]: answer true/false değil") unless [true, false].include?(t['answer']) }
  (l['writing'] || []).each_with_index { |w, i| hata("#{n} writing[#{i}]: cs cevaplar arasında değil") unless w['answers'].include?(w['cs']) }
  %w[tr en].each do |d|
    g = (l['grammar'] || {})[d] or (hata("#{n} grammar.#{d} yok"); next)
    %w[t what rows cmp tips err ex more q].each { |k| hata("#{n} grammar.#{d}.#{k}: boş") if bos?(g[k]) }
    (g['rows'] || []).each_with_index { |r, i| hata("#{n} grammar.#{d}.rows[#{i}]: 3 sütun değil") unless r.size == 3 && !bos?(r[0]) && !bos?(r[2]) }
    (g['ex'] || []).each_with_index { |r, i| hata("#{n} grammar.#{d}.ex[#{i}]: [Çekçe, çeviri] değil") unless r.size == 2 && r.none? { |x| bos?(x) } }
    (g['more'] || []).each_with_index do |s, i|
      hata("#{n} grammar.#{d}.more[#{i}]: h, p ya da ex boş") if bos?(s['h']) || bos?(s['p']) || bos?(s['ex'])
    end
  end
  d = l['listening'] || {}
  metin("#{n} listening.title", d['title'] || {}, %w[cs tr en])
  metin("#{n} listening.scene", d['scene'] || {}, %w[tr en])
  { 'lines' => %w[speaker cs tr en], 'words' => %w[cs tr en], 'questions' => %w[tr en options] }.each do |k, alan|
    hata("#{n} listening.#{k}: boş") if bos?(d[k])
    (d[k] || []).each_with_index { |x, i| metin("#{n} listening.#{k}[#{i}]", x, alan) }
  end
end
m['characters'].each do |c|
  %w[role job about likes style].each { |k| metin("karakter #{c['key']} #{k}", c[k] || {}, %w[cs tr en]) }
  hata("karakter #{c['key']}: yaş yok") unless c['age'].is_a?(Integer)
end

# ---------------------------------------------------------------- 2. yer tutucular ve konuşanlar
TANINAN = [/\A\{A\}\z/, /\A\{A[2-7]\}\z/, /\A\{A'(in|im|i|e|le|de|den|lerin)\}\z/, /\A\{a\}\z/, /\A\{g:[^{}|]*\|[^{}|]*\}\z/,
           /\A\{H:(zeme2|zeme6|mesto2|mesto6|narod|jazyk)\}\z/].freeze
def dolas(x, yol, &blk)
  case x
  when Hash then x.each { |k, v| dolas(v, "#{yol}.#{k}", &blk) }
  when Array then x.each_with_index { |v, i| dolas(v, "#{yol}[#{i}]", &blk) }
  when String then blk.call(x, yol)
  end
end
dolas(m, 'mufredat') do |s, yol|
  s.scan(/\{[^{}]*\}/) { |y| hata("#{yol}: tanınmayan yer tutucu #{y}") unless TANINAN.any? { |r| y =~ r } }
  hata("#{yol}: açık kalan süslü parantez") if s.gsub(/\{[^{}]*\}/, '') =~ /[{}]/
  hata("#{yol}: birleşik aksan işareti (NFC değil)") if s =~ /\p{M}/
end
kodlar = m['speakers'].keys
kadro = veri_KADRO
ls.each do |l|
  (l['reading'] + l['listening']['lines']).each do |r|
    hata("ders #{l['no']}: konuşan kodu #{r['speaker']} speakers'ta yok") unless kodlar.include?(r['speaker'])
  end
end
kodlar.each do |k|
  hata("konuşan #{k}: okuma etiketi yok (donustur.rb ETIKET)") && next unless ETIKET[k]
  next if k == 'S'
  key = kadro_kisileri.find { |c| c['speaker'] == k }&.fetch('key')
  (hata("konuşan #{k}: characters'ta yok") && next) unless key
  e = kadro[key]
  hata("konuşan #{k}: Çekçe etiket '#{ETIKET[k][0]}', KADRO'da '#{e[:label] || e[:name]}'") unless ETIKET[k][0] == (e[:label] || e[:name])
  hata("konuşan #{k}: etiket 2–20 harf olmalı, : ya da „ içermemeli") unless ETIKET[k][0] =~ /\A[^:„]{2,20}\z/
end
cs_etiket = ETIKET.values.map(&:first)
ls.each do |l|
  l['trueFalse'].each_with_index do |t, i|
    e = t['cs'][/\A([^:„]{2,20}):/, 1]
    hata("ders #{l['no']} trueFalse[#{i}]: konuşan etiketi '#{e}' tanınmıyor") if e && !cs_etiket.include?(e)
  end
end

# ---------------------------------------------------------------- 3. sözlük
# ana karakterin Çekçe hâlleri 01-karakter.js'den (HERO_KISI)
kar = File.read(File.join(JS, '01-karakter.js'))
HERO_ACIK = %w[f m].map do |g|
  blok = kar[/\b#{g}:\{name:'([^']+)',say:'[^']*',c:\{([^}]*)\}/] or raise "01-karakter.js: HERO_KISI.#{g} okunamadı"
  ad = Regexp.last_match(1)
  [g, { ad: ad, c: Regexp.last_match(2).scan(/(\d):'([^']+)'/).map { |k, v| [k.to_i, v] }.to_h }]
end.to_h
HERO_EV_ACIK = (kar[/const HERO_EV=\{([^;]*)\};/, 1] || '').scan(/(\w+):(?:'([^']*)'|\['([^']*)','([^']*)'\])/)
                                                          .map { |k, a, f, e| [k, a ? [a, a] : [f, e]] }.to_h

def ac(s, g)
  h = HERO_ACIK[g]
  s.gsub(/\{A([2-7])?\}/) { $1 ? h[:c][$1.to_i] : h[:ad] }
   .gsub(/\{a\}/) { h[:ad].downcase }
   .gsub(/\{H:(\w+)\}/) { (HERO_EV_ACIK[$1] || ['', ''])[g == 'f' ? 0 : 1] }
   .gsub(/\{g:([^{}|]*)\|([^{}|]*)\}/) { g == 'f' ? $1 : $2 }
end

# dokunulabilen Çekçe metinler (fillWords): [ders, bölüm, metin]
govde = []
ls.each do |l|
  n = l['no']
  l['speak'].each { |x| govde << [n, 'Söyle', x['cs']] }
  l['reading'].each { |x| govde << [n, 'Oku', x['cs']] }
  l['readingQuestions'].each { |x| govde << [n, 'Oku soru', x['cs']]; x['answers'].each { |a| govde << [n, 'Oku cevap', a] } }
  l['trueFalse'].each { |x| govde << [n, 'Pravda', x['cs']] }
  l['writing'].each { |x| x['answers'].each { |a| govde << [n, 'Yaz', a] } }
  d = l['listening']
  govde << [n, 'Dinle başlık', d['title']['cs']]
  d['lines'].each { |x| govde << [n, 'Dinle', x['cs']] }
  %w[tr en].each do |dl|
    g = l['grammar'][dl]
    g['rows'].each { |r| govde << [n, "Konu (#{dl})", r[0]] }
    g['ex'].each { |r| govde << [n, "Konu (#{dl})", r[0]] }
    g['more'].each { |s| s['ex'].each { |r| govde << [n, "Konu (#{dl})", r[0]] } }
  end
end
ilk = {}
govde.each do |n, b, s|
  %w[f m].each { |g| kelimeler(ac(s, g)).each { |w| ilk[w] ||= [n, b, ac(s, g)] } }
end
sz = veri_sozluk
tum_gloss = sz[:otomatik][:gloss].merge(sz[:elle][:gloss])
tum_en = sz[:otomatik][:gloss_en].merge(sz[:elle][:gloss_en])
eksik = ilk.keys.select { |w| bos?(tum_gloss[w]) || bos?(tum_en[w]) }
kalip = ilk.keys.select { |w| sz[:oncelik][w] == KALIP }
hata("sözlük: #{eksik.size} kelimenin TR/EN karşılığı yok (liste: --eksik)") if eksik.any?
uyari("sözlük: #{kalip.size} kelimenin karşılığı yalnızca bir kalıptan (ör. \"dobré ráno: günaydın\"; liste: --eksik)") if kalip.any?

ek = sozluk_ek
lemmalar = ek['lemmalar'] || {}
DURUM = %w[taslak onayli].freeze
(ek['kelimeler'] || {}).each do |w, x|
  yer = "sozluk-ek.json kelimeler.#{w}"
  hata("#{yer}: anahtar küçük harf ve tek kelime olmalı") unless w == w.downcase && w =~ /\A\p{L}+\z/
  hata("#{yer}: tr ya da en boş") if bos?(x['tr']) || bos?(x['en'])
  hata("#{yer}: lemma bildirilmemiş (sözlük hâliyse null)") unless x.key?('lemma')
  hata("#{yer}: durum taslak ya da onayli olmalı") unless DURUM.include?(x['durum'])
end
lemmalar.each do |l, x|
  yer = "sozluk-ek.json lemmalar.#{l}"
  hata("#{yer}: tur v ya da n olmalı") unless %w[v n].include?(x['tur'])
  hata("#{yer}: tr ya da en boş") if bos?(x['tr']) || bos?(x['en'])
  hata("#{yer}: durum taslak ya da onayli olmalı") unless DURUM.include?(x['durum'])
end
sz[:cozulmeyen].each { |s| hata("sozluk-ek.json: sözlük hâli bulunamadı (lemmalar'a ya da kelime listesine ekle): #{s}") }
taslak = (ek['kelimeler'] || {}).values.count { |x| x['durum'] == 'taslak' } + lemmalar.values.count { |x| x['durum'] == 'taslak' }

# ---------------------------------------------------------------- Söyle kartları
# proje sahibinin kararı (2026-11-21): dikte özel isimleri iyi algılamıyor, uzun cümle sesli okunmuyor.
# Söyle'de özel isim yok; kalıp olmayan kart en çok 3 kelime. 3 kelimeden uzun kalıplar burada sayılır.
SOYLE_KALIPLAR = ['v roce šedesát osm', 'za pět minut sedm', 'bolí mě v krku', 'co se vám líbí?'].freeze
# özel isim: metinlerde cümle ortasında büyük harfle geçen kelimeler (Češi gibi halk adları hariç)
ozel = Set.new
ls.each do |l|
  (l['reading'] + l['listening']['lines'] + l['readingQuestions'] + l['trueFalse']).each do |x|
    t = x['cs'].sub(/\A[^:„]{2,20}:\s*/, '').gsub(/\{[^{}]*\}/, ' ')
    t.scan(/(?<=[^.!?…„“"–:\s] )(\p{Lu}\p{L}+)/) { ozel << $1.downcase }
  end
end
ozel.delete('češi')
# küçük harfle de geçen kelimeler özel isim değildir (Na Knížecí, Náměstí Míru → na, náměstí)
kucuk = Set.new
ls.each { |l| (l['reading'] + l['listening']['lines']).each { |x| x['cs'].scan(/(?<!\p{L})\p{Ll}\p{L}*/) { |w| kucuk << w } } }
ozel -= kucuk
ls.each do |l|
  l['speak'].each_with_index do |s, i|
    yer = "ders #{l['no']} speak[#{i}] \"#{s['cs']}\""
    hata("#{yer}: ana karakterin adı (dikte için özel isim yok)") if s['cs'] =~ /\{A/
    isim = kelimeler(s['cs'].gsub(/\{[^{}]*\}/, ' ')) & ozel.to_a
    hata("#{yer}: özel isim: #{isim.join(', ')}") if isim.any?
    k = s['cs'].gsub(/\{[^{}]*\}/, 'X').scan(/\p{L}+/).size
    hata("#{yer}: #{k} kelime (kalıp değilse en çok 3)") if k > 3 && !SOYLE_KALIPLAR.include?(s['cs'])
  end
end
# bir destede aynı kelime iki kez geçmez (2026-11-24): sözlük hâline göre (učit / učí aynı kelime);
# cümlelerde kaçınılmaz olan yardımcı kelimeler sayılmaz
SOYLE_SERBEST = %w[být bude mít v ve na a to se si já ty co kdy kde jak tak ano ne].freeze
soz_lemma = sz[:otomatik][:lemma].merge(sz[:elle][:lemma])
ls.each do |l|
  yerler = Hash.new { |h, k| h[k] = [] }
  l['speak'].each_with_index do |s, i|
    kelimeler(ac(s['cs'], 'f')).map { |w| (soz_lemma[w] ? soz_lemma[w][0] : w).downcase.split.first }.uniq
                                .each { |k| yerler[k] << i unless SOYLE_SERBEST.include?(k) }
  end
  yerler.each { |k, is| hata("ders #{l['no']} Söyle: \"#{k}\" #{is.size} kartta (#{is.join(', ')})") if is.size > 1 }
end

# ---------------------------------------------------------------- 4. dinleme süresi
ls.each do |l|
  s = l['listening']['seconds']
  hata("ders #{l['no']}: dinleme süresi #{s.inspect} (1–65 sn olmalı)") unless s.is_a?(Integer) && s.between?(1, 65)
end

# ---------------------------------------------------------------- 5. seçmeli sorular
ls.each do |l|
  l['listening']['questions'].each_with_index do |q, i|
    yer = "ders #{l['no']} listening.questions[#{i}]"
    o = q['options'] || []
    hata("#{yer}: en az 2 seçenek olmalı") if o.size < 2
    hata("#{yer}: aynı seçenek iki kez") if o.uniq.size != o.size
    hata("#{yer}: answer #{q['answer'].inspect} seçenekler arasında değil") unless q['answer'].is_a?(Integer) && q['answer'].between?(0, o.size - 1)
  end
  %w[tr en].each do |dl|
    l['grammar'][dl]['q'].each_with_index do |q, i|
      yer = "ders #{l['no']} grammar.#{dl}.q[#{i}]"
      o = q[1] || []
      hata("#{yer}: [soru, seçenekler] değil") unless q.size == 2 && !bos?(q[0])
      hata("#{yer}: en az 2 seçenek olmalı") if o.size < 2
      hata("#{yer}: aynı seçenek iki kez") if o.uniq.size != o.size
    end
  end
end
veri_DINLE.zip(ls).each do |d, l|
  d[:q].each_with_index do |q, i|
    lq = l['listening']['questions'][i]
    hata("#{d[:id]} q[#{i}]: doğru cevap başta değil") unless q[1][0] == lq['options'][lq['answer']] && q[1].sort == lq['options'].sort
  end
end

# ---------------------------------------------------------------- ek: dosyalar, ders adları
eski = dosyalar.reject { |ad, icerik| File.exist?(File.join(JS, ad)) && File.read(File.join(JS, ad)) == icerik }.keys
hata("veri dosyaları müfredattan farklı (scripts/donustur.rb çalıştır): #{eski.join(', ')}") if eski.any?
adlar = ls.map { |l| l['title']['tr'] }
adlar.group_by(&:itself).each { |a, v| hata("ders adı iki kez: #{a}") if v.size > 1 }
ui = {}
File.read(File.join(JS, '00-dil.js')).each_line do |s|
  next unless s =~ /\A("(?:[^"\\]|\\.)*"):("(?:[^"\\]|\\.)*"),?\s*\z/
  ui[JSON.parse("[#{$1}]")[0]] = JSON.parse("[#{$2}]")[0]
end
ders_adlari_en.each { |tr, en| hata("ders adı '#{tr}' UI_DIL.en'de başka anlamda: '#{ui[tr]}'") if ui.key?(tr) && ui[tr] != en }

# ---------------------------------------------------------------- rapor
puts "dersler: #{ls.size}; dokunulabilen kelime biçimi: #{ilk.size}"
o = sz[:oncelik]
kaynak = ilk.keys.group_by { |w| o[w] }.transform_values(&:size)
puts "sözlük karşılığı: elle #{kaynak[1] || 0}, tek kelime #{kaynak[TEK] || 0}, çekimli #{kaynak[CEKIM] || 0}, " \
     "kalıptan #{kaynak[KALIP] || 0}, yok #{eksik.size}"
puts "sozluk-ek.json: #{(ek['kelimeler'] || {}).size} kelime, #{lemmalar.size} sözlük hâli; gözden geçirilmemiş (taslak): #{taslak}"
if ARGV.include?('--eksik')
  [['karşılığı yok', eksik], ['yalnızca kalıptan', kalip]].each do |baslik, liste|
    next if liste.empty?
    puts "\n#{baslik} (#{liste.size}):"
    liste.sort_by { |w| [ilk[w][0], w] }.each do |w|
      n, b, s = ilk[w]
      ek_bilgi = o[w] == KALIP ? "  ← #{tum_gloss[w]}" : ''
      puts "  #{w}\t#{n} #{b}: #{s}#{ek_bilgi}"
    end
  end
end
UYARI.each { |s| puts "uyarı: #{s}" }
if HATA.empty?
  puts 'denetim: temiz'
  exit 0
end
puts "denetim: #{HATA.size} hata"
HATA.first(60).each { |s| puts "  ✗ #{s}" }
puts "  … ve #{HATA.size - 60} hata daha" if HATA.size > 60
exit 1
