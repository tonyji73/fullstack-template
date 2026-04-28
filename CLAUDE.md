# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 이 템플릿에 대해

Next.js 16 (App Router) + Express 5 + TypeScript + SQLite + JWT 기반 풀스택 앱의 재사용 가능한 스타터 템플릿입니다.
`{{APP_NAME}}`, `{{APP_DESCRIPTION}}` 플레이스홀더는 `init.sh`가 실제 이름으로 치환합니다.

## 초기화

```bash
./init.sh <앱이름>   # 의존성 설치 + 플레이스홀더 치환
```

## 개발 명령어

### Backend (`backend/`)
```bash
npm run dev      # ts-node + nodemon, 포트 4000
npm run build    # tsc → dist/
npx tsc --noEmit # 타입 체크만
```

### Frontend (`frontend/`)
```bash
npm run dev      # Next.js 개발 서버, 포트 3000
npm run build    # 프로덕션 빌드 (tsc 포함)
npm run lint     # eslint
```

### 루트에서 동시 실행
```bash
npm run dev:backend
npm run dev:frontend
```

## 커스터마이즈 포인트

각 파일에 `커스터마이즈 영역` 주석으로 표시된 위치만 수정하면 됩니다.

| 파일 | 수정 내용 |
|------|----------|
| `backend/database/schema.sql` | 리소스 테이블 컬럼 |
| `backend/src/types/index.ts` | 도메인 인터페이스 (`Item` → 실제 타입) |
| `backend/src/controllers/itemController.ts` | CRUD 비즈니스 로직 |
| `backend/src/routes/items.ts` | 라우트 경로 |
| `backend/src/index.ts` | `/api/items` 경로명 |
| `frontend/lib/api.ts` | 클라이언트 타입 + API 메서드 |
| `frontend/app/page.tsx` | 목록 페이지 렌더링 |
| `frontend/app/items/new/page.tsx` | 등록 폼 필드 |
| `frontend/app/items/[id]/page.tsx` | 상세 페이지 렌더링 |

## 아키텍처

### Backend

**요청 흐름:** `src/index.ts` → `src/routes/` → `src/middleware/auth.ts` (인증 필요 라우트) → `src/controllers/` → `src/models/db.ts`

- `src/models/db.ts` — `better-sqlite3` 단일 인스턴스, WAL 모드, 외래키 ON. 시작 시 `database/schema.sql`을 자동 적용. **모든 DB 호출은 동기 (async 아님).**
- `src/middleware/auth.ts` — `Authorization: Bearer <token>` 검증 후 `req.user: { userId, email }` 주입.
- `src/types/index.ts` — 도메인 인터페이스 + Express `req.user` 글로벌 타입 확장.

### Frontend

- **인증 상태** — `localStorage` 토큰 (`"token"` 키). `lib/auth.ts`에서 관리. 서버 세션/쿠키 없음.
- **API 호출** — `lib/api.ts`의 fetch 래퍼. 자동으로 `Authorization` 헤더 주입. non-2xx는 `Error` throw.
- **shadcn/ui v4** — `@base-ui/react` 기반으로 **`asChild` prop 미지원**. Link에 버튼 스타일 적용 시:
  ```tsx
  import { buttonVariants } from '@/components/ui/button';
  import { cn } from '@/lib/utils';
  <Link href="/foo" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>텍스트</Link>
  ```

### 환경변수

| 변수 | 위치 | 설명 |
|------|------|------|
| `JWT_SECRET` | `backend/.env` | 반드시 변경 |
| `JWT_EXPIRES_IN` | `backend/.env` | 기본 `7d` |
| `DB_PATH` | `backend/.env` | SQLite 파일 경로 |
| `NEXT_PUBLIC_API_URL` | `frontend/.env.local` | 기본 `http://localhost:4000/api` |
