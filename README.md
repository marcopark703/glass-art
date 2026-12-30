# GLASS ART — Digital Archive (Vol. 001, 2013)

(주)ART 507 · 507미술관이 2013년 6월 펴낸 유리예술 전문지 《GLASS ART》 창간호(Vol. 001)의 디지털 아카이브입니다.
광고 지면과 해외 건축 특집을 제외한 **순수 유리예술 핵심 19쪽**을 고해상도(긴 변 1700px)로 수록했고, 웹 매거진과 A4 인쇄/PDF 출력을 함께 지원합니다.

- 라이브: https://marcopark703.github.io/glass-art/
- 구성: `index.html`(허브) + `assets/css/site.css` + `assets/js/site.js` + `data/issues.json` + `data/open-calls.json`
- 브랜드 자산: `assets/brand/glass-art-wordmark.png`(3708×752, 투명 RGBA) · `glass-art-wordmark.svg` · `glass-art-favicon.svg` · `glass-art-apple-touch-icon.png`
- 디자인 기준: **[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)** — 원서 PDF의 로고·러닝헤더·서체·컬러·인쇄 규칙과 Vol. 002 발행 체크리스트

## 수록 지면 (19쪽)

| 구역 | 지면 | PDF 원쪽 | 파일 |
|---|---|---|---|
| 01 창간사 | 지면 02 Cavallo · STAFF · CONTENTS | p.4 | `assets/vol-001/p04.jpg` |
| 01 창간사 | 지면 03 PUBLISHER'S COLUMN (조양규) | p.5 | `assets/vol-001/p05.jpg` |
| 01 창간사 | 지면 04 INTERIOR — MUSEUM STYLE | p.6 | `assets/vol-001/p06.jpg` |
| 02 32인 도록 | 지면 26–27 32 KOREAN GLASS ARTISTS | p.28–29 | `p28.jpg`, `p29.jpg` |
| 03 판타지아 1·2 | 지면 28–31 GLASS ART FANTASIA 1·2 | p.30–33 | `p30.jpg`–`p33.jpg` |
| 04 인터뷰 | 지면 32 윤호진 교수 인터뷰 (2013년 6월 당시) | p.34 | `p34.jpg` |
| 04 인터뷰 | 지면 33 Dale Chihuly 화보 | p.35 | `p35.jpg` |
| 05 칼럼 | 지면 34 유리조형예술의 세계 (편종필) | p.36 | `p36.jpg` |
| 05 칼럼 | 지면 35 유리란 무엇인가? (윤승연) | p.37 | `p37.jpg` |
| 06 풍수 | 지면 36–37 좋은 빌리지의 조건 | p.38–39 | `p38.jpg`, `p39.jpg` |
| 07 이왈종 갤러리 | 지면 38–39 이왈종 6인의 만찬 테이블 (PC 스프레드) | p.40–41 | `p40.jpg`, `p41.jpg` |
| 07 이왈종 갤러리 | 지면 40 WAL CHONG, LEE 아트상품 | p.42 | `p42.jpg` |
| 07 이왈종 갤러리 | 뒷표지 ART 507 콜라주 | p.44 | `p44.jpg` |

히어로 표지 화보: `assets/vol-001/cover-artwork.jpg` (961 × 660, 원본 PDF p.1의 표지사진 영역만 추출 — 이왈종 작품. 수록 19쪽에 포함하지 않음).
원본 표지 전체 스캔 `assets/vol-001/cover.jpg`(1165 × 1700)는 보존(og-image·참고용).

## 제외 지면

- 표지 PDF p.1 — 히어로 장식으로만 사용
- BOMBARDIER 전면 광고 2면 — PDF p.2–3
- `20 BEST CONTEMPORARY ARCHITECTS` (해외 건축 책 전재 위험) — 지면 05–25, 21쪽, PDF p.7–27
- 하나금융그룹 전면 광고 — 지면 41, PDF p.43

