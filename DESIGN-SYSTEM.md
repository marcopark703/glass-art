# Glass Art — DESIGN SYSTEM (Vol. 001 기준, Vol. 002부터 이어 쓸 규칙)

원서 《Glass Art》 창간호(2013 JUNE, Vol. 001, (주)ART 507) PDF의 판형·톤앤매너를
그대로 이어받기 위한 디자인 기준입니다. 웹(`index.html` · `assets/css/site.css` ·
`assets/js/site.js`)과 A4 인쇄(@media print)에 같은 규칙을 씁니다.

원서 기준값은 첨부 PDF 1쪽(표지)·4쪽(지면 02, 짝수)·5쪽(지면 03, 홀수) 실측값입니다.
원서 쪽 크기 776.69 × 1133.86 pt, 좌우 여백 42.5 pt(15 mm), 지면 머리말 실선 y=42.6 pt, 굵기 0.5 pt, 색 `#595757`.

---

## 1. 로고 자산과 금지 사항

| 자산 | 경로 | 규격 | 쓰는 곳 |
|---|---|---|---|
| 워드마크 PNG (표준) | `assets/brand/glass-art-wordmark.png` | 3708 × 752 px, 투명 배경 RGBA, 검정 글리프만 | 상단 바 `.brand__mark`, 히어로 마스트헤드 `.hero__brand`, 짝수 지면 러닝헤더 `.runhead__logo`, 푸터 `.sitefoot__logo`, 인쇄 표지 |
| 워드마크 SVG (벡터 원본) | `assets/brand/glass-art-wordmark.svg` | PDF 1쪽 벡터 아웃라인 그대로 (`viewBox 80.70 133.06 617.82 125.19`) | 파생 자산을 다시 만들 때만 |
| 파비콘 | `assets/brand/glass-art-favicon.svg` | 흰 바탕 + 워드마크의 `G` 아웃라인 | `<link rel="icon">` |
| 애플 터치 아이콘 | `assets/brand/glass-art-apple-touch-icon.png` | 180 × 180 px | `<link rel="apple-touch-icon">` |

- 워드마크는 원서 표지 1쪽의 **벡터 아웃라인**을 433 DPI(6×)로 렌더해 뽑았습니다. 로고 박스
  `(80.70, 133.06) ~ (698.52, 258.25) pt`, 가로세로비 **4.93 : 1**. 아래에 붙어 있던 테마명
  `UMELEKE SKLO* VILLAGE`의 `*` 자국은 박스 밖(별도 패스)이라 포함되지 않았습니다.
- 표지 워드마크는 **Glass(가는 선) + Art(굵은 면)** 두 가지 굵기가 한 덩어리입니다. 워드마크 안에
  어떤 텍스트도 더하지 마세요(제호 외 부제·연도·Vol. 표기를 로고 이미지 안에 넣지 않음).
- **금지 사항**
  - 임의의 세리프/이탤릭 글꼴(Cormorant Garamond, Georgia 등)로 `Glass Art`를 다시 조판해 로고처럼 쓰지 말 것.
  - 로고 색을 바꾸거나(회색·브론즈·강조색), 테두리·그림자·그라데이션·회전·기울이기를 하지 말 것.
  - 가로/세로 비율을 늘리거나 줄이지 말 것. 항상 `width: auto`(높이 지정) 또는 `height: auto`(폭 지정)로 비율 유지.
  - 로고만 따로 잘라 확대하지 말 것(작은 크기는 CSS `height`로만 조절 — PNG가 3708px이라 충분히 선명함).
  - 로고 옆에 다른 폰트의 `GLASS ART` 텍스트를 나란히 두지 말 것. 제호 표기가 필요하면 로고 하나로 끝냅니다
    (본문 기사 제목에 《Glass Art》가 들어가는 것은 원서 표기 그대로라 허용).

## 2. 서체 — 원서 임베디드 폰트와 웹 대체 매핑

원서 PDF에 박힌 폰트: `Univers-Medium`, `Univers-MediumItalic`, `Univers-Bold`,
`AdobeMyungjoStd-Medium`, `YoonGothicL`.

