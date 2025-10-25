# 개인 포트폴리오 사이트

React로 제작된 인터랙티브한 원페이퍼 이력서 스타일의 포트폴리오 사이트입니다.

## 🚀 시작하기

### 로컬 환경에서 실행

1. **의존성 설치**
```bash
npm install
```

2. **vite.config.ts 파일 교체** (로컬 환경용)
```bash
# Windows
copy vite.config.local.ts vite.config.ts

# Mac/Linux
cp vite.config.local.ts vite.config.ts
```

3. **개발 서버 실행**
```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 으로 접속

### 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist/public/` 폴더에 생성됩니다.

## 📦 S3 배포 방법

### 1. AWS CLI 설치 및 설정
```bash
aws configure
```

### 2. S3 버킷 생성
```bash
aws s3 mb s3://your-portfolio-bucket-name
```

### 3. 정적 웹사이트 호스팅 활성화
AWS 콘솔에서:
- S3 버킷 선택
- 속성 탭 → 정적 웹사이트 호스팅 활성화
- 인덱스 문서: `index.html`

### 4. 파일 업로드
```bash
npm run build
aws s3 sync dist/public/ s3://your-portfolio-bucket-name/ --acl public-read
```

### 5. 버킷 정책 설정
S3 버킷의 권한 탭에서 다음 정책 추가:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-portfolio-bucket-name/*"
    }
  ]
}
```

## 🎨 커스터마이징

### 개인 정보 수정
다음 파일들을 수정하여 본인의 정보로 변경하세요:

1. **HeroSection.jsx** - 이름, 직함, 소개
2. **AboutSection.jsx** - 자기소개, 프로필 사진
3. **ExperienceSection.jsx** - 경력 사항
4. **SkillsSection.jsx** - 기술 스택
5. **ProjectsSection.jsx** - 프로젝트 정보
6. **ContactSection.jsx** - 연락처 및 소셜 미디어

### 이미지 교체
`attached_assets/` 폴더의 이미지들을 본인의 이미지로 교체하세요.

## 🛠 기술 스택

- React 18
- Vite
- Tailwind CSS
- Shadcn UI
- Lucide Icons
- Framer Motion

## 📁 프로젝트 구조

```
portfolio/
├── client/
│   ├── src/
│   │   ├── components/     # React 컴포넌트
│   │   ├── pages/          # 페이지 컴포넌트
│   │   ├── App.jsx         # 앱 루트
│   │   └── index.css       # 글로벌 스타일
│   └── index.html
├── attached_assets/        # 이미지 파일
├── package.json
├── vite.config.ts          # Vite 설정 (Replit용)
├── vite.config.local.ts    # Vite 설정 (로컬용)
└── tailwind.config.ts      # Tailwind 설정
```

## 📝 라이선스

MIT License - 자유롭게 사용하세요!
