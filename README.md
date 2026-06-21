# Likelion Vacation Guestbook

React + TypeScript + Supabase로 만든 실시간 방명록 보드입니다. 로그인 없이 누구나 이름/메시지/이모지/카드 색상을 골라 방명록을 남길 수 있고, 전체 글 수 · 가장 많이 쓰인 이모지 · 인기 카드 색상을 통계로 보여줍니다.

## 1. 설치 및 실행

```bash
npm install
npm run dev
```

개발 서버 실행 후 `http://localhost:5173` 에서 확인합니다.

## 2. 환경 변수 설정

루트 경로에 `.env.local` 파일을 만들고 아래 값을 채워주세요. (Supabase 프로젝트 대시보드 → Settings → API에서 확인)

```
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=여기에_anon_public_키
```

## 3. Supabase 테이블 준비

Supabase 대시보드 → SQL Editor에서 `supabase_setup.sql` 파일의 내용을 그대로 실행하면, `guestbook_posts` 테이블과 RLS 정책(누구나 읽기/쓰기 가능)이 생성됩니다.

| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | uuid | 자동 생성되는 고유 ID |
| name | text | 작성자 이름 (기본값: 익명) |
| message | text | 메시지 내용 (필수) |
| emoji | text | 선택한 이모지 |
| color | text | 카드 색상 테마 |
| created_at | timestamptz | 작성 시각 (자동 생성) |

## 4. 주요 기능

- **방명록 조회**: Supabase에서 전체 글을 최신순으로 불러와 카드 형태로 표시
- **방명록 작성**: "+ 새 포스트잇 쓰기" 클릭 → 이름/메시지/이모지/색상 선택 후 등록
- **검색**: 이름 또는 메시지 내용으로 실시간 검색
- **색상 필터**: 보라/핑크/블루/그린/옐로우/오렌지 색상별로 필터링
- **통계**: 전체 글 수, 가장 많이 쓰인 이모지, 인기 카드 색상을 자동 계산
- **상태 안내**: 로딩 중 / 에러 / 빈 목록 상태를 사용자에게 안내

## 5. 빌드 및 배포

```bash
npm run build     # 프로덕션 빌드 (dist 폴더 생성)
npm run preview    # 빌드 결과물 로컬 미리보기
```

Vercel에 GitHub 저장소를 연결하고, Vercel 프로젝트 설정의 Environment Variables에 위 두 값을 동일하게 등록한 뒤 배포합니다.

## 6. 폴더 구조

```
src/
  components/      # PostCard, AddPostModal
  constants/       # 색상/이모지 옵션 목록
  hooks/           # useGuestbookPosts (조회/작성 로직)
  lib/             # Supabase 클라이언트
  types/           # GuestbookPost 등 타입 정의
  utils/           # 날짜 포맷, 통계 계산, 검색/필터 로직
```
