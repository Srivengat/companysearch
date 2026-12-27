import { splitHighlightSegments } from '../../utils/highlightMatches.js';

export default function HighlightedText({ text, query }) {
  const segments = splitHighlightSegments(text, query);

  return segments.map((segment, index) =>
    segment.matched ? (
      <mark key={`${index}-${segment.text}`}>{segment.text}</mark>
    ) : (
      <span key={`${index}-${segment.text}`}>{segment.text}</span>
    )
  );
}
