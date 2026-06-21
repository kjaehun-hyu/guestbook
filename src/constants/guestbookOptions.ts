// 포스트잇 색상 테마 목록 (값은 DB에 저장되는 값, 라벨은 화면에 보이는 한글)
export const COLOR_OPTIONS = [
  { value: 'purple', label: '보라' },
  { value: 'pink', label: '핑크' },
  { value: 'blue', label: '블루' },
  { value: 'green', label: '그린' },
  { value: 'yellow', label: '옐로우' },
  { value: 'orange', label: '오렌지' },
] as const;

export function getColorLabel(value: string): string {
  const found = COLOR_OPTIONS.find((c) => c.value === value);
  return found ? found.label : value;
}

// 새 포스트잇 작성 모달에서 고를 수 있는 이모지 목록
export const EMOJI_OPTIONS = [
  '✨', '💖', '🍀', '🚀', '🦖', '🍕',
  '🧸', '🎉', '🔥', '🐱', '🌈', '💡',
];
