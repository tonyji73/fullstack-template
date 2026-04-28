// ============================================================
// 커스터마이즈 영역: 도메인 인터페이스를 추가하세요.
// ============================================================

export interface User {
  id: number;
  email: string;
  password_hash: string;
  name: string;
  created_at: string;
}

export interface Item {
  id: number;
  title: string;
  description: string;
  author_id: number;
  author_name?: string;
  created_at: string;
  updated_at: string;
}

export interface JwtPayload {
  userId: number;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
