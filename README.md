### 1. API 연동 (client/src/lib/api.js)
   - http://43.201.36.232:8080/api/resumes/0 에서 데이터 fetch 
   - 서버 헬스 체크 기능 포함

### 2. 데이터 매핑
- HeroSection: name, position, summary
- AboutSection: name, position, summary, email, phone, yearsOfExperience
- SkillsSection: skills (쉼표/세미콜론으로 분리하여 배지로 표시)
- ContactSection: email, phone

### 3. 에러 처리 (ServerDownPage.jsx)
- 서버가 실행중이지 않다는 안내
- 다시 시도 버튼
- 깔끔한 디자인

### 4. 로딩 상태
- 데이터 로드 중 로딩 스피너 표시

## 🚀 테스트 방법
### 1. vite.config 교체
cp vite.config.local.ts vite.config.ts

### 2. 실행
npx vite

### 3. 접속
http://localhost:5173

### 4. 빌드
npx vite build