| 원서 폰트 | 쓰임 | 웹 대체 | CSS 변수 |
|---|---|---|---|
| Univers-Medium / MediumItalic / Bold | 러닝헤더 쪽번호·`Vol. 001`·`Published by ART 507`, `2013 JUNE`, 영문 키커, 영문 소제목 | **Inter** (400–700, italic 포함) → 한글은 **Pretendard Variable** | `--sans` |
| YoonGothicL | 한국어 제목·칼럼 제목·굵은 강조(창간의 말, GLASS ART의 빛나는 탄생 등) | **Pretendard Variable** (600–700, 자간 −0.02~−0.025em) | `--sans` |
| AdobeMyungjoStd-Medium | 본문·칼럼·캡션의 명조 느낌 | **Noto Serif KR** 400/500 — **절제해 혼용** (히어로 태그라인 `.hero__sub`, 챕터 리드 `.chapter__lead` 만) | `--serif` |

- 로딩: `index.html`에서 Google Fonts(`Inter` 가변 + `Noto Serif KR`)와 jsDelivr Pretendard Variable을 불러옵니다.
- `Cormorant Garamond`는 더 이상 쓰지 않습니다(제거됨). 새 요소를 만들 때도 세리프는 `--serif`(Noto Serif KR)만.
- 숫자·영문 라벨·버튼·내비·태그·쪽번호는 모두 `--sans`(Inter)가 기본.

## 3. 컬러 토큰 — 흰색 갤러리 지면

따뜻한 베이지(`#F7F5F0`)는 폐기. 바탕은 **순백**, 강조는 검정과 원서 회색(`#595757`)뿐입니다(액센트 컬러 없음).

| 토큰 | 값 | 용도 |
|---|---|---|
| `--paper` | `#FFFFFF` | 지면 바탕, 카드 바탕 |
| `--paper-2` | `#F6F6F5` | 보조 카드·안내 상자·노트·스프레드 밖 여백 |
| `--paper-3` | `#F2F2F0` | 라이트박스 무대 바탕 등 |
| `--ink` | `#111111` | 제목·본문·로고·1px 실선(`::after` 러닝헤더 괘선) |
| `--ink-soft` | `#333331` | 본문 보조 |
| `--gray` | `#595757` | 원서 러닝헤더/각주 회색 — 쪽번호, `Vol. 001`, 키커, 부제 |
| `--muted` | `#6E6E6A` | 캡션·메타 |
| `--line` | `#E2E2DF` | 얇은 구분선(카드 테두리, 섹션 괘선) |
| `--line-strong` | `#C6C6C2` | 입력/태그·포커스 외 테두리 |
| `--accent` | `#111111` (이전 `--bronze` 대체) | 포커스 아웃라인, 활성 탭 밑줄 |
| `--accent-soft` | `#6E6E6A` | 보조 강조 |

- 모서리는 **각지게**(`border-radius: 0`). 알약형(pill) 버튼·태그는 쓰지 않습니다(원서는 직각 규격).
- 그림자는 아주 옅게: `0 1px 0 rgba(17,17,17,.03), 0 16px 30px -26px rgba(17,17,17,.28)` 수준.

## 4. 표지 상단 바 · 러닝헤더 · 하단 크레딧

### 4-1. 표지 상단 바 (히어로 마스트헤드)
- 첫 줄: 좌 `2013 JUNE`(Inter 700) · 우 `Vol. 001`(Inter 500 italic) — 원서 표지처럼 좌우 양끝 정렬.
- 가운데: `assets/brand/glass-art-wordmark.png` (히어로에서는 `width: clamp(238px, 58vw, 500px)`).
- 그 아래: 테마명 `UMELEKE SKLO* VILLAGE`(Inter 700 italic, 대문자) / `“옴스 빌리지” — 청평, 설악`(gray) / 가운데 짧은 1px 실선(`.hero__tick`, 52px).
- 마스트헤드 아래 1px `#111` 실선.
- **Vol. 002부터**: `2013 JUNE` → 새 발행 월, `Vol. 001` → `Vol. 002`, 테마명·한글 테마는 그 호의 주제로 교체. 로고 파일은 그대로.

