# Claude Wrapped

Your year with Claude, told like Spotify Wrapped. Type `/claude-wrapped` in Claude Code, and it turns the history already on your computer into a story: your hours, top model, most-played skills, your biggest day, the receipts, and your Claude personality, with its own music and a share card at the end.

Presented by AIS. An unofficial fan project, not affiliated with Anthropic or Spotify.

## Install

You need [Claude Code](https://claude.com/claude-code) and Node 18 or newer (`node --version`; get it at [nodejs.org](https://nodejs.org)).

**Easiest:** open Claude Code and paste this:

```
Install the skill from https://github.com/nateherkai/claude-wrapped into my ~/.claude/skills/claude-wrapped folder
```

**Or do it yourself:**

Mac or Linux:

```bash
git clone https://github.com/nateherkai/claude-wrapped ~/.claude/skills/claude-wrapped
```

Windows (PowerShell):

```powershell
git clone https://github.com/nateherkai/claude-wrapped "$env:USERPROFILE\.claude\skills\claude-wrapped"
```

## Run

Start a new Claude Code chat and type:

```
/claude-wrapped
```

Claude scans your history, builds the page, and opens it in your browser. Turn the sound on and tap through. At the end, pick a color and save your card.

You can also run it without Claude:

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs
```

Options: `--year 2025`, `--name Alex`, `--chat <export zip>`, `--out <folder>`, `--no-open`.

The page is saved to `~/claude-wrapped/claude-wrapped-<year>.html`. It's one file, so you can open it again any time.

## Use the Claude app too?

Your Claude Code history is on your computer, but your Claude app chats live on claude.ai. To add them:

1. On claude.ai or Claude Desktop, go to Settings > Privacy and click "Export data". It can't be done from the phone apps.
2. Anthropic emails you a download link. Download the zip right away, because the link expires after 24 hours.
3. Run `/claude-wrapped` and tell Claude where the zip is, for example "use my export at ~/Downloads/data-2026-12-01.zip".

You don't need to unzip it. On Team and Enterprise plans an owner may need to allow exports first. If you only use the Claude app, you still run this from Claude Code.

The export format isn't published, so if your export reads as zero chats, the script prints what it found. Please open an issue with that output (not your chats).

## Privacy

Everything runs on your computer and nothing is uploaded. The page shows your first prompt of the year, your project folder names, and your longest chat's title. The share card leaves all of those out, so it's safe to post.

## Want a full year next time?

Claude Code deletes sessions older than 30 days by default. To keep a whole year, add this to `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

## License

MIT. The AIS logo in `assets/` is a trademark of AI Automation Society and isn't covered by the license.
