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
| AdobeMyungjoStd-Medium | 본문·칼럼·캡션의 명조 느낌 | **Noto Serif KR** 400/500 — **절제해 혼용** (챕터 리드 `.chapter__lead` 만) | `--serif` |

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

## 4. 표지 히어로 · 상단 바 · 러닝헤더 · 하단 크레딧

### 4-1. 표지 히어로 — 3단 고정 구조 (Vol. 002부터도 그대로)
히어로는 원서 1쪽 **책자 표지 그대로**를 웹으로 옮긴다. 첫 화면에는 `Glass Art` 로고가 **딱 한 번만** 나온다.

| 순서 | 요소 | 내용 | 셀렉터 / 데이터 |
|---|---|---|---|
| 1 | 발행일·호수 라인 | 좌 `2013 JUNE`(Inter 700) · 우 `Vol. 001`(Inter 500 italic) — 좌우 양끝 정렬 | `.hero__topline` · `hero.date` / `hero.vol` |
| 2 | 원본 `Glass Art` 워드마크 | `assets/brand/glass-art-wordmark.png`, `width: clamp(260px, 62vw, 520px)` — 히어로에서 단일 노출 | `.hero__brand` |
| 3 | 이번 호 메인 주제 | ① 영문 테마 `UMELEKE SKLO* VILLAGE`(Inter 700 italic, 대문자) ② 국문 제목 `“움스 빌리지”`(Pretendard 700) ③ 지역 `청평, 설악`(gray, 자간 .12em) ④ 가운데 짧은 1px 실선(`.hero__tick`, 52px) | `.hero__theme-block` · `hero.themeEn` / `hero.themeKr` / `hero.themePlace` |
| 4 | 해당 호 표지 화보 | 원서 표지의 표지사진(이왈종 작품)만 크롭한 `assets/vol-001/cover-artwork.jpg` (961 × 660). 로고·테마가 이미 인쇄된 `cover.jpg` 전체를 히어로에 넣지 않는다(중복). `width: min(100%, 680px)` 가운데 정렬 + 캡션 `.hero__cover figcaption` | `.hero__cover` · `hero.cover` / `hero.coverCaption` |
| 5 | 아카이브 안내 | `1px --line` 실선 아래 한 줄 설명(`2013.06 통권 제1호 디지털 아카이브 — (주)ART 507`) → `.notice` 안내 상자 → `목차 보기` / `첫 지면부터` 버튼 → `.stats` 슬림 메타 스트립(한 줄, ≤980px 2×2) | `.hero__info` · `hero.kicker` / `hero.notice` |

- **철자**: 국문 테마는 `움스 빌리지`가 맞다(원서 표지·지면 36–37). 첫 글자를 `ㅇ`으로 잘못 적은 표기는 오타이므로 사이트 문구·데이터 어디에도 쓰지 않는다(원서 스캔 이미지 안 텍스트는 예외).
- **중복 금지**: 거대한 `Vol. 001` 워드 블록, 별도 태그라인 블록은 폐지했다. `Vol. 001`은 상단 라인과 `.brand__vol`·`.runhead__vol`·`.stats`에만 쓰고, 히어로 본문에 다시 크게 넣지 않는다.
- **390px 첫 화면**에 `2013 JUNE / Vol. 001` → 로고 → `UMELECKE SKLO* VILLAGE` → `“움스 빌리지”` / `청평, 설악` → 실선 → 표지 화보(전폭, 961:660)가 한눈에 들어온다(여백은 위 padding 16px, 로고 margin 12px, 화보 margin 16px).
- **Vol. 002부터**: `hero.date` → 새 발행 월(`2027 MARCH` 등), `hero.vol` → `Vol. 002`, `hero.themeEn` / `hero.themeKr` / `hero.themePlace` → 그 호 메인 주제, `hero.cover` → `assets/vol-002/cover-artwork.jpg`(그 호 대표 작품 이미지만, 로고·제목이 박힌 이미지 금지), `hero.kicker` → 새 호 안내. 로고 파일은 그대로.

