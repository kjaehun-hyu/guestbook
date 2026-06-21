import type { GuestbookPost } from "../types/guestbook";

export const mockPosts: GuestBookPost[] = [
    {
        id : 1,
        name : '김씨',
        message : '안녕',
        emoji : '💡',
        color : 'yellow',
        createdAt : '2025-06-02T16:43:00',
    },

    {
        id : 2,
        name : '이씨',
        message : '안녕하세요',
        emoji : '✨',
        color : 'blue',
        createdAt : '2025-06-02T12:53:00',
    },

     {
        id : 3,
        name : '박씨',
        message : 'Hi',
        emoji : '💖',
        color : 'green',
        createdAt : '2025-06-02T12:33:00',
    },
];