const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const RUPEE_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatIndianCapital(amount) {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return '—';
  }
  if (amount >= 1e7) {
    return `₹${(amount / 1e7).toFixed(2)} Cr`;
  }
  if (amount >= 1e5) {
    return `₹${(amount / 1e5).toFixed(2)} L`;
  }
  return RUPEE_FORMATTER.format(amount);
}

export function formatExactRupees(amount) {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return 'Not available';
  }
  return RUPEE_FORMATTER.format(amount);
}

export function formatIncorporatedDate(dateStr) {
  if (!dateStr) return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return dateStr;

  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MONTHS[monthIndex];

  if (!month) return dateStr;
  return `${day} ${month} ${year}`;
}

export function getStatusVariant(status) {
  const normalized = String(status || '').toLowerCase().trim();
  if (normalized === 'active') return 'active';
  if (normalized === 'amalgamated') return 'amalgamated';
  if (normalized === 'under liquidation') return 'liquidation';
  if (normalized === 'strike off') return 'strikeoff';
  return 'neutral';
}

export function getMatchBadgeLabel(matchType) {
  switch (matchType) {
    case 'old_name':
      return 'Matched former name';
    case 'fuzzy_old_name':
      return 'Similar former name';
    case 'fuzzy_name':
      return 'Similar name';
    case 'exact_identifier':
      return 'Exact CIN match';
    default:
      return null;
  }
}
