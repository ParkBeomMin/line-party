# 웹 배포 (GitHub Pages)

이 레포(ParkBeomMin/line-party) main 브랜치 루트가 그대로 Pages로 서비스된다. `.nojekyll`이 있어서 파일이 가공 없이 나간다. 루트에 있는 것은 `app/`, `docs/`, `tools/`, `store/`까지 모두 공개된다는 점을 기억한다.

## 순서
1. 한국어 `index.html` 수정, VERSION 올리기.
2. en/ja 생성 (docs/ARCHITECTURE.md 번역 절).
3. 로컬 서버(레포 루트에서 `python3 -m http.server 8000`)로 세 언어 확인. 가로 폰 크기, 콘솔 오류 없음.
4. 사용자 확인을 받은 뒤 배포. 질문으로 온 요청이면 배포 전에 먼저 보여 준다.
5. 커밋하고 `git push`. (git 인증이 없는 환경에서는 GitHub 웹 업로드 페이지를 쓴다. 한 번에 8~11개 파일 정도가 안정적이고, 타임아웃이 나도 커밋이 들어가 있을 수 있으니 다시 올리기 전에 커밋 목록으로 확인한다.)
6. 확인: `https://raw.githubusercontent.com/ParkBeomMin/line-party/main/index.html?x=<랜덤>`과 Pages(`/`, `/en/`, `/ja/`)에서 VERSION 문자열을 읽는다. Pages 반영은 몇 분 걸릴 수 있다.

## 주의
- 다른 게임 이름이 서비스 파일에 없는지 grep으로 확인한다 (금지어 목록은 레포 밖 운영 문서).
- 앱(www)과 웹은 같은 HTML을 쓴다. 웹만 바꾸면 앱 사용자는 다음 앱 버전에서 받는다.
- 다른 세션도 이 레포에 배포한다. 작업 전 `git pull`, push가 거절되면 `git pull --rebase` 후 다시.
