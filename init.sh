#!/usr/bin/env bash
# ============================================================
# fullstack-template 초기화 스크립트
# 사용법: ./init.sh <앱_이름>
# 예시:   ./init.sh my-blog
# ============================================================
set -e

APP_NAME="${1:-my-app}"

echo "▶ 프로젝트 초기화: $APP_NAME"

# 1. 플레이스홀더 치환
echo "▶ 앱 이름 치환..."
find . -not -path '*/node_modules/*' -not -path '*/.next/*' -not -path '*/dist/*' \
  -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.json" -o -name "*.md" \) \
  -exec sed -i '' "s/{{APP_NAME}}/$APP_NAME/g" {} +

# 2. 백엔드 의존성 설치
echo "▶ 백엔드 의존성 설치..."
cd backend
npm install
cp .env.example .env
echo "  → backend/.env 생성됨. JWT_SECRET을 반드시 변경하세요."
cd ..

# 3. 프론트엔드 Next.js + shadcn/ui 설치
echo "▶ 프론트엔드 설치 (Next.js 16 + shadcn/ui v4)..."
cd frontend

# 임시로 Next.js 앱 생성 후 필요한 파일만 남기기
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --yes
npx shadcn@latest init --yes --defaults
npx shadcn@latest add card input label badge textarea button --yes

# 환경변수 설정
echo "NEXT_PUBLIC_API_URL=http://localhost:4000/api" > .env.local

cd ..

echo ""
echo "✅ 초기화 완료!"
echo ""
echo "다음 단계:"
echo "  1. backend/.env 에서 JWT_SECRET 변경"
echo "  2. backend/database/schema.sql 에서 스키마 커스터마이즈"
echo "  3. backend/src/types/index.ts 에서 도메인 타입 수정"
echo "  4. frontend/lib/api.ts 에서 API 클라이언트 수정"
echo ""
echo "실행:"
echo "  npm run dev:backend   # 포트 4000"
echo "  npm run dev:frontend  # 포트 3000"