### 4-2. 상단 고정 바 `.topbar` — 히어로를 지나면 등장
- 최상단(히어로 안)에서는 **보이지 않는다**: `opacity: 0; visibility: hidden; transform: translateY(-100%); pointer-events: none;` (`position: fixed; top: 0`).
- `site.js`의 `initTopbar()`가 `#hero`를 `IntersectionObserver`(`rootMargin: 0 0 0 -(바높이+12px)` — 히어로 끝이 상단 바 아래로 12px 안에 들어오면 ‘지나갔다’)로 지켜보다가, 히어로가 위로 완전히 빠지면 `.topbar.is-visible`을 붙인다(0.28s 페이드·슬라이드). 미지원 브라우저는 scroll threshold로 폴백.
- 내용: 좌 `.brand`(로고 21px + `Vol. 001 · 2013 JUNE`) · 우 `INDEX` / `NEWS & OPEN CALL` / `인쇄 / PDF 저장`.
- `prefers-reduced-motion: reduce`에서는 전환·슬라이드를 끄고(즉시 표시), `html { scroll-behavior: auto }`.
- 앵커 점프: `html { scroll-padding-top: calc(var(--bar-h) + 8px) }`(68px — 히어로 바로 뒤 `#index`로 점프해도 바가 등장하는 오프셋), `.chapter`·`.news`·`.colophon`의 `scroll-margin-top` 유지. `#top`(= `body`)로 맨 위로.
- 인쇄(`@media print`)에서는 `.topbar { display: none !important }` 그대로.

### 4-3. 상단 러닝헤더 — 짝/홀수 규칙 (원서 실측 그대로)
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

### 4-4. 하단 크레딧 / 발행정보
- 푸터 `.sitefoot`: 1px `#111` 실선 아래에 소형 크레딧.
  - 좌: `Glass Art` 로고(22px) + `(주)ART 507 · 507미술관`
  - 우: *`Published by`* **`ART 507`** · `2013 JUNE · Vol. 001 Archive` · `Digital Archive prepared YYYY-MM-DD`
  - 크레딧 문장(원서 지면 02 하단 그대로): `(주)ART 507은 예술문화와 아트플랫폼 커뮤니티 큐레이션으로 CEO들의 창조경영을 지원하고 있습니다.` / `(c) 2013 이 책의 저작권은 (주)ART 507에 있습니다.` / 저작권 보호 문구 / `T. 02-507-5755 · www.art507.com · ykceo@hotmail.com` + 아카이브 안내(`.sitefoot__note`).
  - 맨 아래 가운데 `ART 507`(Inter 700, 자간 .22em, `#595757`) — 원서 뒷표지 하단 표기.
- 위 내용은 **Vol. 001(2013) 원서 아카이브 기준**이다. `(주)ART 507`(띄어쓰기), `T. 02-507-5755 · www.art507.com · ykceo@hotmail.com`, `(c) 2013 …` 같은 2013년 표기는 **역사적 원문**이므로 지우거나 고치지 않는다. Vol. 002의 새 크레딧은 아래 4-5를 따른다.

### 4-5. Vol. 002부터의 발행정보 · 크레딧 (확정, 2026-12-30 사용자 지시)
| 항목 | Vol. 002 이후 값 | 비고 |
|---|---|---|
| 발행처 | **`(주)ART507`** | `ART`와 `507`을 **붙여쓴다**(공백 금지). `(주)ART 507`·`ART 507` 표기는 Vol. 001 원서 아카이브 지면·2013년 기록에만 남긴다. |
| 만든이 | **박형준** | Vol. 002부터 새로 발행되는 호의 제작·디지털 아카이브 크레딧에 넣는다. |
| 연락처 | **`0504-0800-1177`** · **`marco@novabossa.co.kr`** | Vol. 002 보드·새 호 푸터/콜로폰/문의 안내에 쓰는 현재 연락처. 2013년 `02-507-5755`·`ykceo@hotmail.com`으로 대체하지 않는다(그쪽은 Vol. 001 원문). |

