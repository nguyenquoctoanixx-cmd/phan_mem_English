// Gộp từ vựng của mọi trình độ (chạy sau vocab.js và các file vocab-*.js)
const VOCAB = Object.entries(VOCAB_RAW).flatMap(([level, rows]) =>
  rows.map(([word, ipa, type, vi, example, topic]) => ({
    // id theo từ (không theo thứ tự) để thêm từ mới không làm lệch tiến độ đã lưu
    id: `${level.toLowerCase()}:${word}`, level, word, ipa, type, vi, example, topic,
  })));
