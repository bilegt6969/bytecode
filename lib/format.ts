/** "≈ 3 цаг 20 мин" style durations. Inputs are estimates; callers label them with ≈. */
export function formatMinutes(total: number): string {
  if (total < 60) return `${total} мин`
  // Round to 5 minutes before splitting, so 119 becomes "2 цаг", not "1 цаг 60 мин".
  const rounded = Math.round(total / 5) * 5
  const hours = Math.floor(rounded / 60)
  const minutes = rounded % 60
  return minutes ? `${hours} цаг ${minutes} мин` : `${hours} цаг`
}
