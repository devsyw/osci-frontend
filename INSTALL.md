# 설치 및 실행 가이드

## 빠른 시작 (프론트엔드만)

### 방법 1: 간단한 실행
```bash
# 의존성 설치
npm install

# 개발 서버 실행 (Vite만)
npx vite

# 브라우저에서 http://localhost:5173 접속
```

### 방법 2: package.json 교체
```bash
# 로컬용 package.json으로 교체
cp package.local.json package.json

# 의존성 재설치
rm -rf node_modules package-lock.json
npm install

# 개발 서버 실행
npm run dev
```

## 프로덕션 빌드

```bash
# 빌드
npx vite build

# 빌드된 파일은 dist/public/ 폴더에 생성됩니다
```

## S3 배포

```bash
# 1. 빌드
npx vite build

# 2. AWS CLI로 업로드
aws s3 sync dist/public/ s3://your-bucket-name/ --acl public-read
```

## 포트 충돌 해결

만약 5173 포트가 사용 중이라면:
```bash
npx vite --port 3000
```

## 문제 해결

### vite.config.ts 에러 발생 시
```bash
cp vite.config.local.ts vite.config.ts
```

### 의존성 문제 발생 시
```bash
rm -rf node_modules package-lock.json
npm install
```
