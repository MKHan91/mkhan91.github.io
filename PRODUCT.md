# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: 정적 HTML/CSS (빌드 도구 없음). GitHub Pages의 `mkhan91.github.io` 저장소 루트에서 바로 서비스한다. 사용자가 "HTML/CSS로 옮기기"에 동의했고, 프레임워크는 지정하지 않았다.

## Users

- 주 독자: 국내와 해외의 채용 담당자와 면접관. (사용자 확인: "국내와 해외 모두")
- 상황(추정): 지원서나 GitHub 프로필의 링크를 타고 들어와, 컴퓨터 비전 연구 엔지니어 후보의 실력을 짧은 시간에 판단한다. 면접 전에 프로젝트 하나를 골라 자세히 읽기도 한다.
- 한국어가 기본이다. 영어판은 다음 단계에서 추가한다. (미정: 영어판 범위와 시기)

## Product Purpose

한명규(Han Myungkyu)의 컴퓨터 비전 연구·개발 포트폴리오. Canva로 만든 38장짜리 발표 자료를 웹으로 옮겨, 프로젝트별 주소로 공유할 수 있게 한다. 성공 기준은 독자가 "문제 정의 → 해결 → 수치 결과"를 프로젝트마다 확인하고 연락하는 것이다.

## Positioning

문제를 정의하고, 모델을 설계하고, 모바일 CPU 같은 실제 환경에서 동작하도록 최적화하는 과정을 처음부터 끝까지 수행한 기록이다. 각 프로젝트는 "현상 분석 및 문제 정의"와 "솔루션"을 짝지어 보여 주고, 결과를 수치로 제시한다.

## Operating Context

- 진입 경로: GitHub 프로필(`github.com/MKHan91`)의 Portfolio 버튼, 이력서의 링크.
- 원본: Canva 발표 자료(16:9, 38장). PDF 제출이 필요한 곳에는 원본을 계속 쓴다.
- 구조(사용자 확인): 홈 + 프로젝트별 상세 페이지 6개.
- 홈 순서: 소개와 핵심 수치 → 문제 정의부터 배포까지(다섯 단계) → 프로젝트 → 대학원 연구 경험 → 회사 경력 → 연락처.
- 프로젝트 순서(사용자 확인): 원본 PDF 순서를 따른다. 대학원 연구(MDE, Semantic Segmentation) → 회사 경력(Feet Detection, Multi-view 3D Pose, Portrait Segmentation) → 개인 프로젝트(석사 논문 멘토링). 회사 경력도 OnePredict → HUINNO → DEEPIXEL 순서로 적는다.

## Capabilities and Constraints

- 프로젝트 6개: Ultra-lightweight Portrait Binary Segmentation, Multi-view 3D Pose Estimation, Lightweight Feet Detection, Monocular Depth Estimation, Semantic Segmentation, 석사 논문 멘토링.
- 전화번호와 생년월일은 공개 사이트에 싣지 않는다. (사용자 확인) 이메일은 싣는다.
- 원본의 문구와 수치는 바꾸지 않는다. 명백한 오탈자만 고친다.
- 복잡한 아키텍처 도식과 결과 이미지는 원본에서 잘라 낸 이미지를 쓴다. 배경은 흰색으로 맞춘다.
- 방문자가 기억해야 할 한 가지(사용자 확인): "문제 정의부터 배포까지".
- 석사 논문 멘토링의 기술 스택은 Python, Pytorch다. (사용자 확인)
- 깊이 추정 데모 영상 링크는 `youtube.com/watch?v=2fPdZYzx9Cg`가 맞다. (사용자 확인)
- 미정: 원본 목차에 이름만 있는 "Workout Pose Estimation & Tracking", "해커스 · 자율주행 강의"의 상세 내용. 영어판.

## Brand Commitments

- 디자인은 흔히 쓰는 깔끔한 포트폴리오 방식으로 한다. (사용자 선택: 세 시안 중 "C 흔히 쓰는 방식")
- 완성도의 기준은 Stripe와 Linear의 제품 사이트다. (사용자 선택)
- 밝은 배경을 유지한다. (사용자 확인) 어두운 배경에 형광색을 쓰는 흔한 개발자 포트폴리오, 내용이 묻힐 만큼 화려한 장식, 과한 움직임은 피한다. (사용자 확인)
- 포인트 색은 파랑 하나만 쓴다. 문제는 주황, 해결은 초록의 옅은 바탕으로 짝짓는다.
- 글꼴은 Pretendard를 사이트에 함께 담아 쓴다.
- 원본 Canva 디자인(크림색 배경, 구역별 3색)은 더 이상 따르지 않는다. (사용자 의견: 원본 디자인이 마음에 들지 않음)

## Evidence on Hand

- 원본 PDF의 본문, 표, 도식, 결과 이미지 전부. 사이트에 쓰는 이미지는 `assets/img/`에 둔다.
- 홈의 첫 문장("문제를 정의하고, 모델을 설계하고, 실제 환경에서 동작하게 만듭니다.")과 연락처 문단은 사용자의 GitHub 프로필 README에서 가져왔다.
- 링크: BTS 코드 저장소(`github.com/cleinc/bts`)와 그 데모 영상, 고객사 페이지(`galloping.co.kr/8round/`).
- 없는 것: 실행 가능한 데모, 영어 문구. 지어내지 않는다.

## Product Principles

1. 내용은 원본 그대로. 문구와 수치를 임의로 바꾸지 않는다.
2. 수치와 근거가 먼저 보이게. 독자는 결과를 찾으러 온다.
3. 프로젝트마다 같은 순서로. 소개 → 데이터 → 문제와 해결 → 구조 → 결과.
4. 휴대폰에서도 읽히게. 표와 그림이 화면 안에 들어오거나 옆으로 밀어 볼 수 있어야 한다.
5. 익숙한 형식을 높은 완성도로. 새로운 형식을 발명하지 않는다.

## Accessibility & Inclusion

- 본문 대비는 WCAG AA를 지킨다.
- 이미지에는 내용을 설명하는 대체 텍스트를 넣는다.
- 키보드로 모든 링크에 닿을 수 있어야 한다.
