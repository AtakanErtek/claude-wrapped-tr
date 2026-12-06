# Claude Wrapped - Türkçe

Bu proje, [claude-wrapped](https://github.com/nateherkai/claude-wrapped) projesinin Türkçe dil desteği eklenmiş ve geliştirilmiş sürümüdür.

Claude ile geçen yılın, Spotify Wrapped tarzında. Claude Code'da `/claude-wrapped` yaz; bilgisayarında zaten duran geçmişini bir hikâyeye çevirsin: saatlerin, favori modelin, en çok kullandığın skill'ler, en yoğun günün, küçük kanıtlar ve Claude kişiliğin. Kendi müziği ve sonunda paylaşılabilir bir kartıyla.

Resmî olmayan bir hayran projesidir. Anthropic veya Spotify ile bağlantısı yoktur.

## Neler göreceksin

Bir hikâye gibi dokunarak geçtiğin, en fazla 23 tam ekran slayt. Açıldıkça büyüyen bir müzik eşlik ediyor. Aşağıdaki görüntüler uydurma bir kullanıcının örnek verisinden yapıldı; seninki kendi sayılarını gösterir.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/kapak.png" width="180" alt="Kapak"> | <img src="docs/ilk-prompt.png" width="180" alt="Yılın ilk prompt'u"> | <img src="docs/gunler.png" width="180" alt="On iki takvimde aktif günler"> | <img src="docs/saatler.png" width="180" alt="Claude ile geçen saatler"> |
| Kapak | İlk prompt | Aktif günler | Saatler (bir tahmin oyunundan sonra) |
| <img src="docs/model.png" width="180" alt="Favori model"> | <img src="docs/skilller.png" width="180" alt="En çok kullanılan skill'ler"> | <img src="docs/kanitlar.png" width="180" alt="Kanıtlar"> | <img src="docs/kisilik.png" width="180" alt="Claude kişiliği"> |
| Favori model | Favori skill'ler | Kanıtlar | Kişiliğin |

Bunların yanında en çok çalıştığın projeler, Claude'un alet çantası, iş türlerin, dillerin, Claude saatin, en yoğun günün, yılının API fiyatlarıyla değeri ve kabaca kaçıncı dilimde olduğun da var.

Sonunda dört renkte, 1080x1920 boyutunda bir paylaşım kartı alırsın. Kartta prompt'ların ve proje adların yer almaz, yani paylaşmak güvenlidir.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/kart-1.png" width="180" alt="Paylaşım kartı, turuncu"> | <img src="docs/kart-2.png" width="180" alt="Paylaşım kartı, mor"> | <img src="docs/kart-3.png" width="180" alt="Paylaşım kartı, koyu"> | <img src="docs/kart-4.png" width="180" alt="Paylaşım kartı, pembe"> |

## Orijinal Proje

https://github.com/nateherkai/claude-wrapped

## Yapılan Değişiklikler

- Türkçe dil desteği eklendi: Türkçe yazılmış prompt'lar da sayılıyor. "Lütfen", "teşekkürler", "harika", "yanlış" gibi ifadeler ve Claude'un "haklısın" demesi kanıtlara giriyor. "Düzeltir misin", "sayfayı oluştur" gibi ifadelerden iş türü tespit ediliyor.
- Arayüz metinleri Türkçeye çevrildi: tüm slaytlar, kişilikler, paylaşım kartı ve butonlar. Tarihler "5 Kasım", sayılar "3.485" ve "11,7", yüzdeler "%42" biçiminde. Kartta isim doğru ekle yazılıyor (Atakan'ın, Ali'nin).
- Dokümantasyon Türkçeleştirildi: bu README ve `SKILL.md`.
- AIS logosu çıkarıldı. Orijinal projedeki AIS logosu AI Automation Society'nin markasıdır ve MIT lisansı kapsamında değildir, bu yüzden bu sürümde yer almıyor.

## Kurulum

[Claude Code](https://claude.com/claude-code) ve Node 18 veya üstü gerekiyor (`node --version` ile bakabilirsin; yoksa [nodejs.org](https://nodejs.org)).

**En kolayı:** Claude Code'u aç ve şunu yapıştır:

```
https://github.com/AtakanErtek/claude-wrapped-tr adresindeki skill'i ~/.claude/skills/claude-wrapped klasörüme kur
```

**Ya da kendin kur:**

Windows (PowerShell):

```powershell
git clone https://github.com/AtakanErtek/claude-wrapped-tr "$env:USERPROFILE\.claude\skills\claude-wrapped"
```

Mac veya Linux:

```bash
git clone https://github.com/AtakanErtek/claude-wrapped-tr ~/.claude/skills/claude-wrapped
```

## Çalıştırma

Yeni bir Claude Code sohbeti aç ve yaz:

```
/claude-wrapped
```

Claude geçmişini tarar, sayfayı oluşturur ve tarayıcında açar. Sesi aç ve dokunarak ilerle. Sonunda bir renk seç ve kartını kaydet.

Claude olmadan da çalıştırabilirsin:

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs
```

Seçenekler: `--year 2025`, `--name Deniz`, `--chat <dışa aktarma zip'i>`, `--out <klasör>`, `--no-open`.

Sayfa `~/claude-wrapped/claude-wrapped-<yıl>.html` olarak kaydedilir. Tek bir dosyadır, istediğin zaman yeniden açabilirsin.

## Claude uygulamasını da mı kullanıyorsun?

Claude Code geçmişin bilgisayarında durur, ama Claude uygulamasındaki sohbetlerin claude.ai'de. Onları da eklemek için:

1. claude.ai'de ya da Claude Desktop'ta Ayarlar > Gizlilik bölümüne git ve "Export data"ya tıkla. Telefon uygulamalarından yapılamıyor.
2. Anthropic sana bir indirme bağlantısı e-postalar. Zip'i hemen indir, bağlantı 24 saat sonra geçersiz olur.
3. `/claude-wrapped` çalıştır ve Claude'a zip'in yerini söyle, örneğin "~/Downloads/data-2026-12-01.zip dosyasını kullan".

Zip'i açmana gerek yok. Team ve Enterprise planlarında dışa aktarmaya önce bir yöneticinin izin vermesi gerekebilir. Sadece Claude uygulamasını kullanıyorsan da bunu Claude Code'dan çalıştırırsın.

## Gizlilik

Her şey senin bilgisayarında çalışır, hiçbir şey yüklenmez. Sayfa yılın ilk prompt'unu, proje klasörlerinin adlarını ve en uzun sohbetinin başlığını gösterir. Paylaşım kartı bunların hiçbirini içermez, yani paylaşmak güvenlidir.

## Gelecek sefer tam bir yıl ister misin?

Claude Code varsayılan olarak 30 günden eski oturumları siler. Bütün bir yılı tutmak için `~/.claude/settings.json` dosyasına şunu ekle:

```json
{ "cleanupPeriodDays": 400 }
```

## Lisans

MIT License. Orijinal geliştiricinin (Nate Herk) telif hakkı ve lisans bildirimleri `LICENSE` dosyasında korunmuştur.
