export function formatCurrency(
  amount: number
) {
  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }
  ).format(amount);
}

export function truncateText(
  text: string,
  length = 100
) {
  if (
    text.length <= length
  ) {
    return text;
  }

  return (
    text.slice(
      0,
      length
    ) + "..."
  );
}