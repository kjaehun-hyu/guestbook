import type { GuestbookPost } from '../types/guestbook';
import { getColorLabel } from '../constants/guestbookOptions';

// "2025-06-02T16:43:00" 같은 문자열을 "6월 2일 오후 4시 43분" 형태로 바꿔줌
export function formatPostDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString('ko-KR', {
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

// 배열 안에서 가장 많이 등장한 값을 찾는 함수 (이모지/색상 통계에 공통으로 사용)
function findMostFrequent(values: string[]): string | null {
  if (values.length === 0) return null;

  const countMap: Record<string, number> = {};
  for (const value of values) {
    countMap[value] = (countMap[value] ?? 0) + 1;
  }

  let mostFrequent = values[0];
  let maxCount = 0;
  for (const [value, count] of Object.entries(countMap)) {
    if (count > maxCount) {
      maxCount = count;
      mostFrequent = value;
    }
  }
  return mostFrequent;
}

export interface GuestbookStats {
  totalCount: number;
  mostUsedEmoji: string;
  mostPopularColorLabel: string;
}

// 방명록 전체 데이터를 받아서, 통계 카드 3개에 보여줄 값을 계산해주는 함수
export function calculateStats(posts: GuestbookPost[]): GuestbookStats {
  const emoji = findMostFrequent(posts.map((p) => p.emoji));
  const color = findMostFrequent(posts.map((p) => p.color));

  return {
    totalCount: posts.length,
    mostUsedEmoji: emoji ?? '-',
    mostPopularColorLabel: color ? getColorLabel(color) : '-',
  };
}

// 검색어 + 색상 필터를 동시에 적용해서 보여줄 목록만 걸러내는 함수
export function filterPosts(
  posts: GuestbookPost[],
  searchTerm: string,
  activeColor: string | null
): GuestbookPost[] {
  const keyword = searchTerm.trim().toLowerCase();

  return posts.filter((post) => {
    const matchesColor = activeColor === null || post.color === activeColor;
    const matchesKeyword =
      keyword === '' ||
      post.name.toLowerCase().includes(keyword) ||
      post.message.toLowerCase().includes(keyword);
    return matchesColor && matchesKeyword;
  });
}
