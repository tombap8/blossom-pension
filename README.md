# 양평 블러썸 애견동반 스파 펜션 — 홈페이지

기존 사이트(blossomps.kr) 구조를 본뜬 정적 멀티페이지 사이트.
주소·전화·요금은 확인된 값으로 수정함 (경기도 양평군 서종면 도장계곡길 33, 070-4630-6488).
GitHub 저장소: https://github.com/tombap8/blossom-pension

## 페이지
- `index.html` 홈 / `about.html` 펜션소개 / `rooms.html` 객실 목록
- `room-iris.html` `room-daisy.html` `room-lilac.html` `room-saffron.html` `room-freesia.html` 객실 상세
- `special.html` 시설(애견동반·스파·개별바베큐·편의시설)
- `reservation.html` 예약·요금·이용규칙 / `travel.html` 주변여행지 / `directions.html` 오시는길
- `style.css` `script.js` 공용 스타일·스크립트, `images/` 사진
- `preview.html` 단일 파일 미리보기 (base64 이미지 포함, 참고용)

## 실행 방법
1. VSCode로 이 폴더를 연다. 권장 확장(Live Server, Prettier, GitLens)은 `.vscode/extensions.json`에 적혀 있어 VSCode가 설치를 권한다.
2. `index.html` 우클릭 → **Open with Live Server** 로 미리보기.
3. 또는 터미널에서 `python3 -m http.server 8000` 후 http://localhost:8000 접속.
4. 파일만 더블클릭해도 열리지만, Live Server 쪽이 수정 반영이 빠르다.

## 다음 단계
1. 사진 원본 교체, 네이버 지도 임베드, 사업자 정보 푸터 확정
2. 자체 예약 달력 (표시용부터, 네이버 예약과 이중예약 방지 설계)
3. PG 결제 (KG이니시스 등 계약 후 연결)
4. 인스타그램 펜션 전용 계정 개설, 도메인·호스팅 결정

## 확인 필요
- 데이지 평형 15평 표기 (자료에 14평 표기도 있었음)
- 평일/주말·성수기 요금 구분, 조식/픽업/카페 운영 여부
