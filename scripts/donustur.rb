#!/usr/bin/ruby
# encoding: utf-8
# Müfredattan uygulamanın veri dosyalarını üretir (eşleme: docs/mufredat-esleme.md):
#   icerik/mufredat.json  → parcalar/js/02-dersler-veri.js   L (Oku, Yaz), DERS_AD (ders adları)
#                           parcalar/js/03-telaffuz-veri.js  PSETS (Söyle)
#                           parcalar/js/04-konu-veri.js      KONU (Konu)
#                           parcalar/js/05-dinle-veri.js     KADRO, HERO_V, DINLE (Dinle)
#                           parcalar/js/05-en-*.js           CEVIRI.en (İngilizce içerik), ders adlarının İngilizcesi
#   + icerik/sozluk-ek.json → parcalar/js/10-sozluk.js       GLOSS, GLOSS_EN, LEMMA, INF (kelime kartı)
# Kullanım:
#   /usr/bin/ruby scripts/donustur.rb            → dosyaları yeniden yazar
#   /usr/bin/ruby scripts/donustur.rb --kontrol  → yazmaz; dosyalar müfredatla güncel mi, onu söyler
# Üretilen dosyalar elle düzenlenmez: müfredat ya da sözlük eki değişince bu betik yeniden çalıştırılır.
# Her dosyanın ilk satırı scripts/bol.sh'in işaretidir; değiştirilirse bol.sh de güncellenir.
require 'json'
require 'set'
Encoding.default_external = Encoding::UTF_8
Encoding.default_internal = Encoding::UTF_8

KOK = File.expand_path('..', __dir__)
MUFREDAT = File.join(KOK, 'icerik/mufredat.json')
SOZLUK_EK = File.join(KOK, 'icerik/sozluk-ek.json')
JS = File.join(KOK, 'parcalar/js')
URETILDI = "scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme"

# ---------------------------------------------------------------- metin düzeltmeleri
# 1) cinsiyet biçimi: müfredat {kadın|erkek} yazar, uygulama {g:kadın|erkek} bekler (01-karakter.js: heroText).
#    {A}, {A5}, {A'in} gibi yer tutucularda | olmadığı için onlara dokunulmaz.
# 2) Türkçe yazım: özel adlara gelen -lı/-li/-lu/-lü yapım ekinde kesme işareti kullanılmaz (Prag'lı → Praglı).
#    Yalnızca Türkçe ("tr") metinlerde. Hangi düzeltmenin kaç kez yapıldığı YAZIM'da tutulur.
YAZIM = Hash.new(0)

