# AGENTS.md: 히어로 레인 (Hero Lanes, 구 라인 파티)

가로 960x540 스테이지의 단일 HTML 카드 배틀 게임. 4줄 x 3칸 보드에 영웅을 놓고 상대 지휘관을 먼저 쓰러뜨리면 이긴다. 웹은 무료 체험과 홍보용(v3.35부터 웹에도 보상형 광고), 안드로이드 앱이 본편이다.

이 public 레포가 원본이다. 루트의 웹 파일이 그대로 GitHub Pages로 서비스되고, 앱(`app/`), 도구(`tools/`), 스토어 자료(`store/`), 문서(`docs/`)도 함께 둔다. 2026-12-03 통합 시점 버전: 웹 v3.32 베타, 앱 1.0.23 (versionCode 24).

로컬 작업 사본(원래 맥): `/Users/bmpark/.aside/u/0/repos/hero-lanes`. 예전 작업 위치 `games/line-party`, `games/line-party-app`은 통합 전 사본이다. 작업 전에 `git pull`.

## 핵심 정보
| 항목 | 값 |
|-|-|
| 라이브 웹 | https://parkbeommin.github.io/line-party/ (en: /en/, ja: /ja/) |
| 배포 레포 (public) | ParkBeomMin/line-party, main 브랜치 GitHub Pages |
| 앱 ID | io.github.parkbeommin.lineparty (Capacitor 8) |
| Play | 비공개 테스트 (Alpha 트랙) |
| Firebase | 프로젝트 line-party-9a4ca (익명 + Google 로그인, Firestore REST) |
| GA4 | 측정 ID G-J55RLM6YLL (속성 이름은 "라인 파티") |
| AdMob | 보상형 단위 line-party-rewarded (앱에서만) |
| 게임 이름 | 한국어 히어로 레인, 영어 Hero Lanes, 일본어 ヒーローレーン |

## 폴더 지도
- 루트: 배포 파일. `index.html`(한국어 원본, 코드 전부 인라인), `en/`, `ja/`(생성물), `assets/`, `privacy.html`. 여기 있는 것은 모두 Pages로 공개된다.
- `tools/build/`: 패치 스크립트(`patch*.js`, `bal*.js`, `feat*.js` 등)와 번역 파이프라인(`i18n/`). 기록용이며 다시 돌릴 필요는 없다.
- `app/`: Capacitor 안드로이드 프로젝트 (node_modules, 빌드 결과, 서명 키, google-services.json 제외).
- `store/`: Play 등록 문구(`store_listing.md`), 아이콘, 그래픽 이미지, 스크린샷, 영웅 목록.
- `docs/`: 세부 문서 (아래 목록).

## 로컬 실행
```
python3 -m http.server 8000   # 레포 루트에서
# http://localhost:8000/ (ko), /en/, /ja/
```
폰 비율 확인은 브라우저 개발자 도구에서 가로 모드 폰 크기로 본다.

## 코드 고치는 법
1. 한국어 `index.html`만 고친다. `en/`, `ja/`는 손으로 고치지 말고 생성한다 (docs/ARCHITECTURE.md의 번역 절).
2. `const VERSION='v3.xx 베타';`를 올린다. 앱으로 낼 때는 `app/android/app/build.gradle`의 versionCode와 versionName도 올린다.
3. 큰 수정은 Node 스크립트로 문자열 치환 후, 모든 인라인 script를 `new Function()`으로 파싱 검사하고 저장하는 방식을 써 왔다 (`tools/build/patch64.js` 참고). 지금은 git이 있으니 직접 편집해도 된다.
4. 문구를 바꾸면 en/ja 생성 후 세 언어 모두 확인.

