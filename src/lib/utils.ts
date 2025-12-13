export function formatDate(d?: Date) {
  return (d ?? new Date()).toLocaleString();
}
