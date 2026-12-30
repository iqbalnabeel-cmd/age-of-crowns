#!/usr/bin/env bash
# Installs the app on a running Android emulator and drives it against the live game.
# Leaves screenshots in android/out/shots. Exits non-zero if a step fails.
set -uo pipefail
cd "$(dirname "$0")/.."
PKG=com.nabeel.ageofcrowns
S=out/shots; mkdir -p $S; FAIL=0
shot(){ adb exec-out screencap -p > "$S/$1.png"; }
texts(){ adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml; }
wait_for(){ for _ in $(seq 1 25); do texts | grep -qi -- "$1" && return 0; sleep 2; done; return 1; }
check(){ if wait_for "$2"; then echo "PASS $1"; else echo "FAIL $1 (no '$2' on screen)"; FAIL=1; fi; shot "$3"; }
tap(){ # taps the middle of the first thing whose text matches
  local b; b=$(texts | grep -oiE "<node[^>]*(text|content-desc)=\"[^\"]*$1[^>]*>" | grep -oE 'bounds="[^"]*"' | head -1 | grep -oE '[0-9]+' | tr '\n' ' ')
  set -- $b; [ $# -eq 4 ] || { echo "could not find a thing to tap"; return 1; }
  adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); }
front(){ adb shell dumpsys activity activities | grep -E 'ResumedActivity' | grep -q $PKG; }
start(){ adb shell am start -W -n $PKG/.MainActivity >/dev/null; }

adb install -r out/age-of-crowns.apk || exit 1
start
check "live game loads" "Play online with a friend" 1-start
tap "Play online with a friend"; sleep 4; shot 2-online
adb shell input keyevent BACK; sleep 2
if front; then echo "PASS back closes a screen and stays in the game"; else echo "FAIL back left the game"; FAIL=1; fi
check "start screen after back" "Play online with a friend" 3-after-back
tap "England" || tap "France"; sleep 1
adb shell input swipe 500 1500 500 300 300; sleep 1
tap "Begin the conquest"; sleep 8; shot 4-in-game
adb shell settings put system accelerometer_rotation 0
adb shell settings put system user_rotation 1; sleep 4; shot 5-sideways
adb shell settings put system user_rotation 0; sleep 3
adb shell input keyevent BACK; sleep 2
if front; then echo "FAIL back with nothing open should go to the home screen"; FAIL=1; else echo "PASS back with nothing open goes home"; fi
adb shell am force-stop $PKG; start
check "saved game is still there after closing the app" "Continue saved game" 6-saved
adb shell cmd connectivity airplane-mode enable; sleep 3
adb shell am force-stop $PKG; start
check "opens without internet from the kept copy" "Continue saved game" 7-no-internet
adb shell pm clear $PKG >/dev/null; start
check "message when there is no copy and no internet" "Try again" 8-offline
adb shell cmd connectivity airplane-mode disable; sleep 8
tap "Try again"
check "Try again loads the game" "Play online with a friend" 9-back-online
adb logcat -d | grep -E "FATAL EXCEPTION|$PKG.*(crash|ANR)" && FAIL=1
exit $FAIL