### 4-2. 상단 러닝헤더 — 짝/홀수 규칙 (원서 실측 그대로)
| 지면 | 좌 | 가운데 | 우 | 하단 |
|---|---|---|---|---|
| **짝수 지면** (02, 04, 26, 28, …) | 쪽번호 `02` (2자리) | **Glass Art 원본 로고** | *`Vol. 001`* (italic) | 1px 실선 |
| **홀수 지면** (03, 05, 27, 29, …) | 쪽번호 `03` | **`2013`**(Medium) **`JUNE`**(Bold) | *`Published by`* **`ART 507`** | 1px 실선 |

- 실선은 원서처럼 좌우 여백(5.47%) 안쪽으로만 긋습니다. 글자색은 `--gray #595757`, `ART 507`만 `#111`.
- 구현: `site.js`의 `buildRunhead(folioText, opts)`가 `지면 NN`에서 쪽번호를 읽어 패리티를 정하고
  `.runhead` DOM(좌 `runhead__folio` / 가운데 `runhead__logo` 또는 `runhead__date` / 우 `runhead__vol` 또는 `runhead__by`+`runhead__pub`)을 만듭니다.
- **챕터(섹션) 상단**: 각 `.chapter` 맨 위에 `.runhead.runhead--chapter` — 그 챕터 첫 지면의 쪽번호 패리티를 따름
  (창간호는 모든 챕터가 짝수 지면에서 열려 로고 버전). 콜로폰은 좌 `COLOPHON`.
- **개별 지면(플레이트)**: 각 `.plate__btn` 안에 `.runhead` + `.plate__crop--head`.
  스캔 이미지 위쪽에 이미 인쇄된 러닝헤더 띠(상단 65px = 3.8235%, 괘선 포함)는 화면·인쇄에서 잘라내고
  같은 규칙의 HTML 러닝헤더로 대신합니다(`aspect-ratio: 1165 / 1635`, `img { transform: translateY(-3.8235%) }`).
  → 짝수 지면은 02·04·…·40이 로고 버전, 홀수 지면은 03·…·39가 `2013 JUNE / Published by ART 507` 버전.
  → 라이트박스에서는 원본 스캔 전체(인쇄된 헤더 포함)를 보여줍니다.
- `뒷표지`(p44)는 원서에도 러닝헤더가 없으므로 `hasHeader` 없음 → `.runhead` 없이 원본 전체를 그립니다.
- **지면 이미지 규격**: `assets/vol-001/*.jpg` = 1165 × 1700 px(가로세로비 0.6853), 괘선(원서 y=42.6 pt)은 스캔의 y=63~64 px.
  Vol. 002 지면도 같은 래스터 규격(1165 × 1700)으로 만들어야 크롭 상수가 그대로 맞습니다. 다른 규격이면 `.plate__crop--head`의
  비율·`translateY`를 다시 계산하세요.

### 4-3. 하단 크레딧 / 발행정보
- 푸터 `.sitefoot`: 1px `#111` 실선 아래에 소형 크레딧.
  - 좌: `Glass Art` 로고(22px) + `(주)ART 507 · 507미술관`
  - 우: *`Published by`* **`ART 507`** · `2013 JUNE · Vol. 001 Archive` · `Digital Archive prepared YYYY-MM-DD`
  - 크레딧 문장(원서 지면 02 하단 그대로): `(주)ART 507은 예술문화와 아트플랫폼 커뮤니티 큐레이션으로 CEO들의 창조경영을 지원하고 있습니다.` / `(c) 2013 이 책의 저작권은 (주)ART 507에 있습니다.` / 저작권 보호 문구 / `T. 02-507-5755 · www.art507.com · ykceo@hotmail.com` + 아카이브 안내(`.sitefoot__note`).
  - 맨 아래 가운데 `ART 507`(Inter 700, 자간 .22em, `#595757`) — 원서 뒷표지 하단 표기.
- **Vol. 002부터**: 연도·Vol.·아카이브 제작일만 교체. 크레딧 문장은 유지.

