# 코드 구조

## 한 파일 게임
- `index.html` 하나에 CSS와 JS가 모두 인라인으로 들어 있다 (약 450KB, v3.32). 프레임워크 없음, 빌드 단계 없음.
- 960x540 고정 스테이지를 화면에 맞춰 축소, 확대한다 (`fit()`). 앱에서는 카메라 구멍을 피하려고 safe-area inset(CSS 변수, `env(safe-area-inset-*)` 대체)을 빼고 남은 영역에 맞춘다 (v3.22.2).
- 화면은 함수 단위: `showLobby`, `showArena`, `startArena`, `heroDetail`, `bindChests` 등. 상자를 아레나에서 열면 아레나로 돌아오도록 공용 복귀 함수 `chestBack()`을 쓴다.
- 사운드는 WebAudio로 코드에서 만든다.
- 앱 여부 판단: `window.Capacitor.isNativePlatform()` (`inNativeApp`). 광고, 의견 보내기, 베타 보상, 업데이트 알림, 앱용 저장 문구가 여기에 걸려 있다. 브라우저에서 앱 문구를 점검하려면 isNativePlatform을 true로 바꿔 본다.

## 저장 (localStorage)
| 키 | 내용 |
|-|-|
| `lineparty_v2` | 본 저장 데이터 (`SAVE_KEY`) |
| `lineparty_lang` | 언어 선택 (ko/en/ja). 다른 언어면 해당 경로로 `location.replace` |
| `lineparty_fb`, `lineparty_fbsig` | Firebase 로그인 상태 |
| `lineparty_cloudsig` | 클라우드 저장 동기화 서명 |
| `lineparty_trcodes` | 발급한 이전 코드 |

이름이 바뀌어도 키는 그대로 둔다.

## Firebase (line-party-9a4ca)
- SDK 없이 Firestore REST(`firestore.googleapis.com/v1/projects/${FB.p}/databases/(default)/documents`)와 Auth를 쓴다. 웹 설정값은 코드의 `FB` 객체.
- 컬렉션: `decks`(아레나용 공개 덱), `defense`(방어 기록), `saves`(구글 연동 클라우드 저장), `transfers`(기기 이전 코드).
- 아레나는 실시간 PvP가 아니다. 다른 유저가 저장한 덱을 트로피 구간으로 골라 AI가 조종한다. 대충의 치팅 방지: 트로피 대비 레벨이 너무 높거나 아직 못 간 리그의 영웅이 든 덱은 거절.
- 이전 코드: 8자, 24시간, 1회용.
- 테스트할 때 이 컬렉션에 쓰지 않도록 요청을 막고 돌린다.

## GA4
- 측정 ID G-J55RLM6YLL (GA 속성 이름은 옛 이름 "라인 파티").
- 광고 플러그인 누락 시 `app_ad_noplugin`. 이벤트 목록은 코드에서 `gtag('event'`로 검색.

## 번역 파이프라인 (en, ja)
한국어 원본에서 문자열 조각을 뽑아 번역한 뒤 끼워 넣어 `en/index.html`, `ja/index.html`을 만든다.
```
ln -s tools/build build      # 레포 루트에서. 스크립트는 index.html 옆의 build/ 를 본다 (/build 는 gitignore)
node build/i18n/extract.js                # 한국어 조각 추출 -> chunks.json, batch_N.json
#   번역: batch_N.json -> out_N.json (규칙은 build/i18n/TRANSLATE.md, 용어집 glossary.json)
node build/i18n/build-en.js               # -> en/index.html, 누락은 missing.json, 보정은 manual.json
node build/i18n/ja/extract-ja.js          # 영어를 중간 다리로 일본어 조각 생성
#   번역: jbatch_N.json -> jout_N.json (TRANSLATE_JA.md, glossary_ja.json)
node build/i18n/build-ja.js               # -> ja/index.html (M PLUS Rounded 1c 폰트 추가, 스크립트 파싱 검사)
```
- 번역 문자열에는 `' " \` < > { } $ \`와 줄바꿈을 넣으면 안 된다 (TRANSLATE.md).
- 버전을 올릴 때 새 VERSION 문자열이 번역 보정 파일에도 들어가야 한다. 생성 후 en/ja의 VERSION을 꼭 확인.

## 그림
- `assets/`: 영웅 초상(등급별), 전투 스프라이트, 지휘관, 리그 문장 `lg_0~7.webp`, 아이콘 등 463개.
- 모두 imagegen 자체 생성. 2x2 마젠타(또는 녹색) 배경 그리드로 만들고 PIL로 잘라 배경을 알파로 뺐다.

## 패치 이력 방식
`tools/build/patch*.js`는 문자열 치환으로 index.html을 고친 스크립트들이다. 치환 대상이 없으면 멈추고, 저장 전에 인라인 script를 모두 `new Function()`으로 파싱한다. 실패하면 직전 스냅샷(`v*.html`, 레포 밖)으로 되돌린 뒤 다시 적용했다.
