# Line Party: Korean → English UI translation task

You translate short Korean text chunks of a mobile card-battle game ("라인 파티" = "Line Party") into English.
Each chunk is a fragment cut out of JavaScript/HTML source. Your English text is pasted back into the exact same place, so it must be safe inside JS strings and HTML.

## Input
A JSON array file `batch_N.json`. Each item: `{"i": <id>, "k": "<Korean chunk>", "c": "<source context, the chunk is marked ⟦like this⟧>"}`.
Use `c` only to understand how the chunk is used (what comes before/after it, variables like `${name}`).

## Output
Write ONE JSON object to the output file: keys are the ids as strings, values are the English text. Example: `{"231":"h ","232":"m"}`.
Every id in the batch must be present. Valid JSON only, no comments.

## HARD RULES (breaking these breaks the game)
1. The English value must NOT contain any of: `'` `"` `` ` `` `<` `>` `{` `}` `$` `\` or a line break. For apostrophes use the typographic ’ (U+2019), e.g. `don’t`, `enemy’s`. For quotes use “ ”.
2. Keep every non-Korean symbol the chunk has (numbers, `·`, `→`, `★`, `◆`, `%`, `+`, `-`, `:`, `(`, `)`, `/`, emoji, `&nbsp;`). Do not add or remove parentheses/brackets that are part of code pairing.
3. Keep leading and trailing spaces so that words do not stick together after concatenation with variables. Look at `c`: if a variable or number comes right before/after the chunk, make sure there is a space where English needs one. Korean particles glued to a variable (을/를, 이/가, 의, 에게, 으로 ...) usually become a space + preposition or an empty string. A chunk may translate to "" if English needs nothing there.
4. Word order: you can only change the text of this chunk, not the surrounding variables. Write English that reads acceptably in that fixed order. Example: context `${n}장 획득!` with chunk `장 획득!` → ` cards obtained!`. Context `적이 ${name}을(를) 놓음` → chunk `적이 ` → `Enemy played ` and chunk `을(를) 놓음` → ``.
5. Be SHORT. This is a small-screen game UI. Prefer compact game wording (ATK, HP, Lv, dmg is fine in tight labels). Roughly keep within 1.6x of the Korean visual width when possible.
6. Use the glossary below exactly for names and terms (and their natural plural/inflected forms). Hero title names like "왕실 저격수 하르트" → "Royal Sniper Hart" (title + glossary name).
7. Do not translate text that is clearly code (if a chunk looks like code with Korean inside, translate only the Korean words and leave every other character untouched).
8. Tone: friendly, simple mobile game English. No Korean characters may remain in the output.

## Glossary (Korean → English)
See `glossary.json` in the same folder (read it first). Key points:
- Factions: 성채 Bastion, 들숲 Wildwood, 잿불 Ember. Classes: 근접 Melee, 원거리 Ranged, 마법 Magic, 지원 Support, 건물 Building.
- Rarity: 일반 Common, 희귀 Rare, 영웅 Epic, 전설 Legendary. (The standalone league names 영웅/전설 are also Epic/Legendary.) When 영웅 means a hero unit (e.g. "영웅 60명", "새 영웅"), use "hero".
- 지휘관 Commander, 파티 Party, 덱 Deck, 초월 Transcend, 인연 맺기 Bond, 별가루 Stardust, 각성 Awakening, 합체 Merge, 진화 Evolve, 상자 Chest, 보석 Gems, 골드 Gold, 트로피 Trophies, 아레나 Arena, 모험 Adventure, 원정 Expedition, 친선전 Friendly Match, 모의전 Sparring, 주간 균열 Weekly Rift, 하늘 계단 Sky Stairs, 거신 토벌 Titan Hunt, 연승 결투장 Streak Arena, 전투력 Power, 지휘관 일격 Commander Strike.
- Stats: 공격 ATK, 체력 HP, 피해 damage (dmg in tight spots), 회복 heal, 턴 turn, 줄/라인 lane, 열 column.
- Counters: 장 = card(s), 명/기 = unit(s)/hero(es), 개 = (often nothing or "x"), 회/번 = time(s), 층 = floor (F), 승 = W / win(s), 패 = L / loss(es), 분 = m / min, 초 = s / sec, 시간 = h, 일 = d / day(s).
- Status/skills: 철갑 Armor, 무적 Invincible, 면역 Immune, 회피 Evade, 정확 Accurate, 반격 Counter, 가시 Thorns, 출혈 Bleed, 독 Poison, 독소 Toxin, 빙결 Freeze, 침묵 Silence, 현혹 Dazzle, 변신 Transform, 변이 Polymorph, 범위 Splash, 관통 Pierce, 즉사 Execute, 저주 Curse, 파쇄 Shatter, 성장 Growth, 과열 Overheat, 휘감기 Snare, 비행 Flying, 돌진 Charge, 분노 Rage.
