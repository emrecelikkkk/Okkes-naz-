# Ökkeş Naz 🤖

Ökkeş Naz, bir robot arkadaşın yazılımıdır. Şu an telefonda ve masaüstü tarayıcıda çalışır.
İleride aynı mantık ESP32 üzerinde gerçek bir robota taşınacaktır.

## Özellikler

- **Yüz:** Duruma göre değişen gözler (mutlu, üzgün, uykulu, şaşkın, şarjda, konuşurken). Gözler dokunmaya ve telefonun eğimine bakar.
- **Sev / Salla / Ekrana dokun:** Sevgi ve XP değişir.
- **Konuş:** Mikrofonla Türkçe konuşma (Chrome'da çalışır) ve sesli yanıt.
- **Şarj / Uyut:** Pil dolar veya yavaş azalır; robot uyuyabilir.
- **Hava:** Konumuna göre güncel hava (Open-Meteo, anahtar gerektirmez). Konum yoksa İstanbul.
- **Saat:** Telefonun saati.
- **Asistan:** Anahtar kelimelerle Türkçe sohbet (yerel, internet gerektirmez).
- **Günlük:** Kişisel notlar.
- **Sistem:** Evre, sevgi, pil, ses ayarı ve sıfırlama.
- **Telefona kurulabilir:** PWA olarak ana ekrana eklenir, çevrimdışı açılır (hava hariç).

## Çalıştırma

Node.js 18+ ve Python 3 yeterli.

```bash
npm test          # 27 birim testi
npm start         # http://localhost:8080 adresinde açar
```

## Telefona kurma (GitHub Pages ile)

1. Bu klasörü GitHub'a yükle (aşağıda).
2. GitHub'da depo → **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. Birkaç dakika sonra adres şöyle olur: `https://KULLANICI_ADIN.github.io/okkes-naz/`
4. Telefonda **Chrome** ile aç. Menüden **"Ana ekrana ekle"** (iPhone'da Safari → Paylaş → Ana Ekrana Ekle) seç.

Konum ve mikrofon HTTPS gerektirir; GitHub Pages bunu sağlar.

## GitHub'a yükleme

```bash
cd okkes-naz
git remote add origin https://github.com/KULLANICI_ADIN/okkes-naz.git
git push -u origin main
```

Depo henüz yoksa GitHub'da boş bir `okkes-naz` deposu oluştur, sonra yukarıdaki komutları çalıştır.

## Klasör yapısı

```
index.html          Arayüz iskeleti
css/style.css       Görünüm
js/core.js          Çekirdek mantık (durum, zaman, eylemler, sohbet). DOM yok.
js/face.js          Yüz çizimi ve hareketler
js/weather.js       Hava durumu alma
js/app.js           Düğme, panel, sohbet, ses bağlantıları
sw.js               Çevrimdışı önbellek
manifest.webmanifest Telefona kurulum bilgisi
tests/core.test.js  Birim testleri
```

## ESP32'ye geçiş planı

Mimari, donanımdan bağımsız olacak şekilde tasarlandı:

| Bugün (telefon)            | ESP32'de karşılığı                          |
|----------------------------|---------------------------------------------|
| Ekrana dokunma / Sev düğmesi | Dokunmatik sensör (TTP223) olayı → `Core.act(state, 'dokun')` |
| Telefon eğimi (gamma/beta) | MPU6050 ivmeölçer → `Face.setFollow` / `look()` |
| Simüle pil                 | Gerçek pil ölçümü (ADC) → `state.battery`  |
| Yüz ekranı (CSS gözler)    | OLED/TFT ekrana aynı ruh hali → `Core.moodOf()` |
| Hava durumu (Open-Meteo)   | Wi-Fi ile aynı API (ArduinoJson ile ayrıştırma) |
| Konuşma (tarayıcı sesi)    | I2S hoparlör / mikrofon modülü              |

`core.js` dosyası büyük ölçüde doğrudan taşınabilir: sadece JavaScript ise MicroPython
veya C++'a port edilir. Test senaryoları (`tests/`) iki tarafta da aynı davranışı doğrulamak için referans olur.

## Bilinen sınırlar

- Ses tanıma yalnızca Chrome/Edge'de tam çalışır; iPhone Safari'de sınırlıdır.
- iPhone'da eğim (gyro) izni için ayrı onay gerekebilir; o zaman gözler yine kendiliğinden bakar.
- Sohbet kural tabanlıdır: anahtar kelimelere göre cevap verir, genel bir yapay zeka değildir.