## 5. 챕터 · 칼럼 · 도록 레이아웃 규칙

- **챕터 오프너** `.chapter__head`: 좌측 큰 번호 `01`(Inter 500, clamp 38–62px, 자간 −0.03em) + 우측 본문 블록.
  - 키커: Inter 700 11px, 대문자, 자간 .22em, `--gray` (`PUBLISHER'S COLUMN · CONTENTS` 등)
  - 제목: Pretendard 700, clamp 28–46px, 행간 1.16, 자간 −0.025em (원서 YoonGothic 제목 톤)
  - 부제: Pretendard 500, 14.5–18.5px, `--gray`
  - 리드: Noto Serif KR 400, 15px/1.95 (원서 명조 본문 톤)
  - 배지 `.badge`: 직각 1px `#111` 테두리 + 5px 점 (인터뷰 아카이브 표시용 — `2013년 6월 발행 당시 인터뷰 아카이브`)
- **지면 목록** `.plates`: 데스크톱 2단 그리드(간격 가로 18–34px / 세로 22–44px), ≤720px 1단.
- **지면 카드** `.plate`: 테두리 없는 페이지(1px `--line` 테두리 + 러닝헤더 + 잘린 스캔 본문) → 캡션.
  호버 시 2px 상승 + `--ink` 테두리. 호버 시 우하단 `+` 확대 아이콘.
- **스프레드** `.spread`(지면 38–39): 2단 그리드에 지면 2장을 좌우 여백 없이 붙여 한 폭으로. 왼쪽 짝수=로고 헤더, 오른쪽 홀수=`2013 JUNE` 헤더.
  라이트박스에서 PC(≥900px)는 두 쪽 펼침(`스프레드`)이 기본, `스프레드 끄기`/키보드 `S`로 전환.
- **도록/화보 캡션** `.plate__cap`: 쪽번호 태그(`지면 02`, Inter 600 11px 자간 .14em) + 라벨(Pretendard 600 15px) + 설명(12.5px `--muted`) + 태그(직각 1px `--line-strong`, 10.5px).
- **교정/출처 노트** `.notes`: `#F6F6F5` 상자, 좌측 1px `#111` 괘선, 12.5px. 화면에서는 지면 아래(`.notes--screen`),
  인쇄에서는 챕터 오프너 페이지(`.notes--print`, 화면에서는 숨김).
- **INDEX**: 4열(≤1080px 2열, ≤520px 1열), 각 행 위 1px `--line`, 번호 Inter 600 13px `--gray`, 라벨 Pretendard 600 16px.
- **INDEX/허브 아래 여백**·섹션 간 괘선은 `--line`, 챕터 오프너 상단은 러닝헤더 실선(`#111`).
- **NEWS & OPEN CALL**: `--paper-2` 밴드, 3탭(직각, 활성 = 2px `#111` 밑줄), 카드는 흰 바탕 1px `--line`.
- **라이트박스**: 흰 갤러리 톤(바탕 `#FFFFFF`, 무대 `--paper-2`, 버튼 직각 1px `#111`, 활성 = 검정 바탕 흰 글자).
- **파비콘**: 흰 바탕 + 원본 워드마크의 `G` 아웃라인(`glass-art-favicon.svg`). 이탤릭 세리프 `G` 금지.
- **OG 이미지** `assets/og-image.jpg`(1200 × 630): 흰 바탕 + `2013 JUNE / Vol.001` + 원본 워드마크 + 테마 라인 조합 유지.

## 6. 인쇄 / PDF (@media print, A4 세로)

- `@page { size: A4 portrait; margin: 13mm 12mm 13mm; }` — `인쇄 / PDF 저장` 버튼(`window.print()`) 또는 브라우저 인쇄.
- **1쪽 = 표지 마스트헤드 페이지**: `2013 JUNE / Vol. 001` + 워드마크(92mm) + 테마 + 짧은 실선 + 1px 괘선, 이어서
  히어로(키커·`Vol. 001` 36pt·태그라인·안내 상자·표지 이미지 62mm·통계 4칸). `break-after: page`.