def duzelt(x, tr = false)
  case x
  when Hash then x.each_with_object({}) { |(k, v), h| h[k] = duzelt(v, tr || k == 'tr') }
  when Array then x.map { |v| duzelt(v, tr) }
  when String
    s = x.gsub(/\{(?!g:)([^{}|]*)\|([^{}|]*)\}/) { "{g:#{$1}|#{$2}}" }
    if tr
      s = s.gsub(/(\p{Lu}\p{L}*)['’](l[ıiuü]\p{L}*)/) { YAZIM["#{$1}'#{$2} → #{$1}#{$2}"] += 1; $1 + $2 }
    end
    s
  else x
  end
end

def mufredat
  @mufredat ||= duzelt(JSON.parse(File.read(MUFREDAT)))
end

def dersler
  mufredat['lessons'].sort_by { |l| l['no'] }
end

# ---------------------------------------------------------------- konuşanlar
# okuma satırının başındaki etiket [Çekçe, Türkçe, İngilizce]. Çekçesi KADRO'daki label (yoksa name) ile aynı
# olmalı: 09-ses.js sesi ve 14-okuma.js konuşanı bu etiketten bulur. Türkçe ve İngilizce etiket ekranda gösterilmez
# (satırın çevirisinden silinir), yine de müfredatın Pravda/Nepravda cümlelerindeki karşılıklarla aynı tutulur.
ETIKET = {
  'S' => ['{A}', '{A}', '{A}'],
  'J' => ['Jakub', 'Jakub', 'Jakub'],
  'K' => ['Klára', 'Klára', 'Klára'],
  'V' => ['Věra', 'Věra', 'Věra'],
  'T' => ['Tomáš', 'Tomáš', 'Tomáš'],
  'P' => ['Petr', 'Petr', 'Petr'],
  'N' => ['Paní Nováková', 'Nováková Hanım', 'Mrs Nováková'],
  'D' => ['Pan Dvořák', 'Bay Dvořák', 'Mr Dvořák'],
  'C' => ['Číšník', 'Garson', 'Waiter'],
  'DR' => ['Doktorka', 'Doktor', 'Doctor'],
  'KL' => ['Klientka', 'Müşteri', 'Client']
}.freeze

# KADRO'ya ek: okuma etiketi (label) ve karakter kartındaki kısa ad (short)
KADRO_EK = {
  'novakova' => { label: 'Paní Nováková', short: 'Nováková' },
  'dvorak' => { label: 'Pan Dvořák', short: 'Dvořák' }
}.freeze

# tarayıcı sesinin ayarı (09-ses.js: setVoice). m erkek sesi, p perde, mp erkek sesiyle perde, r hız, vi kaçıncı kadın sesi
SES = {
  'jakub' => { m: true, p: 0.5, r: 0.92, mp: 0.9 },
  'klara' => { p: 1.35, r: 1.12, vi: 1 },
  'vera' => { p: 0.95, r: 0.98, vi: 1 },
  'novakova' => { p: 0.8, r: 0.86, vi: 0 },
  'petr' => { m: true, p: 0.56, r: 1, mp: 1 },
  'tomas' => { m: true, p: 0.64, r: 1.08, mp: 1.12 },
  'dvorak' => { m: true, p: 0.44, r: 0.88, mp: 0.78 },
  'cisnik' => { m: true, p: 0.6, r: 1.02, mp: 0.95 },
  'doktorka' => { p: 1.0, r: 0.95, vi: 0 },
  'klientka' => { p: 1.15, r: 1, vi: 1 }
}.freeze

def kadro_kisileri
  mufredat['characters'].reject { |c| c['speaker'] == 'S' }
end

# konuşan kodu → KADRO anahtarı (ana karakter: 0)
def kim(kod)
  return 0 if kod == 'S'
  c = kadro_kisileri.find { |x| x['speaker'] == kod } or raise "bilinmeyen konuşan: #{kod}"
  c['key']
end

def etiket(kod, dil)
  (ETIKET[kod] or raise "etiketi olmayan konuşan: #{kod}")[%w[cs tr en].index(dil)]
end

def buyuk_harf(s)
  s[0].upcase + s[1..-1]
end

# ---------------------------------------------------------------- veri
def veri_L
  dersler.map do |l|
    {
      day: l['no'], t: l['topic']['tr'],
      lines: l['reading'].map { |r| ["#{etiket(r['speaker'], 'cs')}: #{r['cs']}", "#{etiket(r['speaker'], 'tr')}: #{r['tr']}"] },
      cq: l['readingQuestions'].map { |q| [q['cs'], q['tr'], q['answers']] },
      tf: l['trueFalse'].map { |t| [t['cs'], t['answer'], t['tr']] },
      w: l['writing'].map { |w| [w['tr'], w['answers']] }
    }
  end
end

def veri_en_L
  dersler.each_with_object({}) do |l, h|
    h[l['no']] = {
      t: l['topic']['en'],
      lines: l['reading'].map { |r| "#{etiket(r['speaker'], 'en')}: #{r['en']}" },
      cq: l['readingQuestions'].map { |q| q['en'] },
      tf: l['trueFalse'].map { |t| t['en'] },
      w: l['writing'].map { |w| w['en'] }
    }
  end
end

def ders_adlari
  dersler.each_with_object({}) { |l, h| h[l['no']] = l['title']['tr'] }
end

def ders_adlari_en
  dersler.each_with_object({}) { |l, h| h[l['title']['tr']] = l['title']['en'] }
end

# Söyle: okunuş sütunu müfredatta yok; ekran okunuşu okunus() ile kendisi üretir (13-telaffuz.js)
def veri_PSETS
  dersler.map { |l| { day: l['no'], t: l['topic']['tr'], p: l['speak'].map { |s| [s['cs'], '', s['tr']] } } }
end

def veri_en_P
  dersler.each_with_object({}) { |l, h| h[l['no']] = { t: l['topic']['en'], p: l['speak'].map { |s| s['en'] } } }
end

# Konu: q[i] = [soru, seçenekler], ilk seçenek doğru cevap (müfredatta da öyle)
def veri_KONU(dil = 'tr')
  dersler.map { |l| { d: l['no'] }.merge(l['grammar'][dil]) }
end

# seçmeli soruda doğru cevabı başa al (12-yardimci.js: mcQuiz, doğru seçenek her zaman 0.)
def dogru_basa(secenekler, i)
  [secenekler[i]] + secenekler.each_with_index.reject { |_, j| j == i }.map(&:first)
end

def veri_DINLE
  dersler.map do |l|
    d = l['listening']
    {
      id: "g#{l['no']}", day: l['no'], sec: d['seconds'],
      title: d['title']['cs'], ttr: d['title']['tr'], scene: d['scene']['tr'],
      lines: d['lines'].map { |x| [kim(x['speaker']), x['cs'], x['tr']] },
      words: d['words'].map { |w| [w['cs'], w['tr']] },
      q: d['questions'].map { |q| [q['tr'], dogru_basa(q['options'], q['answer'])] }
    }
  end
end

def veri_en_D
  dersler.each_with_object({}) do |l, h|
    d = l['listening']
    h["g#{l['no']}"] = {
      ttr: d['title']['en'], scene: d['scene']['en'],
      lines: d['lines'].map { |x| x['en'] },
      words: d['words'].map { |w| w['en'] },
      q: d['questions'].map { |q| [q['en'], dogru_basa(q['options'], q['answer'])] }
    }
  end
end

ALANLAR = %w[job about likes style].freeze

def veri_KADRO
  kadro_kisileri.each_with_object({}) do |c, h|
    k = c['key']
    e = { name: buyuk_harf(c['name']) }
    e.merge!(KADRO_EK[k]) if KADRO_EK[k]
    e.merge!(role: c['role']['tr'], czr: c['role']['cs'], age: c['age'])
    ALANLAR.each { |f| e[f.to_sym] = c[f]['tr'] }
    e[:cz] = ALANLAR.map { |f| [f.to_sym, c[f]['cs']] }.to_h
    e[:v] = SES.fetch(k) { raise "ses ayarı yok: #{k}" }
    h[k] = e
  end
end

def veri_en_KADRO
  kadro_kisileri.each_with_object({}) do |c, h|
    h[c['key']] = { role: c['role']['en'] }.merge(ALANLAR.map { |f| [f.to_sym, c[f]['en']] }.to_h)
  end
end

# ---------------------------------------------------------------- sözlük
# Kelime kartı (17-akis.js: openCard) dokunulan kelimeyi küçük harfle arar: GLOSS[biçim], GLOSS_EN[biçim],
# LEMMA[biçim] = [sözlük hâli, 'v' | 'n', TR anlam, EN anlam], INF = mastarlar.
# Kaynaklar, öncelik sırasıyla (aynı biçim için önce gelen kazanır):
#   1. elle yazılan ek (icerik/sozluk-ek.json)
#   2. kelime listesinde tek başına duran kelime: "pes", "nahoře / dole" (yukarıda / aşağıda, sırayla eşlenir)
#   3. kelime listesindeki çekimli biçim: "běhat: běháte? běhám", "voda (vodu)" (sözlük hâliyle aynı başlayan)
#   4. kelime listesindeki kalıbın parçası: "dobré ráno" → dobré, ráno = "dobré ráno: günaydın" (bağlamıyla)
TEK, CEKIM, KALIP = 2, 3, 4

def kelimeler(s)
  s.to_s.scan(/\p{L}+/).map(&:downcase)
end

def sade(s)
  s.unicode_normalize(:nfd).gsub(/\p{Mn}/, '')
end

# aynı sözlük hâlinden mi: ilk iki harf (aksansız) aynı; olumsuz ne- öneki atlanır (nespí → spát)
def ayni_kok?(w, lemma)
  w = w[2..-1] if w.start_with?('ne') && !lemma.start_with?('ne') && w.size > 3
  sade(w)[0, 2] == sade(lemma)[0, 2]
end

def mastar_gibi?(w)
  w =~ /(t|ct|ci)\z/
end

# "a / b", "a, b", "a · b", "a; b": parantez içindeki ayırıcılar bölmez ("(kadın, geçmiş zaman)").
# Çekçe parça hangi ayırıcıyla bölündüyse çevirisi de yalnızca onunla bölünür ("líbí se mi / nelíbí se mi" ↔
# "seviyorum, hoşuma gidiyor / sevmiyorum").
AYIRICILAR = '·;/,'.freeze

def ayirici(s)
  derin = 0
  bulunan = []
  s.to_s.each_char do |ch|
    derin += 1 if ch == '('
    derin -= 1 if ch == ')' && derin > 0
    bulunan << ch if derin.zero? && AYIRICILAR.include?(ch)
  end
  AYIRICILAR.each_char.find { |c| bulunan.include?(c) }
end

def bol(s, ayir = AYIRICILAR)
  return [s.to_s.strip].reject(&:empty?) if ayir.nil?
  parcalar, cur, derin = [], +'', 0
  s.to_s.each_char do |ch|
    derin += 1 if ch == '('
    derin -= 1 if ch == ')' && derin > 0
    if derin.zero? && ayir.include?(ch)
      parcalar << cur
      cur = +''
    else
      cur << ch
    end
  end
  (parcalar << cur).map(&:strip).reject(&:empty?)
end

def temiz(s)
  s.to_s.gsub(/\{g:([^{}|]*)\|([^{}]*)\}/) { "#{$1} / #{$2}" }.gsub(/\{[^{}]*\}/, ' ')
   .gsub(/…|\.\.\./, ' ').gsub(/\s+/, ' ').gsub(/\s+([,;.:?!)])/, '\1').gsub(/\(\s+/, '(').strip
end

def parantezsiz(s)
  s.gsub(/\([^()]*\)/, ' ').gsub(/\s+/, ' ').gsub(/\s+([;,.:?!])/, '\1').strip
end

class Sozluk
  attr_reader :gloss, :lemma, :inf

  def initialize
    @gloss = {} # biçim → [öncelik, tr, en]
    @lemma = {} # biçim → [sözlük hâli, tür, tr, en]
    @inf = Set.new
  end

  def koy(w, oncelik, tr, en)
    c = @gloss[w]
    @gloss[w] = [oncelik, tr.strip, en.strip] if c.nil? || oncelik < c[0]
  end

  def lem(w, l, tur, tr, en)
    @lemma[w] ||= [l, tur, tr.strip, en.strip]
  end

  # bir kelime listesi girişi: {cs, tr, en}
  def giris(cs, tr, en)
    cs, tr, en = temiz(cs), temiz(tr), temiz(en)
    tum_tr, tum_en = "#{cs}: #{tr}", "#{cs}: #{en}"
    par = cs.scan(/\(([^()]*)\)/).flatten
    ana = parantezsiz(cs)
    # Türkçe ve İngilizce parantezler ancak Çekçedekilerle aynı sayıdaysa çevirileridir; yoksa anlamın parçasıdır
    ayni = par.any? && tr.scan(/\([^()]*\)/).size == par.size && en.scan(/\([^()]*\)/).size == par.size
    a_tr, a_en = ayni ? [parantezsiz(tr), parantezsiz(en)] : [tr, en]
    if ana.include?(':')
      bas, kalan = ana.split(':', 2).map(&:strip)
      b_tr, k_tr = a_tr.include?(':') ? a_tr.split(':', 2).map(&:strip) : [a_tr, nil]
      b_en, k_en = a_en.include?(':') ? a_en.split(':', 2).map(&:strip) : [a_en, nil]
      parca(bas, b_tr, b_en)
      bas_k = kelimeler(bas)
      fiil = b_en.start_with?('to ')
      ay = ayirici(kalan)
      parcalar = bol(kalan, ay)
      trs, ens = bol(k_tr, ay), bol(k_en, ay)
      parcalar.each_with_index do |seg, i|
        s_tr = trs.size == parcalar.size ? trs[i] : (k_tr || b_tr)
        s_en = ens.size == parcalar.size ? ens[i] : (k_en || b_en)
        kelimeler(seg).each do |w|
          next if bas_k.include?(w)
          if fiil && ayni_kok?(w, bas_k.first)
            koy(w, CEKIM, s_tr, s_en)
            lem(w, bas, 'v', b_tr, b_en)
          else
            koy(w, KALIP, "#{seg}: #{s_tr}", "#{seg}: #{s_en}")
          end
        end
      end
      tek = bas_k.first
    else
      parca(ana, a_tr, a_en)
      tek = kelimeler(ana).size == 1 ? kelimeler(ana).first : nil
      fiil = a_en.start_with?('to ')
    end
    ana_k = kelimeler(ana)
    par.each do |p|
      kelimeler(p).each do |w|
        next if ana_k.include?(w)
        if tek && ayni_kok?(w, tek)
          koy(w, CEKIM, a_tr, a_en)
          lem(w, tek, fiil ? 'v' : 'n', a_tr, a_en)
        else
          koy(w, KALIP, tum_tr, tum_en)
        end
      end
    end
  end

  # "a / b", "a, b", "a · b": Türkçe ve İngilizce de aynı sayıda parçaysa sırayla eşlenir
  def parca(s, tr, en)
    ay = ayirici(s)
    segs, trs, ens = bol(s, ay), bol(tr, ay), bol(en, ay)
    segs.each_with_index do |seg, i|
      s_tr = segs.size > 1 && trs.size == segs.size ? trs[i] : tr
      s_en = segs.size > 1 && ens.size == segs.size ? ens[i] : en
      ws = kelimeler(seg)
      next if ws.empty?
      @inf << ws.first if s_en.start_with?('to ') && mastar_gibi?(ws.first)
      if ws.size == 1
        koy(ws.first, TEK, s_tr, s_en)
      else
        ws.each { |w| koy(w, KALIP, "#{seg}: #{s_tr}", "#{seg}: #{s_en}") }
      end
    end
  end
end

def sozluk_ek
  @sozluk_ek ||= File.exist?(SOZLUK_EK) ? JSON.parse(File.read(SOZLUK_EK)) : { 'lemmalar' => {}, 'kelimeler' => {} }
end

# { otomatik: {gloss, gloss_en, lemma, inf}, elle: {…} , oncelik: biçim → kaynak }
def veri_sozluk
  s = Sozluk.new
  dersler.each do |l|
    (l['words'] + l['listening']['words']).each { |w| s.giris(w['cs'], w['tr'], w['en']) }
  end
  ek = sozluk_ek
  lemmalar = ek['lemmalar'] || {}
  elle = ek['kelimeler'] || {}
  e_gloss, e_en, e_lemma, cozulmeyen = {}, {}, {}, []
  # sözlük hâlinin anlamı ve türü: önce eki "lemmalar"ı, yoksa kelime listesinden tek kelime olarak gelen karşılık
  coz = lambda do |l|
    return lemmalar[l].values_at('tur', 'tr', 'en') if lemmalar[l]
    k = l.downcase
    g = s.gloss[k]
    return nil unless g && g[0] <= CEKIM
    [s.inf.include?(k.split.first) ? 'v' : 'n', g[1], g[2]]
  end
  elle.each do |w, x|
    e_gloss[w] = x['tr']
    e_en[w] = x['en']
    next unless x['lemma']
    tur, tr, en = coz.call(x['lemma'])
    if tur
      e_lemma[w] = [x['lemma'], tur, tr, en]
    else
      cozulmeyen << "#{w} → #{x['lemma']}"
    end
  end
  e_inf = lemmalar.select { |_, x| x['tur'] == 'v' }.keys.map { |k| k.split.first }.select { |w| mastar_gibi?(w) }
  e_inf += e_lemma.select { |w, x| x[1] == 'v' && x[0].split.first == w }.keys
  o_gloss = s.gloss.reject { |w, _| elle.key?(w) }
  {
    otomatik: {
      gloss: o_gloss.map { |w, x| [w, x[1]] }.sort.to_h,
      gloss_en: o_gloss.map { |w, x| [w, x[2]] }.sort.to_h,
      lemma: s.lemma.reject { |w, _| elle.key?(w) }.sort.to_h,
      inf: (s.inf.to_a - e_inf).sort
    },
    elle: { gloss: e_gloss.sort.to_h, gloss_en: e_en.sort.to_h, lemma: e_lemma.sort.to_h, inf: e_inf.uniq.sort },
    oncelik: s.gloss.transform_values(&:first).merge(elle.keys.map { |w| [w, 1] }.to_h),
    cozulmeyen: cozulmeyen
  }
end

# ---------------------------------------------------------------- JS yazımı
GENISLIK = 118

def js_str(s)
  JSON.generate(s).gsub(" ", ' ').gsub(" ", ' ').gsub('</', '<\/')
end

def js_anahtar(k)
  k = k.to_s
  k =~ /\A[A-Za-z_$][A-Za-z0-9_$]*\z/ || k =~ /\A(0|[1-9]\d*)\z/ ? k : js_str(k)
end

# sığarsa tek satır, sığmazsa her öğe ayrı satırda
def js(x, girinti = '')
  case x
  when Hash
    tek = '{' + x.map { |k, v| "#{js_anahtar(k)}:#{js(v, nil)}" }.join(',') + '}'
    return tek if girinti.nil? || girinti.size + tek.size <= GENISLIK
    g = girinti + ' '
    "{\n" + x.map { |k, v| "#{g}#{js_anahtar(k)}:#{js(v, g)}" }.join(",\n") + "\n#{girinti}}"
  when Array
    tek = '[' + x.map { |v| js(v, nil) }.join(',') + ']'
    return tek if girinti.nil? || girinti.size + tek.size <= GENISLIK
    g = girinti + ' '
    "[\n" + x.map { |v| g + js(v, g) }.join(",\n") + "\n#{girinti}]"
  when String then js_str(x)
  when nil then 'null'
  when true, false, Integer, Float then x.to_s
  else raise "yazılamayan değer: #{x.inspect}"
  end
end

# dizi ya da nesne, her öğesi bir satır: büyük veri okunaklı kalsın, değişiklikler satır satır görünsün
def js_satirlar(x)
  if x.is_a?(Array)
    "[\n" + x.map { |v| js(v, '') }.join(",\n") + "\n]"
  else
    "{\n" + x.map { |k, v| "#{js_anahtar(k)}:#{js(v, '')}" }.join(",\n") + "\n}"
  end
end

def js_sozluk(h)
  "{\n" + h.map { |k, v| "#{js_str(k)}:#{js(v, nil)}" }.join(",\n") + "\n}"
end

def dosyalar
  sz = veri_sozluk
  o, e = sz[:otomatik], sz[:elle]
  {
    '02-dersler-veri.js' => <<~JS,
      const L = [
      /* Oku ve Yaz: okuma metni (lines: ["Konuşan: Çekçe", "Konuşan: Türkçe"]), Çekçe sorular (cq: [soru, Türkçesi,
         kabul edilen cevaplar]), Pravda/Nepravda (tf: [cümle, doğru mu, Türkçesi]), Yaz (w: [Türkçe, kabul edilen cevaplar]).
         #{URETILDI}. */
      #{js_satirlar(veri_L)[2..-1]};
      /* ders adları (17-akis.js: KURS.dersAd); İngilizceleri 05-en-dersler.js'de UI_DIL.en'e eklenir */
      const DERS_AD=#{js_satirlar(ders_adlari)};
    JS
    '03-telaffuz-veri.js' => <<~JS,
      const PSETS = [
      /* Söyle: p: [Çekçe, okunuş (boş: ekran okunus() ile üretir), Türkçe]. #{URETILDI}. */
      #{js_satirlar(veri_PSETS)[2..-1]};
    JS
    '04-konu-veri.js' => <<~JS,
      const KONU=[
      /* Konu: dilbilgisi anlatımı; q: [soru, seçenekler], ilk seçenek doğru cevap. #{URETILDI}. */
      #{js_satirlar(veri_KONU)[2..-1]};
    JS
    '05-dinle-veri.js' => <<~JS,
      /* Dinleme: konuşan kadro (KADRO), ana karakterin sesi (HERO_V) ve her dersin dinlemesi (DINLE: lines [konuşan, Çekçe,
         Türkçe], konuşan 0 = ana karakter; q: [soru, seçenekler], ilk seçenek doğru cevap).
         #{URETILDI}. */
      const KADRO=#{js_satirlar(veri_KADRO)};
      const HERO_V=HERO.g==='m'?{m:true,p:.6,r:1,mp:1.05}:{p:1.08,r:1,vi:0};
      const DINLE=#{js_satirlar(veri_DINLE)};
    JS
    '05-en-dersler.js' => <<~JS,
      /* çeviri en: okuma ve yazma (CEVIRI.en.L, anahtar ders numarası) ve ders adları (UI_DIL.en). #{URETILDI}. */
      CEVIRI.en=CEVIRI.en||{};
      CEVIRI.en.L=#{js_satirlar(veri_en_L)};
      Object.assign(UI_DIL.en,#{js_satirlar(ders_adlari_en)});
    JS
    '05-en-dinle.js' => <<~JS,
      /* çeviri en: dinleme (CEVIRI.en.D, anahtar dinlemenin id'si) ve kadro (CEVIRI.en.KADRO). #{URETILDI}. */
      CEVIRI.en=CEVIRI.en||{};
      CEVIRI.en.D=#{js_satirlar(veri_en_D)};
      CEVIRI.en.KADRO=#{js_satirlar(veri_en_KADRO)};
    JS
    '05-en-konu.js' => <<~JS,
      /* çeviri en: konu (CEVIRI.en.K; İngilizce anlatım çeviri değil, ayrı yazıldı). #{URETILDI}. */
      CEVIRI.en=CEVIRI.en||{};
      CEVIRI.en.K=#{js_satirlar(veri_KONU('en'))};
    JS
    '05-en-telaffuz.js' => <<~JS,
      /* çeviri en: telaffuz (CEVIRI.en.P, anahtar ders numarası). #{URETILDI}. */
      CEVIRI.en=CEVIRI.en||{};
      CEVIRI.en.P=#{js_satirlar(veri_en_P)};
    JS
    '10-sozluk.js' => <<~JS
      /* Çekçe kelime → Türkçe karşılık (GLOSS), İngilizce karşılık (GLOSS_EN), çekimli biçim → [sözlük hâli, tür, TR, EN]
         (LEMMA), mastarlar (INF). Anahtar: sayfadaki biçim, küçük harf. Önce müfredatın kelime listelerinden üretilenler,
         sonra elle yazılan ek (icerik/sozluk-ek.json; aynı biçimde ek kazanır). #{URETILDI}. */
      const GLOSS=#{js_sozluk(o[:gloss])};
      const GLOSS_EN=#{js_sozluk(o[:gloss_en])};
      const LEMMA=#{js_sozluk(o[:lemma])};
      const INF=new Set(#{js(o[:inf], '')});
      /* elle yazılan ek: icerik/sozluk-ek.json */
      Object.assign(GLOSS,#{js_sozluk(e[:gloss])});
      Object.assign(GLOSS_EN,#{js_sozluk(e[:gloss_en])});
      Object.assign(LEMMA,#{js_sozluk(e[:lemma])});
      #{js(e[:inf], '')}.forEach(w=>INF.add(w));
    JS
  }
end

# ---------------------------------------------------------------- çalıştır
if $PROGRAM_NAME == __FILE__
  kontrol = ARGV.include?('--kontrol')
  farkli = []
  dosyalar.each do |ad, icerik|
    yol = File.join(JS, ad)
    eski = File.exist?(yol) ? File.read(yol) : nil
    next if eski == icerik
    farkli << ad
    File.write(yol, icerik) unless kontrol
  end
  if kontrol
    if farkli.empty?
      puts 'veri dosyaları: müfredatla güncel'
      exit 0
    end
    puts "veri dosyaları: müfredattan FARKLI (scripts/donustur.rb çalıştır): #{farkli.join(', ')}"
    exit 1
  end
  sz = veri_sozluk
  say = sz[:oncelik].values.group_by(&:itself).transform_values(&:size)
  puts farkli.empty? ? 'veri dosyaları zaten güncel' : "yazıldı: #{farkli.join(', ')}"
  puts "dersler: #{dersler.size}; kadro: #{veri_KADRO.size} kişi"
  puts "yazım düzeltmesi: #{YAZIM.values.sum} yer"
  YAZIM.sort.each { |k, v| puts "  #{k}: #{v}" }
  puts "sözlük: #{sz[:oncelik].size} biçim (elle #{say[1] || 0}, tek kelime #{say[TEK] || 0}, " \
       "çekimli #{say[CEKIM] || 0}, kalıptan #{say[KALIP] || 0}); LEMMA #{sz[:otomatik][:lemma].size + sz[:elle][:lemma].size}; " \
       "INF #{sz[:otomatik][:inf].size + sz[:elle][:inf].size}"
end
