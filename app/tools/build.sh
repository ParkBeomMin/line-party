#!/bin/bash
# 사용(레포 루트 또는 app/ 어디서든): app/tools/build.sh release → $LP_OUT(기본 레포/dist)/hero-lanes-release.aab
#        app/tools/build.sh debug   → $LP_OUT/hero-lanes-debug.apk
# 릴리스 전에 android/app/build.gradle 의 versionCode 를 1 올리고 versionName(1.0.x)을 정한다.
# 서명 키: doppler run -p hero-lanes -c prd -- bash app/tools/secrets-pull.sh (빌드 뒤 secrets-clean.sh)
# 환경: JDK 21, Android SDK 36. 다른 기기는 LP_ENV=/경로/env.sh 또는 JAVA_HOME/ANDROID_HOME 을 미리 설정.
# 같은 폴더에서 여러 작업이 돌 수 있으면 커밋에서 깨끗이 풀거나 git worktree 에서 빌드한다(작업 트리를 그대로 담기 때문).
set -e
MODE=${1:-release}
P=$(cd "$(dirname "$0")/.." && pwd); O=${LP_OUT:-$P/../dist}
[ -n "${LP_ENV:-}" ] && [ -f "$LP_ENV" ] && source "$LP_ENV"
[ -f /Users/bmpark/.aside/u/0/tools/env.sh ] && [ -z "${JAVA_HOME:-}" ] && source /Users/bmpark/.aside/u/0/tools/env.sh
mkdir -p "$O"
cd "$P"
[ -d node_modules ] || npm ci --no-audit --no-fund
# 루트의 웹 파일만 www 로 (rsync 없는 기기도 있어서 tar)
rm -rf www && mkdir www
tar -C .. --exclude=./.git --exclude=./app --exclude=./docs --exclude=./tools --exclude=./store \
  --exclude=./AGENTS.md --exclude=./CLAUDE.md --exclude=./README.md --exclude=./.gitignore --exclude=./.nojekyll \
  --exclude=./node_modules --exclude=./build --exclude=./dist -cf - . | tar -C www -xf -
[ -f www/index.html ] || { echo "www/index.html 없음"; exit 1; }
npx cap sync android >/dev/null
cd android
if [ "$MODE" = release ]; then ./gradlew bundleRelease --no-daemon -q; cp app/build/outputs/bundle/release/app-release.aab "$O/hero-lanes-release.aab";
else ./gradlew assembleDebug --no-daemon -q; cp app/build/outputs/apk/debug/app-debug.apk "$O/hero-lanes-debug.apk"; fi
ls -la "$O"