- **챕터 오프너 페이지**: `.runhead--chapter` + 챕터 헤드 + 교정 노트(`.notes--print`). 다음 지면부터 페이지 분리.
- **지면 페이지(한 지면 = 한 A4 페이지)**: `.plate { break-before: page }`, 카드 폭 168mm 가운데 정렬.
  - `.plate__btn .runhead` 높이 8mm · 글자 8pt · 로고 높이 5mm · 하단 1px `#111`
  - 지면 이미지는 `.plate__crop`(1165:1635 크롭) 그대로 → 인쇄된 헤더 띠는 나오지 않고 HTML 러닝헤더가 머리말이 됨
  - 캡션은 이미지 아래 168mm 폭, 쪽번호·라벨 1줄 + 설명·태그 7–8pt.
- **스프레드 페이지**: 지면 38–39는 한 A4 페이지에 좌우 두 쪽(각 러닝헤더 6mm/7pt, 로고 3.6mm) + 캡션 2단 + 안내문.
- **콜로폰 페이지**: `.runhead`(`COLOPHON` · 로고 · `Vol. 001`) + 발행정보 표 + 수록/제외 카드 + 하단 크레딧(푸터)까지 한 페이지.
- 인쇄에서 숨기는 것: `.topbar`, `.hero__actions`, `.index`, `.news-band`, `.lb`, `.sponsor`, `.skip-link`, `.plate__zoom`, `.notes--screen`, `.colophon__fine`. 포커스 아웃라인(`:focus-visible`)도 인쇄에서는 끕니다.
- 뒷표지(p44) 페이지만 러닝헤더 없음(원서와 동일).

## 7. Vol. 002 발행 체크리스트

- [ ] 지면 스캔: `assets/vol-002/pXX.jpg` — **1165 × 1700 px** JPEG(원서 지면을 그대로 스캔/렌더). 쪽번호는 원서 인쇄 쪽번호를 `folio: "지면 NN"`으로. 뒷표지는 `"뒷표지"`.
- [ ] `data/issues.json`에 새 이슈 객체 추가(`id: "vol-002"`, `vol`, `date`, `edition`, `hero`, `stats`, `sections[].pages[]`, `colophon`). `issues[0]`이 현재 표시되는 호이므로 Vol. 002를 맨 앞에 둘지, 001을 아카이브로 남길지 결정.
- [ ] `index.html` 표지·메타 교체: `<title>`·og/twitter·JSON-LD의 호수, `.hero__date`(`2013 JUNE` → 새 월), `.hero__vol`(`Vol. 001` → `Vol. 002`), `.hero__theme` / `.hero__theme-kr`, `.brand__vol`, 푸터 `.sitefoot__pub`·메타, canonical/og:url(호별 페이지로 분리하면 경로·canonical도).
- [ ] `assets/og-image.jpg`를 새 호 마스트헤드로 교체(흰 바탕 + 워드마크 + 새 `2013 JUNE`/`Vol.` 표기).
- [ ] 로고 자산(`assets/brand/*`)은 **수정하지 않음**.
- [ ] 협찬/광고 슬롯: `index.html`의 `<aside class="sponsor" data-sponsor="slot">` → 협찬사가 생기면 `data-sponsor="on"`으로 바꾸고 로고·문구를 넣음(둘 다 켜면 상·하단 두 자리).
- [ ] `data/open-calls.json`: `board.plans`·`board.cards`·`board.submit` 갱신, `submit.formUrl`에 Google Forms 주소를 넣으면 '작가 등록 · 근황 제보' 버튼이 활성화됨.
- [ ] 인쇄 검수: `@media print` / A4 PDF에서 (1) 1쪽 마스트헤드 (2) 모든 챕터 오프너 페이지 러닝헤더 (3) 모든 지면 페이지의 짝/홀수 러닝헤더 (4) 스프레드 (5) 콜로폰+푸터가 각각 한 페이지에 들어가는지 확인.
- [ ] 라이브 검수: 390 / 700 / 1280px 가로 넘침 0, 콘솔·pageerror·4xx/5xx 0, 라이트박스(확대·키보드·스프레드)·NEWS 3탭 정상.
