# The Android app

A small app (about 40 KB) that opens the live game full screen. The game is not inside it, so
uploading a new `index.html` updates everyone and the app never needs a reinstall for that.

**Download:** https://nabeel-personal-project.iqbalnabeel-bca.workers.dev/age-of-crowns.apk
(served by Cloudflare from `download/`; the same file is on GitHub Pages at `download/age-of-crowns.apk`).

- **The game's address must not change.** The app keeps saved games under that address.
- **Saves are the app's own.** It cannot see games saved in the browser. Sign in with Google in
  both and the game follows you, or move one with Save code and Import save code.
- **Signing in** opens the phone's browser, because Google does not allow it inside an app.
- **Back** closes what is open in the game. With nothing open it goes to the home screen.
- **No internet:** it opens the copy of the game the phone kept, if there is one.
- **Invite links** open in the browser. In the app, type the world code instead.

## Building

`build.sh` has the packages it needs at the top. It needs no Android Studio.
Run it bare for a test build. For the real APK, raise `VERSION_CODE`, pass the signing key, and
copy `out/age-of-crowns.apk` into `download/`.

**The signing key is not here and must never be: this repository is public.** It is in the
Claude project's files, in `android-signing/`. An APK signed with any other key cannot update the
installed app.

`.github/workflows/android.yml` builds a test copy on each change here and runs
`tools/emulator-check.mjs` on an Android 15 emulator against the live game.
