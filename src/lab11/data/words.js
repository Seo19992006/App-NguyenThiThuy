// 30 hình ảnh mẫu. Ảnh lấy từ loremflickr theo từ khóa nên khớp với đáp án (cần internet).
// Độ khó theo độ dài đáp án: <=4 dễ, 5-6 trung bình, >=7 khó.
export const WORDS = [
  'cat', 'dog', 'fish', 'lion', 'bear', 'duck', 'frog', 'cow', 'pig', 'owl',
  'horse', 'tiger', 'zebra', 'panda', 'eagle', 'shark', 'train', 'flower', 'beach', 'house',
  'rabbit', 'monkey', 'giraffe', 'elephant', 'penguin', 'dolphin', 'butterfly', 'mountain', 'airplane', 'bicycle',
].map((w, i) => ({
  answer: w.toUpperCase(),
  image: `https://loremflickr.com/600/400/${w}?lock=${i + 1}`,
  level: w.length <= 4 ? 0 : w.length <= 6 ? 1 : 2,
}));
