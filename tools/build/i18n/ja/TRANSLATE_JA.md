# Hero Lanes (히어로 레인): Korean → Japanese UI translation

You translate short Korean text chunks of a mobile strategy card-battle game into natural, compact **Japanese** for Japanese players.
Game name: 히어로 레인 = **ヒーローレーン** (English: Hero Lanes). Do NOT use the old name 라인 파티 / Line Party anywhere; if a chunk contains 라인 파티, write ヒーローレーン.
Each chunk is cut out of JavaScript/HTML source and pasted back in the same place, so it must be safe inside JS strings and HTML.

## Input
`jbatch_N.json`: array of `{"i":id,"k":"<Korean chunk>","en":"<existing English translation of the same chunk (pivot, may help meaning)>","c":"<source context, chunk marked ⟦like this⟧>"}`.
Translate from the Korean (`k`). Use `en` and `c` only to understand meaning and how variables surround the chunk.

## Output
Write ONE JSON object to `jout_N.json` in this folder: keys = ids as strings, values = Japanese text. Every id must be present. Valid JSON only.

## HARD RULES (breaking these breaks the game)
1. Value must NOT contain: `'` `"` `` ` `` `<` `>` `{` `}` `$` `\` or a line break. Use 「」 or “ ” for quotes.
2. Keep every non-Korean symbol the chunk has (numbers, `·`, `→`, `★`, `◆`, `%`, `+`, `-`, `:`, `(`, `)`, `/`, emoji, `&nbsp;`). Don’t add/remove brackets that pair with code.
3. Keep leading/trailing spaces as needed. Japanese usually needs no spaces between words, but if a number/variable is adjacent, a space is optional; keep the chunk’s own leading/trailing spaces unless they look wrong in Japanese.
4. Word order: you can only change this chunk, not the surrounding variables. Japanese is SOV like Korean, so Korean order usually works directly: `${n}장 획득!` → chunk `장 획득!` → `枚獲得！`. Particles glued to a variable (을/를, 이/가, 의, 에게, 으로 …) become the matching Japanese particle (を, が, の, に, で …) or empty.
5. Be SHORT: small-screen game UI. Japanese should be about the same visual width as the Korean or shorter. Use compact game terms (攻撃, HP, Lv, ダメージ).
6. Use the glossary terms below and the names in `glossary_ja.json` exactly (consistency across all batches matters). For hero title names like 왕실 저격수 하르트, translate the title and use the glossary name: 王室狙撃手ハルト.
7. If a chunk looks like code with Korean inside, translate only the Korean words.
8. Tone: friendly mobile-game Japanese (です/ます where a sentence is addressed to the player; short noun phrases for labels/buttons). No Korean characters may remain.

## Core term glossary (Korean → Japanese)
- Factions: 성채 城塞, 들숲 森林, 잿불 残り火. Classes: 근접 近接, 원거리 遠距離, 마법 魔法, 지원 支援, 건물 建物.
- Rarity: 일반 ノーマル, 희귀 レア, 영웅 エピック, 전설 レジェンド. When 영웅 means a hero unit (영웅 60명, 새 영웅) use ヒーロー.
- 지휘관 指揮官, 파티 パーティー, 덱 デッキ, 초월 超越, 룬 각인 ルーン刻印, 룬 가루 ルーンの粉, 각성 覚醒, 합체 合体, 진화 進化, 상자 宝箱, 보석 ジェム, 골드 ゴールド, 트로피 トロフィー, 아레나 アリーナ, 모험 冒険, 모험 지도 冒険マップ, 원정 遠征, 오늘의 규칙전 今日のルール戦, 주간 균열 週間リフト, 하늘 계단 天空の階段, 거신 토벌 巨神討伐, 연승 결투장 連勝闘技場, 전투력 戦闘力, 지휘관 일격 指揮官の一撃, 시즌 シーズン, 리그 リーグ, 퀘스트 クエスト, 출석 出席, 상점 ショップ, 보급 창고 補給倉庫, 오늘의 보스 今日のボス, 전투 バトル, 레벨업 レベルアップ, 베타 테스터 ベータテスター, 초기 테스터 初期テスター, 의견 보내기 フィードバック送信.
- Chests: 나무 상자 木の宝箱, 은 상자 銀の宝箱, 황금 상자 金の宝箱, 보스 상자 ボスの宝箱, 영웅 상자 エピック宝箱, 전설 상자 レジェンド宝箱.
- Leagues: 견습 見習い, 청동 ブロンズ, 은빛 シルバー, 황금 ゴールド, 백금 プラチナ, 다이아 ダイヤ, 영웅 エピック, 전설 レジェンド.
- Stats: 공격 攻撃, 체력 HP, 피해 ダメージ, 회복 回復, 턴 ターン, 줄/라인 レーン, 열 列, 앞줄 前列, 뒷줄 後列.
- Counters: 장 枚, 명/기 体, 개 個, 회/번 回, 층 階, 승 勝, 패 敗, 분 分, 초 秒, 시간 時間, 일 日.
- Status/skills: 철갑 鉄甲, 무적 無敵, 면역 免疫, 회피 回避, 정확 必中, 반격 反撃, 가시 トゲ, 출혈 出血, 독 毒, 독소 毒素, 빙결 凍結, 침묵 沈黙, 현혹 幻惑, 변신 変身, 변이 変異, 범위 範囲, 관통 貫通, 즉사 即死, 저주 呪い, 파쇄 破砕, 성장 成長, 과열 過熱, 휘감기 拘束, 비행 飛行, 돌진 突進, 분노 怒り, 표식 マーク, 철벽 鉄壁.
- 광고 보고 広告を見て, 무료 無料, 바로 열기 すぐ開ける, 열기! 開ける！, 받기 受け取る, 확인 OK, 닫기 閉じる, 취소 キャンセル.
