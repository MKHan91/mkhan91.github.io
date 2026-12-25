# mkhan91.github.io

한명규(Han Myungkyu)의 컴퓨터 비전 연구·개발 포트폴리오입니다.
사이트 주소: https://mkhan91.github.io

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 홈: 소개, 목차, 대학원 연구 경험, 회사 경력 |
| `projects/*.html` | 프로젝트 상세 페이지 6개 |
| `assets/css/site.css` | 사이트 전체 스타일 (색과 글자 크기는 파일 맨 위 `:root`에 모여 있음) |
| `assets/img/` | 원본 발표 자료에서 잘라 낸 도식과 결과 이미지 |
| `assets/fonts/pretendard/` | 사이트에 함께 담은 Pretendard 글꼴 (SIL OFL 1.1) |
| `PRODUCT.md`, `DESIGN.md` | Impeccable이 읽는 프로젝트 정보와 디자인 규칙 |
| `.claude/skills/impeccable/` | Impeccable 디자인 스킬 |

빌드 과정이 없는 정적 사이트입니다. HTML 파일을 고쳐 `main` 브랜치에 올리면 사이트에 반영됩니다.

## 내 컴퓨터에서 보기

```bash
python3 -m http.server 8000
```

실행한 뒤 브라우저에서 `http://localhost:8000`을 엽니다.

## Impeccable로 디자인 다듬기

이 저장소 폴더에서 Claude Code를 열고 명령과 대상을 함께 입력합니다.

```
/impeccable critique the home page
/impeccable polish projects/feet-detection.html
```

디자인 규칙 검사는 아래 명령으로 돌립니다.

```bash
npx impeccable detect index.html projects assets/css
```
