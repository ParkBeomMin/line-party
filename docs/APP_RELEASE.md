# 앱 빌드와 Play 출시

## 구성
- Capacitor 8 (`app/`), appId `io.github.parkbeommin.lineparty`, appName 히어로 레인, webDir `www`.
- 플러그인: @capacitor-community/admob, @capacitor-firebase/authentication (Google, skipNativeAuth), @capacitor/app, local-notifications, screen-orientation, status-bar, @capawesome/capacitor-app-update (인앱 업데이트 알림).
- 컴파일, 타깃 SDK 36. 버전은 `app/android/app/build.gradle`의 versionCode/versionName. 2026-12-16 기준 versionCode 26, versionName 1.0.25 (웹 v3.39, 앱/웹 구분 계측 `app_shell`). Play 최신 게시 25 (1.0.24)였고 26은 Alpha 업로드·저장, 검토 제출 대기.
- NAS 빌드(2026-12-16~): `workspace/tools/android/build-app.sh hl`. NAS엔 rsync가 없어 같은 제외 목록으로 tar 복사. 업로드 키 SHA-256 7E:AF:84…94:7A(스핀·홈런왕과 다른 키, Play가 받아들임).
- 일본어 앱 이름은 `values-ja`에 ヒーローレーン.

## 빌드 환경
원래 맥에서는 `/Users/bmpark/.aside/u/0/tools/env.sh`를 source 하면 JDK 21, Android SDK, Gradle 홈이 잡힌다. 다른 기기에서는 JDK 21과 Android SDK(36)를 설치하고 `app/android/local.properties`에 `sdk.dir`를 넣는다. `android/gradle.properties`의 `org.gradle.jvmargs`에 원래 맥 경로(`-Duser.home=...tools/home`)가 들어 있으니 다른 기기에서는 지운다.

## 빌드 순서
```
cd app
npm ci
rm -rf www && rsync -a --exclude .git --exclude app --exclude docs --exclude tools --exclude store \
  --exclude AGENTS.md --exclude CLAUDE.md --exclude README.md --exclude .gitignore --exclude .nojekyll \
  --exclude node_modules --exclude build ../ www/     # 루트의 웹 파일만 복사
npx cap sync android
cd android
./gradlew bundleRelease              # Play용 AAB (실제 광고)
./gradlew assembleRelease            # 직접 설치용 APK
```
- 서명: 이 레포의 `build.gradle`은 `app/keys/keystore.properties`를 읽고, 없으면 서명 없이 빌드한다. 키는 Doppler `hero-lanes/prd`에 있다: `doppler run -p hero-lanes -c prd -- bash app/tools/secrets-pull.sh` (docs/SECRETS.md). 빌드 후 `bash app/tools/secrets-clean.sh`.
- `google-services.json`은 레포에 없다. 위 secrets-pull.sh가 Doppler `GOOGLE_SERVICES_JSON`에서 `app/android/app/`에 만든다. Firebase line-party-9a4ca 콘솔에서도 받을 수 있다.
- 테스트 광고 플래그 `LP_AD_TEST`: 직접 설치 APK는 구글 테스트 광고, Play용 AAB는 플래그 없이 실제 광고 단위. 1.0.23 사이드로드 APK는 테스트 플래그가 켜진 채 빌드됐으니 넓게 배포하려면 플래그 없이 다시 빌드.
- 빌드 후 `jarsigner -verify`, AAB 안 index.html의 VERSION 문자열, 다른 게임 이름 0건(금지어 목록은 레포 밖 운영 문서)을 확인.
- 베타 보상은 `APP_BETA=true`일 때만. 정식 출시 빌드에서는 false로.

## AdMob
- AdMob 계정 정보와 단위 ID 기록은 레포 밖 운영 문서에 있다. 앱 코드에 들어간 단위 ID는 `index.html`과 `app/android`에서 확인한다.
- 스토어 미연결이라 "광고 게재 제한" 상태였다 (11/23 확인). 정식 출시 후 AdMob에서 "스토어 추가"로 연결해야 풀린다.
- 플러그인 조회는 `window.Capacitor.Plugins.AdMob`을 먼저 보고 `registerPlugin`은 대체로만 쓴다. 앱 번들에는 registerPlugin이 없어서 광고 대신 "무료로 2배"가 뜨던 버그가 있었다 (v3.21에서 수정). 플러그인이 없으면 GA 이벤트 `app_ad_noplugin`.

## Google 로그인
Firebase line-party-9a4ca의 Android 앱에 업로드 키와 Play 앱 서명 키의 SHA-1/SHA-256을 모두 등록해 두었다 (지문 기록은 레포 밖 운영 문서). 키를 바꾸면 다시 등록.

## Play Console
- 개발자 계정은 사용자 소유. 앱은 비공개 테스트 (Alpha 트랙). 계정과 테스터 운영 정보는 레포 밖 운영 문서.
- 개인 계정 정책상 프로덕션 전에 테스터 12명이 14일 연속 참여해야 한다.
- 릴리스: 새 버전 만들기, AAB 업로드, ko-KR(필요시 en-US, ja-JP) 출시 노트, 검토를 위해 변경사항 전송.
- 검토 중인 릴리스를 새 릴리스로 바꾸면 검토가 처음부터 다시 시작된다. 검토 중이면 로컬 빌드와 백업만 해 두고 사용자에게 묻는다.
- 업로드 직후 화면 확인이 타임아웃 나도 AAB가 이미 붙어 있을 수 있다. 초안을 다시 열어 확인하고 재업로드하지 않는다.
- 제출은 항상 사용자에게 따로 확인받는다.
- 인앱 업데이트 알림은 1.0.18 이상을 한 번 설치한 사용자부터 동작한다.

## 백업
AAB, APK, 키 백업 위치는 레포 밖 운영 문서에 있다.
