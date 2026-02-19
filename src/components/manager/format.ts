const deNumberFormatter = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 0,
});

export function formatDeNumber(value: number) {
  return deNumberFormatter.format(value);
}

export function formatDeCurrencyLike(value: number) {
  return `$${formatDeNumber(value)}`;
}
