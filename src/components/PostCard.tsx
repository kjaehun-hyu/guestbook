import type { GuestbookPost } from '../types/guestbook';
import { formatPostDate } from '../utils/guestbookUtils';

interface PostCardProps {
  post: GuestbookPost;
}

function PostCard({ post }: PostCardProps) {
  return (
    <div className={`post-card post-card--${post.color}`}>
      <div className="post-card__header">
        <span className="post-card__emoji">{post.emoji}</span>
        <span className="post-card__name">{post.name}</span>
      </div>
      <p className="post-card__date">{formatPostDate(post.createdAt)}</p>
      <p className="post-card__message">{post.message}</p>
    </div>
  );
}

export default PostCard;
