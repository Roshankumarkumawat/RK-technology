function normalize(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function catalogMatcher(query) {
  const words = normalize(query).split(' ').filter(Boolean);
  return (...fields) => {
    const text = normalize(fields.flat().join(' '));
    return words.every((word) => text.includes(word));
  };
}
