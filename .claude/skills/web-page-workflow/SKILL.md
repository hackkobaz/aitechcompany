---
name: web-page-workflow
description: AI TECH COMPANY web sayfalarını (demo_web/*.html) kontrol etme, renk/kontrast denetimi, ekran görüntüsü alma, hata düzeltme ve yeni sayfa hazırlama iş akışı. Web sayfası açma, gözden geçirme veya ekran görüntüsü istendiğinde kullan.
---

# Web Sayfası İş Akışı (AI TECH COMPANY)

Kapsam: `demo_web/` altındaki tek dosyalık HTML sayfalar (ör. `AI_TECH_COMPANY_V6.html`).
Müşteriye dönük metin Almanca olmalı. Yanıtlar Türkçe.

## 1. Kapsam ve yedek
- Hedef dosyayı belirle. Çalışmadan önce `_yedek_<tarih>` klasörüne yedek al (silme yok).
- Sayfanın yerel bağımlılıklarını oku: `<script src>`, `<a href>`, `<img src>`.

## 2. Bağlantı ve varlık kontrolü (ilk adım)
Göreli yollar sayfanın bulunduğu klasöre göre çözülür. Her yolu şöyle doğrula:
```bash
cd <proje>; for p in $(grep -oE '(href|src)="[^"#:]+' <dosya> | sed 's/.*="//' | sort -u); do
  [ -e "$(dirname <dosya>)/$p" ] && echo "OK $p" || echo "KIRIK $p"; done
```
Sık hata: sayfa `demo_web/` içindeyken `blog/` veya `otomasyon_ornekleri/` ana klasörde
duruyor → yol `../` ile düzeltilmeli.

## 3. Renk ve kontrast denetimi
- Açık ve koyu tema için ayrı değerler tanımlı olmalı.
- **CSS değişken döngüsü tuzağı:** `--x:var(--x)` gibi kendine referans veren
  tanımlar geçersiz olur (koyu temada gradient metin ve kartlar kaybolur).
  Kontrol: `grep -n "var(--\([a-z0-9-]*\))" <dosya>` içinde `:root` satırındaki
  her `--ad:var(--ad)` ifadesini ara ve tanımsız değişkenleri (ör. `--panel`) listele.
- WCAG kontrastı (metin için en az 4.5:1). Hesap:
```python
def L(h):
    c=[int(h.lstrip('#')[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    x,y=sorted([L(a),L(b)],reverse=True); return round((x+0.05)/(y+0.05),2)
```
- Küçük etiket metinleri (eyebrow, 11px) için açık temada accent rengi en az 4.5 olmalı.

## 4. Ekran görüntüsü
```bash
bash .claude/skills/web-page-workflow/scripts/screenshot.sh "<html-abs>" "<png-abs>" 1440 2600
```
- Çıktılar `demo_web/_screenshots/` altında. Önce `before_*`, düzeltmeden sonra `after_*`.
- Edge varsayılan olarak koyu temayı açar. Açık tema görüntüsü için tema düğmesi
  elle değiştirilir veya kullanıcıdan ekran görüntüsü istenir.
- Mobil (390px) denemesinde Edge minimum pencere genişliği ~496px olduğundan kırpma olur.
  Taşma kontrolü için DOM'da `scrollWidth > innerWidth` ölçümü yap (geçici kopya, sonra sil).
- Ekran görüntüsünü `Read` ile aç ve gözle kontrol et (başlık gradient, hero hizası, kartlar).

## 5. Gözden geçirme kontrol listesi
- [ ] Hero ve bölümler `.wrap`/max-genişlik ile hizalı mı (sol kenara yapışma yok mu)
- [ ] Gradient başlık parçaları görünür mü (koyu ve açık tema)
- [ ] Tüm iç bağlantılar ve script yolları çalışıyor mu (adım 2)
- [ ] Yer tutucu metinler (`[falls vorhanden]` vb.) müşteriye çıkmadan önce kaldırılmalı veya açıkça işaretlenmeli
- [ ] Doğrulanmamış iddialar yok (ör. "DSGVO-konform", "schnell") — CLAUDE.md gereği müşteri sayfasında kanıtsız iddia yasak
- [ ] Yasal sayfalar: Impressum (§ 5 DDG), Datenschutz (DSGVO) — kişisel veri yalnızca kullanıcının onayladığı kadar
- [ ] Chat/metin çok dilli ise DE/EN/TR anahtarları eksiksiz
- [ ] `robots noindex` durumu bilinçli mi (demo ise evet, yayın ise kaldır)

## 6. Düzeltme kuralları
- Minimal ve hedefli düzenleme; ilgisiz kodu refactor etme.
- Düzeltmeden önce yedek; sonra adım 2–4'ü tekrarla ve "önce/sonra" karşılaştır.
- Müşteriye gönderilecek metin, yasal bilgi veya dış iletişim için kullanıcı onayı al.

## 7. Bitiş
- Sonucu en fazla 5 madde ile özetle: bulunan hatalar, yapılan düzeltmeler, ekran görüntüleri,
  doğrulanamayanlar (ör. light tema görüntüsü, gerçek mobil cihaz).
- `PROJECT_STATUS.md` önemli kilometre taşında güncellenir.
