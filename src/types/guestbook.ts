// 화면에서 쓰는 방명록 글 하나의 모양 (camelCase)
export interface GuestbookPost {
  id: string;
  name: string;
  message: string;
  emoji: string;
  color: string;
  createdAt: string;
}

// Supabase 테이블(guestbook_posts)의 실제 컬럼 이름 그대로의 모양 (snake_case)
export interface GuestbookPostRow {
  id: string;
  name: string;
  message: string;
  emoji: string;
  color: string;
  created_at: string;
}

// 새 글을 작성할 때 사용자가 입력하는 값들의 모양
export interface NewGuestbookPostInput {
  name: string;
  message: string;
  emoji: string;
  color: string;
}

// DB에서 받은 row(snake_case)를 화면용 모양(camelCase)으로 바꿔주는 함수
export function mapRowToPost(row: GuestbookPostRow): GuestbookPost {
  return {
    id: row.id,
    name: row.name,
    message: row.message,
    emoji: row.emoji,
    color: row.color,
    createdAt: row.created_at,
  };
}
