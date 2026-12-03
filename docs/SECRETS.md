# 비밀값 (Doppler)

히어로 레인의 키와 비밀값은 레포에 넣지 않고 Doppler에 둔다.

- Doppler 프로젝트: `hero-lanes`, 설정(config): `prd`
- 사람이 보는 곳: https://dashboard.doppler.com/ 에서 프로젝트 `hero-lanes` > `prd`
- 등록: 2026-12-03 대시보드에서 prd에만 등록(dev, stg는 비어 있음). 원본 파일과 값이 같은지 확인함

## 들어 있는 값
- `ANDROID_KEYSTORE_B64`: 업로드 키(.jks)를 base64로 인코딩한 값
- `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`: 키 저장소 비밀번호, 별칭, 키 비밀번호
- `GOOGLE_SERVICES_JSON`: `app/android/app/google-services.json` 내용 (Firebase line-party-9a4ca). secrets-pull.sh가 파일로 써 준다

## 앱 빌드할 때
레포 루트에서:

```bash
doppler login                      # 기기마다 한 번
doppler run -p hero-lanes -c prd -- bash app/tools/secrets-pull.sh   # app/keys/ 에 upload.jks, keystore.properties 생성
# ... 빌드 (docs/APP_RELEASE.md)
bash app/tools/secrets-clean.sh    # 빌드 후 키 파일 삭제
```

`app/keys/`, `google-services.json`, `.env`는 .gitignore에 있다. 그래도 커밋 전에 `git status`로 확인한다.

## 규칙
- 값을 채팅, 문서, 커밋 메시지, 로그에 출력하지 않는다. `doppler secrets get ... --plain` 결과를 화면에 찍지 말고 파이프로만 쓴다.
- 값을 바꾸면 Doppler에서 바꾸고, 원본 백업(아래)도 같이 갱신한다.
- 업로드 키를 잃으면 Play Console에 업로드 키 재설정을 요청해야 하므로, Doppler와 별도로 원본 백업을 유지한다.

## 원본 백업
키 원본 백업 위치는 레포 밖 운영 문서에 있다. 업로드 키는 Doppler와 별도 백업을 유지한다.
