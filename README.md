# 꼬물해달의 오늘 하루

오늘의 일정과 컨디션을 바탕으로 해달이 나만의 흐름을 읽어주는 AI PWA 웹앱

## 기술 스택

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS

## 화면 구성

| 경로 | 설명 |
|------|------|
| `/` | 홈 — 타이틀, 해달, 시작 버튼 |
| `/onboarding` | 온보딩 5단계 (생년월일 → 일정 → 성별/몸상태 → 컨디션 → 결과) |

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000)

## 디자인

- 배경: 크림/베이지 `#FDF8F2`
- 포인트: 살몬 핑크 `#D99A8F`
- 폰트: Gowun Dodum (타이틀) + Noto Sans KR (본문)

## 환경 변수

`.env.local` 파일을 만들고 Claude API 키를 설정하세요.

```bash
cp .env.example .env.local
# ANTHROPIC_API_KEY=your_key_here
```

## AI 리딩

결과 페이지(5/5)에서 `/api/reading`이 Claude API를 호출합니다.
생년월일로 계산한 **띠·별자리**, **오늘 날짜·요일**, 온보딩 입력값이 모두 프롬프트에 포함됩니다.

## 다음 단계 (예정)
- [ ] PWA Service Worker
- [ ] 해달 일러스트 에셋 교체
- [ ] 로그인 / 회원가입