> 첨부 PDF는 실제 쪽 번호가 지면 번호보다 2쪽 앞섭니다(지면 02 = PDF p.4). 파일명 `pXX.jpg`는 실제 PDF 쪽 번호를 따릅니다.

## 운영 메모

- **표지 히어로(3단 고정 구조)**: ① `2013 JUNE` / `Vol. 001` + 원본 `Glass Art` 워드마크(첫 화면에 딱 1번) → ② 이번 호 메인 주제(`UMELEKE SKLO* VILLAGE` / `“움스 빌리지”` / `청평, 설악` + 1px 실선) → ③ 해당 호 표지 화보(`cover-artwork.jpg`). 그 아래 한 줄 설명·안내 상자·버튼·통계. 값은 모두 `data/issues.json`의 `hero` 객체에서 온다.
- **상단 바 `.topbar`**: 최상단에서는 숨겨 두고(`opacity 0`, `translateY(-100%)`), 히어로 영역을 지나 스크롤하면 `IntersectionObserver`가 `.is-visible`을 붙여 나타난다. 인쇄에서는 숨김.
- **원서 톤앤매너**: 바탕은 흰색(`#FFFFFF`), 강조는 검정(`#111111`)과 원서 회색(`#595757`)만. 영문 `Glass Art` 로고는 원서 PDF 1쪽의 벡터 워드마크에서 추출한 `assets/brand/glass-art-wordmark.png`를 쓰고 임의 세리프로 대체하지 않습니다. 서체는 Inter + Pretendard Variable(본문/리드만 Noto Serif KR). 자세한 규칙은 [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).
- **러닝헤더**: 짝수 지면은 `쪽번호 · Glass Art 로고 · Vol. 001`, 홀수 지면은 `쪽번호 · 2013 JUNE · Published by ART 507` + 1px 실선. 챕터 상단과 각 지면 카드 상단에 `site.js`가 자동으로 그리며, 지면 카드에서는 스캔 이미지 상단에 인쇄된 러닝헤더 띠(65px)를 잘라내고 HTML 러닝헤더로 대신합니다(라이트박스에서는 원본 스캔 전체를 표시). 뒷표지는 원서처럼 러닝헤더 없음.
- **협찬/광고 슬롯**: `index.html`의 `<aside class="sponsor" data-sponsor="slot">`은 CSS로 숨겨져 있습니다. 협찬사가 생기면 해당 요소의 `data-sponsor="slot"`을 `data-sponsor="on"`으로 바꾸고 로고·문구를 넣으면 나타납니다.
- **Vol. 002 보드**: `data/open-calls.json`의 `plans`·`cards`·`submit`을 고치면 `NEWS & OPEN CALL` 구역에 반영됩니다. `submit.formUrl`에 Google Forms 주소를 넣으면 '작가 등록 · 근황 제보' 버튼이 열립니다.
- **Vol. 002부터의 크레딧 (확정)**: 발행처 **`(주)ART507`**(`ART`와 `507` 붙여쓰기) · 만든이 **박형준** · 연락처 **0504-0800-1177** · **marco@novabossa.co.kr**. Vol. 001(2013) 원서 아카이브의 `(주)ART 507`·`T. 02-507-5755`·`ykceo@hotmail.com`·`(c) 2013` 표기는 역사적 원문이라 그대로 유지한다(자세한 기준은 [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) 4-5).
- **지면 교정 메모**: `data/issues.json`의 `notes`에 오타 정정·출처 안내가 들어 있습니다(원문 지면은 그대로 유지).
- **인쇄/PDF**: 상단 `인쇄 / PDF 저장` 버튼(`window.print()`) → A4 세로, 1쪽 표지 마스트헤드, 챕터 오프너 + 교정 노트, 지면당 한 페이지(상단 러닝헤더 + 1px 실선), 지면 38–39는 한 페이지 스프레드, 마지막 콜로폰 + 하단 크레딧. 내비게이션·탭·라이트박스는 숨김.
- 로컬 미리보기: `python3 -m http.server 8080` 후 `http://localhost:8080/`.