- **적용 범위**: Vol. 002의 `data/issues.json` 새 이슈 `colophon`(발행처·만든이·연락처 행), Vol. 002 푸터·`<meta name="author">`·JSON-LD `publisher`, `NEWS & OPEN CALL` 보드의 안내 문구.
- **Vol. 001 아카이브는 그대로**: 현 `index.html` 푸터·콜로폰의 `(주)ART 507`, `T. 02-507-5755 · www.art507.com · ykceo@hotmail.com`, `(c) 2013` 표기는 2013년 발행 원서 기준이므로 유지한다.
- **Vol. 002부터**: 연도·Vol.·아카이브 제작일을 교체하고, 발행처·만든이·연락처는 이 표를 따른다. 크레딧 문장(예술문화 지원·저작권 보호)은 유지하되 발행처 표기는 `(주)ART507`로 통일한다.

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
- **에디토리얼 조판 밀도 원칙**: 터치 편의성이나 기능 노출을 위해 목차·메타 정보의 글씨와 행간을 키우지 않는다. 작은 글씨 크기와 좁은 줄간격으로 위아래 중요도와 시각적 리듬을 만든다. (사용자 지시 2026-12-30: “글씨를 줄이고 줄간격 줄여서 빽빽하게. 기능은 없어도 돼. 기능을 위해 넓히고 키우지 않을 거야. … 글씨 크기와 줄간격이 좁은 것으로 위아래 중요도와 리듬을 주는 용도로 이용할 거야.”) 큰 활자·넓은 여백은 로고와 이번 호 주제(히어로)에만 쓰고, 목차·통계 같은 참고 정보는 원서 인쇄물의 촘촘한 조판을 따른다. **Vol. 002부터도 같다.**
- **`.stats` (수록 정보)**: 판권 한 줄처럼 슬림한 메타 스트립. flex 한 줄, `padding: 6px 0`, 항목 `padding: 3px 12px` + `1px --line` 세로 구분, 라벨 `dt` 10px(자간 .12em, `--muted`) / 값 `dd` 11.5px 500(`--ink`), `line-height: 1.25`. ≤980px는 2×2 그리드(각 칸 `padding: 5px 10px`). 대시보드형 큰 칸·큰 숫자 금지.
- **INDEX (목차)**: 원서 지면 02 `CONTENTS`처럼 작고 빽빽한 인쇄물 조판. 4열(≤1080px 2열, ≤520px 1열), 각 행 `padding: 5px 0 4px` + 위쪽 `1px --line`, `line-height: 1.25`. 번호 `.index__no` 10.5px 600 `--gray`, 라벨 `.index__label` 12px 600, 우측 지면 표기 `.index__folio` 10.5px `--muted`. 제목 `INDEX` 11px 자간 .3em 한 줄만 두고, 안내 문구(힌트)는 넣지 않는다. 클릭 이동(앵커)은 유지하되 **터치 영역 때문에 행 높이를 키우지 않는다**.
- **INDEX/허브 아래 여백**·섹션 간 괘선은 `--line`, 챕터 오프너 상단은 러닝헤더 실선(`#111`).
- **NEWS & OPEN CALL**: `--paper-2` 밴드, 3탭(직각, 활성 = 2px `#111` 밑줄), 카드는 흰 바탕 1px `--line`.
- **라이트박스**: 흰 갤러리 톤(바탕 `#FFFFFF`, 무대 `--paper-2`, 버튼 직각 1px `#111`, 활성 = 검정 바탕 흰 글자).
- **파비콘**: 흰 바탕 + 원본 워드마크의 `G` 아웃라인(`glass-art-favicon.svg`). 이탤릭 세리프 `G` 금지.
- **OG 이미지** `assets/og-image.jpg`(1200 × 630): 흰 바탕 + `2013 JUNE / Vol.001` + 원본 워드마크 + 테마 라인 조합 유지.

