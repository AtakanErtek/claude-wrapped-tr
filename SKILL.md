---
name: claude-wrapped
description: Use when someone says "claude wrapped", "/claude-wrapped", "my Claude Wrapped", "my year with Claude", "Claude Wrapped'im", "Claude ile yılım", "Claude yıl özeti", or asks for a Spotify Wrapped style recap of how they used Claude. Reads the local Claude Code history on this computer (sessions, prompts, models, skills, tools, projects, hours), plus a claude.ai chat export if they give one, then builds a Turkish Wrapped-style story page with music, a guess-the-number quiz, a Claude personality, and a shareable 1080x1920 summary card. Nothing is uploaded.
argument-hint: [claude.ai dışa aktarma zip'inin yolu] [--year 2026] [--name Deniz]
---

# Claude Wrapped (Türkçe)

Tek bir komut, kişinin Claude geçmişini Spotify Wrapped tarzında bir hikâyeye çevirir: müzikli, en fazla 23 tam ekran slayt ve sonunda kaydedip paylaşabileceği bir kart. Sayfa Türkçedir. Her şey kişinin bilgisayarında çalışır. API anahtarı, kurulum veya yükleme yok.

Kullanıcıyla Türkçe konuş.

İki kaynağı okur:

- **Bu bilgisayardaki Claude Code oturum kayıtları.** Her zaman okunur, ana kaynak budur.
- **claude.ai sohbet dışa aktarması**, sadece kullanıcı verirse. Claude uygulamasındaki sohbetleri aynı hikâyeye ekler ve bir "Claude uygulamasında" slaytı açar.

## Çalıştırma

1. Node'un kurulu olduğuna bak (18 veya üstü):

   ```bash
   node --version
   ```

   Yoksa, nodejs.org'dan Node LTS kurmasını söyle ve dur.

2. Eklenecek bir sohbet dışa aktarması olup olmadığına karar ver:
   - claude.ai dışa aktarmasının yolunu verdiyse (`.zip`, açılmış klasör ya da `conversations.json`), `--chat` ile geçir.
   - Dışa aktarmayı indirdiğini söyleyip yol vermediyse, İndirilenler klasöründeki en yeni `data-*.zip` dosyasını bul, hangi dosyayı bulduğunu söyle ve kullanmadan önce onay al. İçinde özel sohbetleri var.
   - Aksi halde `--chat` olmadan çalıştır. 3. adım hiç Claude Code geçmişi bulamazsa dışa aktarmayı sor, öncesinde sorma.

3. Wrapped'i oluştur. Verdiği diğer argümanları da geçir (`--year`, `--name`). Script ilerlemeyi stderr'e (İngilizce), bitmiş sayfanın yolunu stdout'a yazar ve sayfayı tarayıcıda açar.

   ```bash
   node "<bu skill klasörü>/scripts/wrapped.mjs" [--chat "<dışa aktarma yolu>"]
   ```

   - Büyük geçmişler bir iki dakika sürer (30 GB için yaklaşık 2 dakika). Ortamın izin veriyorsa arka planda çalıştır ve kullanıcıya taradığını söyle.
   - `--no-open` tarayıcıyı açmaz. `--out <klasör>` dosyaların yerini değiştirir (varsayılan `~/claude-wrapped/`).
   - `--year 2025`, geçmiş o kadar eskiye uzanıyorsa önceki bir yılı oluşturur.
   - Geçmiş olmadığını söyleyerek çıkarsa, kullanıcı bu bilgisayarda Claude Code'u neredeyse hiç kullanmamıştır. Çoğunlukla Claude uygulamasını kullanıyorsa dışa aktarmayı anlat: claude.ai'de ya da Claude Desktop'ta Ayarlar > Gizlilik > Export data. Anthropic 24 saat geçerli bir indirme bağlantısı e-postalar; telefon uygulamalarından yapılamaz. Team ve Enterprise planlarında bir yöneticinin izin vermesi gerekebilir. Sonra `--chat` ile yeniden çalıştır.
   - Dışa aktarmayı okuyamadığını söylerse, Claude Code kayıtları varsa yine onlardan oluşturur. Neyin başarısız olduğunu kullanıcıya söyle.

4. Sayfanın yanına yazılan JSON'u (`claude-wrapped-<yıl>.json`) oku ve sürprizleri bozmadan kısa bir ön gösterim ver: saatleri, favori modeli ve sonunda bir kişiliğin beklediğini. Sonra sayfanın yolunu ver, sesi açıp dokunarak ilerlemesini söyle.

5. JSON'da `coverage.partial` true ise tek satırda söyle: Claude Code varsayılan olarak 30 günden eski oturumları siler, bu yüzden Wrapped'in Claude Code kısmı `coverage.codeFirstDay` tarihinde başlıyor. `~/.claude/settings.json` dosyasına `"cleanupPeriodDays": 400` eklemek gelecek sefer için tam bir yılı tutar. Kullanıcı istemedikçe ayarlarını kendin değiştirme. Claude uygulamasını da kullanıyorsa, sohbet dışa aktarması yılın geri kalanını doldurur, çünkü claude.ai sohbet geçmişini tutar.

## Hikâyede neler var

Kapak, yılın ilk prompt'u (yazılarak), on iki küçük takvimde aktif günler ve en uzun seri, saat tahmin oyunu, Claude ile geçen saatler, prompt'lar ve kelimeler (roman rafı olarak), favori model, en çok çalışılan projeler, Claude uygulaması (sohbetler, mesajlar, artifact'ler, projeler, dosyalar, en uzun sohbet; sadece dışa aktarmayla), en çok kullanılan skill'ler, Claude'un alet çantası, iş türleri, diller, Claude saati (en yoğun saat ve bir saat tipi), en yoğun gün, kanıtlar (lütfen, teşekkürler, "Kesinlikle haklısın", Esc basmaları), yılın API fiyatlarıyla değeri, dilim tahmini, Claude kişiliği (12 tip ve dört harfli bir kod) ve paylaşım kartı.

Verisi olmayan slaytlar atlanır. Sadece sohbetten oluşan bir Wrapped'de model, skill, alet, dil, değer ve dilim slaytları olmaz, çünkü dışa aktarma bu verileri taşımaz.

Kontroller: ileri gitmek için sağ tarafa, geri gitmek için sol tarafa dokun, duraklatmak için basılı tut. Masaüstünde ok tuşları, boşluk, `p` (duraklat) ve `m` (sessiz) çalışır. URL'ye `?mute=1` eklemek sessiz başlatır. `?demo=1` örnek veriyi gösterir.

## Türkçe desteği

- Kanıtlar ve iş türleri hem İngilizce hem Türkçe ifadeleri sayar ("lütfen", "teşekkür", "harika", "yanlış", "düzelt", "oluştur" gibi). Türkçe ekler yüzünden Türkçe kalıplar kelimenin başından eşleşir. Kurallar `scripts/common.mjs` içinde.
- İş türlerinin iç adları İngilizcedir (puanlama bunlara bakar); sayfa bunları `assets/template.html` içindeki `GENRES` tablosuyla Türkçe gösterir.
- Kişilik metinleri ve kod harfleri (K/A, D/T, G/S, U/Ç) `scripts/wrapped.mjs` içinde.

## Gizlilik

- Tarama `~/.claude/projects/**.jsonl`, `~/.claude/history.jsonl` ve `~/.claude/stats-cache.json` dosyalarını (ya da ayarlıysa `CLAUDE_CONFIG_DIR`) ve kullanıcının gösterdiği dışa aktarma dosyasını okur. Hiçbir şey bilgisayardan çıkmaz.
- Sayfa yılın ilk prompt'unu, proje klasörlerinin adlarını ve en uzun sohbetin başlığını gösterir. Paylaşım kartı asla prompt metni, proje adı veya sohbet başlığı göstermez, yani paylaşmak güvenlidir.
- Paylaşmanın güvenli olup olmadığını sorarsa bunu söyle.

## Dosyalar

- `scripts/wrapped.mjs`: geçmişi dolaşır, taramayı worker thread'lerde çalıştırır, sohbet dışa aktarmasını birleştirir, istatistikleri hesaplar, JSON'u ve sayfayı yazar.
- `scripts/scan-worker.mjs`: Claude Code kayıtlarını ayrıştırır (modeller, aletler, skill'ler, slash komutları, MCP, diller, iş türleri, kanıtlar, aktif süre).
- `scripts/chat-export.mjs`: claude.ai dışa aktarmasını (zip, klasör ya da `conversations.json`) aynı biçime okur.
- `scripts/common.mjs`: iki okuyucunun paylaştığı puanlama kuralları (iş türleri, kanıtlar, kelime sayıları), İngilizce ve Türkçe.
- `assets/template.html`: hikâye oynatıcısı, müzik motoru ve paylaşım kartı. Veri içine gömülür, böylece çıktı tek parça bir HTML dosyasıdır.

## Tahminler

- Saatler, Claude'un aktif çalıştığı ya da prompt aldığı gerçek süredir; 10 dakikadan uzun boşluklar kesilir. Paralel oturumlar ve sohbetler bir kez sayılır; "Claude senin adına toplam X saat çalıştı" satırı toplanmış süreyi gösterir.
- Değer, Claude Code token sayılarına model başına Anthropic liste fiyatlarının uygulanmasıdır. Sohbetler bir şey eklemez, çünkü dışa aktarmada token sayısı yoktur. Abonenin ödediği tutar değildir ve slayt bunu söyler.
- Dilim tahmini, Anthropic'in yayımladığı Claude Code rakamına (aktif gün başına ortalama yaklaşık $13, kullanıcıların %90'ı için $30'ın altında) uydurulan log-normal bir dağılımdan gelir. Bir tahmindir ve slayt dipnotu da bunu söyler.
- claude.ai dışa aktarma biçimi yayımlanmamıştır. Okuyucu şimdiye kadar görülen iki mesaj biçimini de kabul eder (`text` alanı ve `content` blokları). Gerçek bir dışa aktarma sıfır sohbet okunursa, `conversations.json` dosyasını `chat-export.mjs` ile karşılaştır.
