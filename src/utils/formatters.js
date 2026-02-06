export function formatCurrency(amount) {
  return `Rs. ${Number(amount).toFixed(2)}`;
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
