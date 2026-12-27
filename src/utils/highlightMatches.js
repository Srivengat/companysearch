export function splitHighlightSegments(text, query) {
  const source = String(text || '');
  const trimmed = String(query || '').trim();

  if (!source || !trimmed) {
    return [{ text: source, matched: false }];
  }

  const lowerSource = source.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const index = lowerSource.indexOf(lowerQuery);

  if (index === -1) {
    return [{ text: source, matched: false }];
  }

  const segments = [];
  let cursor = 0;
  let matchIndex = index;

  while (matchIndex !== -1) {
    if (matchIndex > cursor) {
      segments.push({
        text: source.slice(cursor, matchIndex),
        matched: false,
      });
    }
    segments.push({
      text: source.slice(matchIndex, matchIndex + lowerQuery.length),
      matched: true,
    });
    cursor = matchIndex + lowerQuery.length;
    matchIndex = lowerSource.indexOf(lowerQuery, cursor);
  }

  if (cursor < source.length) {
    segments.push({ text: source.slice(cursor), matched: false });
  }

  return segments;
}