## 6. 인쇄 / PDF (@media print, A4 세로)

- `@page { size: A4 portrait; margin: 13mm 12mm 13mm; }` — `인쇄 / PDF 저장` 버튼(`window.print()`) 또는 브라우저 인쇄.
- **1쪽 = 표지(히어로) 페이지**: `2013 JUNE / Vol. 001` + 워드마크(92mm) + 영문·국문 테마 + 지역 + 짧은 실선 + 1px 괘선, 이어서 표지 화보 150mm(`cover-artwork.jpg`) + 캡션, 그 아래 한 줄 설명·안내 상자(`.notice`)·통계 4항 슬림 스트립. 버튼(`.hero__actions`)은 인쇄에서 숨김. `break-after: page`.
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
- [ ] `index.html` 표지·메타 교체: `<title>`·og/twitter·JSON-LD의 호수, `.brand__vol`(`Vol. 001 · 2013 JUNE`), 푸터 `.sitefoot__pub`·메타, canonical/og:url(호별 페이지로 분리하면 경로·canonical도). **히어로는 `data/issues.json`의 `hero` 객체만 바꾸면 된다**: `hero.date` / `hero.vol` / `hero.themeEn` / `hero.themeKr` / `hero.themePlace` / `hero.kicker` / `hero.cover` / `hero.coverAlt` / `hero.coverCaption` / `hero.notice`. 히어로 아트워크는 `assets/vol-002/cover-artwork.jpg`처럼 **그 호 대표 작품만 크롭**해서 넣는다(로고·제목이 인쇄된 표지 전체를 넣으면 중복).
- [ ] `assets/og-image.jpg`를 새 호 마스트헤드로 교체(흰 바탕 + 워드마크 + 새 `2013 JUNE`/`Vol.` 표기).
- [ ] Vol. 002 크레딧(4-5): 발행처 `(주)ART507`(붙여쓰기) · 만든이 `박형준` · 연락처 `0504-0800-1177` · `marco@novabossa.co.kr`. Vol. 001(2013) 원문 `(주)ART 507`·`02-507-5755`·`ykceo@hotmail.com`은 지우지 않는다.
- [ ] 로고 자산(`assets/brand/*`)은 **수정하지 않음**.
- [ ] 조판 밀도(에디토리얼 조판 밀도 원칙): `.stats`·`.index`는 작은 글씨·좁은 행간의 촘촘한 인쇄물 조판 유지 — 기능·터치 편의를 위해 키우지 않는다.
- [ ] 협찬/광고 슬롯: `index.html`의 `<aside class="sponsor" data-sponsor="slot">` → 협찬사가 생기면 `data-sponsor="on"`으로 바꾸고 로고·문구를 넣음(둘 다 켜면 상·하단 두 자리).
- [ ] `data/open-calls.json`: `board.plans`·`board.cards`·`board.submit` 갱신, `submit.formUrl`에 Google Forms 주소를 넣으면 '작가 등록 · 근황 제보' 버튼이 활성화됨.
- [ ] 인쇄 검수: `@media print` / A4 PDF에서 (1) 1쪽 마스트헤드 (2) 모든 챕터 오프너 페이지 러닝헤더 (3) 모든 지면 페이지의 짝/홀수 러닝헤더 (4) 스프레드 (5) 콜로폰+푸터가 각각 한 페이지에 들어가는지 확인.
- [ ] 라이브 검수: 390 / 700 / 1280px 가로 넘침 0, 콘솔·pageerror·4xx/5xx 0, 라이트박스(확대·키보드·스프레드)·NEWS 3탭 정상.
