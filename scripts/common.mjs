// Claude Wrapped: helpers shared by the Claude Code scanner and the claude.ai chat export reader.

export const GAP_CAP_MS = 10 * 60 * 1000; // idle gaps longer than this do not count as active time

// Use-case "genres", scored from the first prompts of each session or chat.
export const CATEGORIES = [
  ['Building apps & sites', /\b(build|app|website|site|landing page|component|frontend|front-end|react|next\.?js|ui|page|feature|implement|dashboard|game|prototype|mvp|extension)\b/g],
  ['Fixing bugs', /\b(bug|bugs|error|errors|fix|fixing|broken|crash|crashing|failing|fails|doesn'?t work|not working|issue|traceback|exception|stack trace|debug)\b/g],
  ['Automation & agents', /\b(automate|automation|workflow|n8n|zapier|make\.com|agent|agents|cron|schedule|scheduled|webhook|integration|mcp|pipeline|bot|scrape|scraper)\b/g],
  ['Writing & content', /\b(write|writing|rewrite|script|post|linkedin|email|copy|blog|article|caption|newsletter|youtube|outline|tweet|thread|hook|title|description|proposal)\b/g],
  ['Data & analysis', /\b(data|analy[sz]e|analysis|csv|spreadsheet|sheet|excel|chart|report|metrics|sql|database|numbers|stats|dashboard|forecast)\b/g],
  ['Research & learning', /\b(research|explain|what is|how does|how do|learn|compare|summari[sz]e|understand|teach|why does|find out)\b/g],
  ['Design & media', /\b(design|logo|thumbnail|image|images|video|animation|animate|color|font|style|brand|branding|figma|render|edit|photo|music)\b/g],
  ['DevOps & setup', /\b(deploy|deployment|install|setup|set up|config|configure|server|docker|git|github|vercel|netlify|env|ssh|vps|aws|domain|dns|ci)\b/g],
  ['Refactoring & cleanup', /\b(refactor|clean ?up|organi[sz]e|rename|simplify|restructure|reorgani[sz]e|migrate|migration|tidy)\b/g],
  ['Testing & review', /\b(test|tests|testing|review|audit|verify|check|qa|lint|coverage)\b/g],
];

// Turkish stems. Turkish adds suffixes ("düzelt" -> "düzeltir misin"), so these match a word START,
// not a whole word. JS \b does not see letters like ö/ç/ş as word characters, hence \p{L}.
const trStems = s => new RegExp(`(?<!\\p{L})(?:${s})`, 'gu');
const TR_CATEGORIES = {
  'Building apps & sites': trStems('uygulama|sayfa|bileşen|arayüz|özellik|oluştur|geliştir|ekle(?!nti)|eklenti|oyun|prototip|portfolyo'),
  'Fixing bugs': trStems('hata|düzelt|bozuk|bozul|çalışmıyor|çöküyor|çöktü|sorun|patlıyor|olmuyor'),
  'Automation & agents': trStems('otomasyon|otomatik|iş akışı|ajan|zamanla|entegrasyon'),
  'Writing & content': trStems('yaz(?!ılım)|metin|gönderi|paylaşım|e-?posta|makale|başlık|açıklama|çevir|özgeçmiş|teklif'),
  'Data & analysis': trStems('veri|analiz|tablo|grafik|rapor|istatistik|hesapla'),
  'Research & learning': trStems('araştır|açıkla|nedir|nasıl|öğren|karşılaştır|özetle|anlat|neden|niye'),
  'Design & media': trStems('tasarım|tasarla|görsel|resim|animasyon|renk|yazı tipi|stil|marka|fotoğraf|müzik|kapak'),
  'DevOps & setup': trStems('kurulum|kurar mısın|yükle|ayarla|yapılandır|sunucu|yayınla|alan adı'),
  'Refactoring & cleanup': trStems('yeniden düzenle|temizle|sadeleştir|toparla|yeniden adlandır|taşı'),
  'Testing & review': trStems('incele|gözden geçir|denetle|doğrula|kontrol'),
};

// "İ".toLowerCase() leaves a combining dot behind; drop it so Turkish stems still match.
export const lower = s => s.toLowerCase().replace(/̇/g, '');

export function categorize(text) {
  if (!text) return 'Everything else';
  const t = lower(text);
  let cat = null, best = 0;
  for (const [name, re] of CATEGORIES) {
    const n = (t.match(re) || []).length + (t.match(TR_CATEGORIES[name]) || []).length;
    if (n > best) { best = n; cat = name; }
  }
  return cat || 'Everything else';
}

export const pad = n => (n < 10 ? '0' + n : '' + n);
export const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

export function wordCount(s) {
  let n = 0, inWord = false;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    const ws = c === 32 || c === 10 || c === 9 || c === 13;
    if (!ws && !inWord) { n++; inWord = true; } else if (ws) inWord = false;
  }
  return n;
}

export function newAgg() {
  return {
    files: 0, bytes: 0, subagentFiles: 0,
    models: {},               // model -> { msgs, input, output, cacheRead, cacheWrite }
    tools: {}, skills: {}, slash: {}, mcp: {}, agentTypes: {}, langs: {},
    hours: new Array(24).fill(0), weekdays: new Array(7).fill(0),
    days: {},                 // YYYY-MM-DD -> { prompts, msgs, minutes, tokens, sessions }
    sessions: [],
    prompts: 0, promptWords: 0, slashPrompts: 0,
    please: 0, thanks: 0, sorry: 0, swears: 0, pushback: 0, allCaps: 0, questions: 0, wow: 0,
    interrupts: 0, absolutelyRight: 0, greatQuestion: 0, claudeWords: 0, assistantTurns: 0,
    gitCommits: 0, gitPushes: 0, webSearches: 0, webFetches: 0, subagentsSpawned: 0, todoUpdates: 0,
    linesWritten: 0, filesTouched: 0,
    entrypoints: {}, versions: {},
    firstPrompt: null, longestPrompt: null,
  };
}

// Turkish receipts. Not global, since .test() on a /g regex keeps state between calls.
// Short words get an end check too, so "lan" does not match "landing".
const trWord = s => new RegExp(`(?<!\\p{L})(?:${s})`, 'u');
const TR_RECEIPTS = {
  please: trWord('lütfen|rica etsem|rica ederim'),
  thanks: trWord('teşekkür|sağ ?ol|eyvallah|eline sağlık|tşk|mersi(?!\\p{L})'),
  sorry: trWord('pardon|özür|kusura bakma'),
  swears: trWord('(?:amk|aq|lan|yuh)(?!\\p{L})|siktir|sikeyim|kahretsin|lanet'),
  pushback: trWord('yanlış|ha[lâ]a (?:çalışmıyor|olmadı|bozuk|aynı)|olmadı|istediğim bu değil|tekrar dene|bozdun'),
  wow: trWord('harika|mükemmel|süper|muhteşem|efsane|bayıldım|şahane|vay(?!\\p{L})|çok güzel'),
};

// Counts one human prompt into the aggregate: words, the receipts, questions, and ALL CAPS.
// Returns the prompt's word count.
export function scorePrompt(A, prompt) {
  const words = wordCount(prompt);
  A.promptWords += words;
  const low = lower(prompt);
  if (/\b(please|pls|plz)\b/.test(low) || TR_RECEIPTS.please.test(low)) A.please++;
  if (/\b(thank you|thanks|thx|ty|appreciate it)\b/.test(low) || TR_RECEIPTS.thanks.test(low)) A.thanks++;
  if (/\b(sorry|my bad|apologies)\b/.test(low) || TR_RECEIPTS.sorry.test(low)) A.sorry++;
  if (/\b(wtf|wth|ffs|fuck\w*|shit\w*|damn\w*|goddamn|ugh+|bruh)\b/.test(low) || TR_RECEIPTS.swears.test(low)) A.swears++;
  if (/\b(that'?s wrong|still (not|broken|doesn'?t|isn'?t)|not what i (asked|wanted)|doesn'?t work|try again|you broke|nope)\b/.test(low) || TR_RECEIPTS.pushback.test(low)) A.pushback++;
  if (/\b(wow|amazing|incredible|perfect|beautiful|love it|nailed it|awesome|insane)\b/.test(low) || TR_RECEIPTS.wow.test(low)) A.wow++;
  if (prompt.includes('?')) A.questions++;
  const letters = prompt.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, '');
  if (letters.length >= 12 && letters.replace(/[^A-ZÇĞİÖŞÜ]/g, '').length / letters.length > 0.75) A.allCaps++;
  return words;
}

// Counts one Claude reply's text: words and the catchphrases.
export function scoreReply(A, text) {
  A.claudeWords += wordCount(text);
  if (/absolutely right|haklısın/i.test(text)) A.absolutelyRight++;
  if (/great question|güzel soru|harika (bir )?soru/i.test(text)) A.greatQuestion++;
}