## 반드시 지킬 규칙
- 다른 게임의 이름, 용어, 에셋을 게임 안, 스토어, 이 레포에 쓰지 않는다. 용어는 자체 용어를 쓴다: 파티, 초월, 인연 맺기(뒤에 룬 각인으로 교체), 친선전, 모의전, 주간 균열, 오늘의 규칙전. 화면 배치도 자체 디자인을 유지한다. 검사할 금지어 목록은 레포 밖 운영 문서에 있다.
- 그림은 모두 자체 생성(imagegen 후 PIL로 자르기). 쓰기 전에 유명 IP와 닮지 않았는지 본다.
- 이름 변경 뒤에도 URL(`/line-party/`), 패키지 ID, 저장 키(`lineparty_*`)는 바꾸지 않는다. 바꾸면 링크, 구글 로그인, 저장 데이터가 깨진다.
- 한국어 이름을 치환할 때 조사(은/는, 이/가, 을/를)를 확인한다.
- 결제 진입점은 없다. 보상형 광고는 앱(AdMob)과 웹(AdSense H5 게임 광고 adBreak, 2026-12-14 사용자 지시로 v3.35부터) 모두 있다. 웹 광고는 운영 주소(parkbeommin.github.io) 최상위 창에서만 불러오고, 광고를 끝까지 봤을 때만 보상한다. 의견 보내기, 베타 보상, 인앱 업데이트 알림은 앱일 때만 보인다. 저장과 기기 관련 문구도 앱과 웹을 나눈다 ("이 폰" vs "이 브라우저").
- 실제 돈 결제는 없다. 보석은 플레이와 출석으로만 얻는다.
- 테스트와 시뮬레이션이 라이브 Firestore(아레나 덱, 방어 기록, 저장)에 쓰지 않게 막고 돌린다. 쓰기를 먼저 막는다. 끝나고 지우는 방식에 기대지 않는다.
- 실제 광고를 직접 반복해서 보거나 누르지 않는다 (무효 트래픽). 테스트는 테스트 광고 APK로.
- 사용자가 질문("~하면 어때?", "~되나?")을 하면 수치와 시안을 먼저 보여 주고, 확인 뒤에 배포한다. 밸런스와 보상 수치는 특히 확인받는다.
- Play 검토 제출은 기능 승인과 별개로 따로 확인받는다. 다른 세션의 검토가 진행 중이면 새 릴리스를 올리지 말고 로컬에서 빌드만 해 둔다.
- 버그 제보는 보통 삼성 인터넷 폰 스크린샷으로 온다. 고친 뒤 같은 화면을 폰 너비에서 확인한다. 카메라 구멍 여백(safe area)도 본다.
- 배포는 라이브(raw 파일과 Pages)에서 VERSION 문자열을 다시 읽어 확인한 뒤에 끝난 것으로 본다.
- 밸런스와 게임 감각을 출시 서류 작업보다 먼저 맞춘다.

## 문서
- docs/DEPLOY.md: 웹 배포 (GitHub Pages)
- docs/APP_RELEASE.md: 앱 빌드, 서명, AdMob, Play 비공개 테스트
- docs/ARCHITECTURE.md: 코드 구조, 저장 키, Firebase, GA, 번역 파이프라인
- docs/GAME_RULES.md: 현재 룰과 콘텐츠
- docs/DECISIONS.md: 결정과 이유
- docs/CHANGELOG.md: 버전 기록
- docs/OPEN_ISSUES.md: 열린 문제와 사용자 결정 대기
- docs/SECRETS.md: 비밀값(Doppler)
- store/store_listing.md: 스토어 문구

## 이 레포에 없는 것
- 업로드 키, 키 비밀번호, google-services.json: Doppler `hero-lanes/prd` (docs/SECRETS.md).
- AAB/APK, 버전별 HTML 스냅샷, 녹화 프레임, 홍보 영상, imagegen 원본, Play 콘솔과 AdMob 계정 정보, 테스터 운영, 키 백업 위치: 레포 밖 운영 문서(사용자 옵시디언 `Projects/hero-lanes/운영/`).
