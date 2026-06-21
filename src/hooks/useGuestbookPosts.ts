import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type {
  GuestbookPost,
  GuestbookPostRow,
  NewGuestbookPostInput,
} from '../types/guestbook';
import { mapRowToPost } from '../types/guestbook';

interface UseGuestbookPostsResult {
  posts: GuestbookPost[];
  isLoading: boolean;
  errorMessage: string | null;
  addPost: (input: NewGuestbookPostInput) => Promise<void>;
  isSubmitting: boolean;
}

// 컴포넌트/훅 바깥에 둔 순수 함수: guestbook_posts 테이블에서 전체 목록을 가져옴
async function fetchAllPosts(): Promise<GuestbookPost[]> {
  const { data, error } = await supabase
    .from('guestbook_posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`방명록을 불러오지 못했습니다: ${error.message}`);
  }

  const rows = (data ?? []) as GuestbookPostRow[];
  return rows.map(mapRowToPost);
}

export function useGuestbookPosts(): UseGuestbookPostsResult {
  const [posts, setPosts] = useState<GuestbookPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 마운트 시 한 번 목록을 불러옴
  useEffect(() => {
    let isCancelled = false;

    async function loadPosts() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const result = await fetchAllPosts();
        if (!isCancelled) setPosts(result);
      } catch (error) {
        if (!isCancelled) {
          const text = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
          setErrorMessage(text);
        }
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    loadPosts();

    return () => {
      isCancelled = true;
    };
  }, []);

  // 새 글 추가 후, 목록을 다시 불러와 화면을 최신 상태로 갱신함
  const refetch = useCallback(async () => {
    try {
      const result = await fetchAllPosts();
      setPosts(result);
    } catch (error) {
      const text = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
      setErrorMessage(text);
    }
  }, []);

  const addPost = useCallback(
    async (input: NewGuestbookPostInput) => {
      setIsSubmitting(true);

      const { error } = await supabase.from('guestbook_posts').insert({
        name: input.name.trim() === '' ? '익명' : input.name.trim(),
        message: input.message.trim(),
        emoji: input.emoji,
        color: input.color,
      });

      setIsSubmitting(false);

      if (error) {
        throw new Error(`추가에 실패했습니다: ${error.message}`);
      }

      await refetch();
    },
    [refetch]
  );

  return { posts, isLoading, errorMessage, addPost, isSubmitting };
}
