# doctordice-web: published web build of Doctor Dice (GitHub Pages)

Built from repo doctordice-godot. Read its CLAUDE.md section "ขึ้นเว็บ doctordice-web กับประกาศ Discord" before publishing.

- Every push to main that changes build files posts an update to the Discord #announcements channel once Pages is live (`.github/workflows/discord-announce.yml`).
- Owner's rule (2026-12-22): every announcement carries an in-game screenshot of what that update changed. Put one 16:9 .jpg (1600 to 1920 wide, about 1 MB max) at `announce/YYYY-MM-DD-<what-changed>.jpg` in the same deploy commit as the build. Without one, the post falls back to `announce/cover.jpg`; tell the owner before pushing if you can't take the screenshot.
- Deploy commit message: a short first line, then `EN: ...` and `TH: ...` lines saying in player words what changed.
- Push on top of main without force. Never force-push or replace the whole repo: that deletes `.github/` and `announce/`.
- `[no-announce]` in a commit message keeps that push quiet.
