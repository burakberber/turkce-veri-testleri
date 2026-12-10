# Türkçe veri testleri

[English](./README.md)

CSV içe aktarırken `1.234` kaç lira eder? Arama kutusuna `IĞDIR` yazan biri `ığdır` kaydını bulabilir mi? Bu depo tutar, tarih ve şehir adı işleyen uygulamalar için on küçük regresyon testi içerir.

## Çalıştır

Node.js 22 veya üzeriyle proje klasöründe çalıştır. Paket kurulumu gerekmez.

```sh
node --test vakalar.test.mjs
```

## Kendi projende kullan

Depoyu fork et ve `donustur.mjs` içindeki üç fonksiyonu kendi uygulamana bağla. Başka bir dil kullanıyorsan [test verisini](./vakalar.csv) alman yeterli. Her satır bir işleme verilen girdiyi, beklenen sonucu ve yakalamak istediğin hatayı içerir.

| İşlem | Girdi | Beklenen sonuç |
| --- | --- | --- |
| tutar | 1.234,56 | 1234.56 |
| tarih | 03.04.2026 | 2026-04-03 |
| arama | IĞDIR | ığdır |

Tutar testleri Türkçe biçimde yazılmış değerleri iki ondalıklı metne çevirir. Tarihler gün.ay.yıl sırasındadır. Arama anahtarları Türkçe küçük harfe çevrilir ve aksanları korur. HATA beklenen satırlarda JavaScript örneği RangeError fırlatır. Bu kuralları ürününün kabul ettiği biçimlere göre uyarlayabilirsin.

## Bir vaka ekle

UTF-8 kodlu CSV dosyasına benzersiz kimlikli bir satır ekle. Alanları noktalı virgülle ayır ve alan içinde satır sonu veya noktalı virgül kullanma. Testi çalıştır. Pull request açıklamasında örneğin hangi kullanıcı hatasını önlediğini bir cümleyle anlat. Gerçek müşteri kayıtları yerine uydurma girdiler kullan.
