import { useState } from 'react';
import { COLOR_OPTIONS, EMOJI_OPTIONS } from '../constants/guestbookOptions';
import type { NewGuestbookPostInput } from '../types/guestbook';

interface AddPostModalProps {
  onClose: () => void;
  onSubmit: (input: NewGuestbookPostInput) => Promise<void>;
  isSubmitting: boolean;
}

const NAME_MAX_LENGTH = 15;
const MESSAGE_MAX_LENGTH = 120;

function AddPostModal({ onClose, onSubmit, isSubmitting }: AddPostModalProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [emoji, setEmoji] = useState(EMOJI_OPTIONS[0]);
  const [color, setColor] = useState<string>(COLOR_OPTIONS[0].value);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit() {
    if (message.trim() === '') {
      setErrorMessage('메시지를 입력해주세요.');
      return;
    }

    setErrorMessage(null);

    try {
      await onSubmit({ name, message, emoji, color });
      onClose();
    } catch (error) {
      const text = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
      setErrorMessage(text);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* 모달 내부 클릭 시 닫히지 않도록 이벤트 전파를 막아줌 */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-box__title-row">
          <h2>🐾 한 줄 방명록 남기기</h2>
          <button className="modal-box__close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>
        <p className="modal-box__subtitle">소중하고 따뜻한 메시지를 자유롭게 남겨보세요.</p>

        <label className="modal-field-label">닉네임/이름</label>
        <input
          className="modal-input"
          type="text"
          maxLength={NAME_MAX_LENGTH}
          placeholder={`이름을 알려주세요 (최대 ${NAME_MAX_LENGTH}자)`}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="modal-field-label">메시지</label>
        <textarea
          className="modal-textarea"
          maxLength={MESSAGE_MAX_LENGTH}
          placeholder={`남기고 싶은 따뜻한 말을 적어주세요 (최대 ${MESSAGE_MAX_LENGTH}자)`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <p className="modal-char-count">
          {message.length} / {MESSAGE_MAX_LENGTH}자
        </p>

        <label className="modal-field-label">이모지 선택</label>
        <div className="emoji-grid">
          {EMOJI_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`emoji-option ${emoji === option ? 'emoji-option--active' : ''}`}
              onClick={() => setEmoji(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <label className="modal-field-label">카드 컬러 테마</label>
        <div className="color-swatch-row">
          {COLOR_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-label={option.label}
              className={`color-swatch color-swatch--${option.value} ${
                color === option.value ? 'color-swatch--active' : ''
              }`}
              onClick={() => setColor(option.value)}
            />
          ))}
        </div>

        {errorMessage && <p className="modal-error">{errorMessage}</p>}

        <div className="modal-actions">
          <button className="modal-btn modal-btn--cancel" onClick={onClose}>
            취소
          </button>
          <button
            className="modal-btn modal-btn--submit"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? '올리는 중...' : '📨 방명록 올리기'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddPostModal;
