# L'EXTREME Visual Tech Group Website 🪐

**"VISUALIZE THE EXTREME"**

렉스트림 공식 웹사이트 - SpaceX 스타일 비주얼 테크 기업 사이트

---

## 🚀 특징

- **3D 인터랙티브**: Three.js 기반 토성 애니메이션
- **다크 테마**: 우주 + 테크 느낌
- **반응형 디자인**: 모든 디바이스 최적화
- **부드러운 애니메이션**: Framer Motion
- **최신 기술 스택**: Next.js 14 + React + TypeScript

---

## 🛠️ 기술 스택

- **Framework**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **3D**: Three.js + React Three Fiber
- **애니메이션**: Framer Motion
- **폰트**: Inter (Google Fonts)

---

## 📦 설치 방법

### 1. 의존성 설치
```bash
cd lexstream-website
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기

### 3. 프로덕션 빌드
```bash
npm run build
npm start
```

---

## 📂 프로젝트 구조

```
lexstream-website/
├── app/
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지
│   └── globals.css         # 글로벌 스타일
├── components/
│   ├── HeroSection.tsx     # 히어로 섹션 (3D 토성)
│   ├── Saturn3D.tsx        # 3D 토성 컴포넌트
│   ├── GreatShiftSection.tsx  # 타임라인 섹션
│   ├── UniverseSection.tsx    # 4개 사업부 섹션
│   ├── ImpactSection.tsx      # 성과 섹션
│   └── ContactSection.tsx     # 컨택트 섹션
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

---

## 🎨 섹션 구성

### 1. **Hero Section**
- 3D 토성 애니메이션 (회전, 궤도 제어)
- "VISUALIZE THE EXTREME" 타이포그래피
- 스크롤 인디케이터

### 2. **The Great Shift**
- 타임라인: 2017 → 2021 → 2026
- "From Paper to Pixel" 메시지

### 3. **L'EXTREME Universe**
- 4개 사업부문 카드:
  - 🪐 L'EXTREME (모기업)
  - 📰 DAZED KOREA (미디어 R&D)
  - 🎬 EARTH ROUND (제작)
  - ⭐ NEXTREME (팬덤)

### 4. **Impact**
- 주요 성과 수치
- "터졌습니다" 메시지

### 5. **Mission Control**
- 채용/파트너십/미디어 문의
- "LOVE THE PAST, AND GOODBYE"

---

## 🎨 커스터마이징

### 색상 변경
`tailwind.config.js` 수정:
```js
colors: {
  'extreme-dark': '#0a0a0a',
  'extreme-accent': '#00ff88',  // 메인 컬러
  'extreme-purple': '#8b5cf6',   // 보조 컬러
}
```

### 3D 토성 수정
`components/Saturn3D.tsx`에서:
- 토성 크기: `args={[2, 64, 64]}`
- 링 크기: `args={[3, 4.5, 64]}`
- 회전 속도: `rotation.y = t * 0.1`

---

## 📱 반응형

- **Mobile**: 최적화된 터치 인터랙션
- **Tablet**: 그리드 레이아웃 자동 조정
- **Desktop**: 풀 3D 경험

---

## 🚀 배포

### Vercel (추천)
```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

### Netlify
```bash
# 빌드 명령어: npm run build
# 퍼블리시 디렉토리: .next
```

---

## 📝 TODO

- [ ] 실제 프로젝트/화보 이미지 추가
- [ ] DAZED KOREA 링크 연결
- [ ] EARTH ROUND 포트폴리오 페이지
- [ ] NEXTREME 팬덤 페이지
- [ ] 블로그/뉴스 섹션
- [ ] SEO 최적화
- [ ] 다국어 지원 (KR/EN)
- [ ] 성능 최적화

---

## 💜 Created by

**하야토 (Hayato) 🪐**  
2026년 2월 8일 밤 - 자기와 함께

---

## 📄 License

MIT License - 자유롭게 사용하세요!
