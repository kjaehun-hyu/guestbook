import { useState } from 'react';
import PostCard from './components/PostCard';
import AddPostModal from './components/AddPostModal';
import { useGuestbookPosts } from './hooks/useGuestbookPosts';
import { COLOR_OPTIONS } from './constants/guestbookOptions';
import { calculateStats, filterPosts } from './utils/guestbookUtils';
import './App.css';

function App() {
  const { posts, isLoading, errorMessage, addPost, isSubmitting } = useGuestbookPosts();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = calculateStats(posts);
  const visiblePosts = filterPosts(posts, searchTerm, activeColor);

  return (
    <div className="app">
      {/* 헤더 영역 */}
      <header className="header-card">
        <div className="header-card__icon">🦁</div>
        <div>
          <h1>Likelion Vacation Guestbook</h1>
          <p className="header-card__subtitle">실시간 방명록 보드</p>
        </div>
      </header>

      {/* 통계 영역 */}
      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-card__label">전체 방명록 수</p>
          <p className="stat-card__value">{stats.totalCount}개</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">가장 많이 쓰인 이모지</p>
          <p className="stat-card__value">{stats.mostUsedEmoji}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">인기 포스트잇 컬러</p>
          <p className="stat-card__value">{stats.mostPopularColorLabel}</p>
        </div>
      </div>

      {/* 검색/필터 영역 */}
      <div className="toolbar">
        <input
          className="toolbar__search"
          type="text"
          placeholder="방명록 이름 또는 내용 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="toolbar__filters">
          <button
            className={`filter-btn ${activeColor === null ? 'filter-btn--active' : ''}`}
            onClick={() => setActiveColor(null)}
          >
            전체
          </button>
          {COLOR_OPTIONS.map((option) => (
            <button
              key={option.value}
              className={`filter-btn ${activeColor === option.value ? 'filter-btn--active' : ''}`}
              onClick={() => setActiveColor(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button className="write-btn" onClick={() => setIsModalOpen(true)}>
          + 새 포스트잇 쓰기
        </button>
      </div>

      {/* 상태별 화면: 로딩 / 에러 / 빈 상태 / 카드 목록 */}
      {isLoading && <p className="status-message">방명록을 불러오는 중...</p>}

      {!isLoading && errorMessage && <p className="status-message status-message--error">{errorMessage}</p>}

      {!isLoading && !errorMessage && visiblePosts.length === 0 && (
        <p className="status-message">표시할 방명록이 없습니다. (검색/필터 조건을 확인해주세요)</p>
      )}

      {!isLoading && !errorMessage && visiblePosts.length > 0 && (
        <div className="post-grid">
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {isModalOpen && (
        <AddPostModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={addPost}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}

export default App;
