export function formatPrice(price: number): string {
  if (price === 0) return 'Price on Request';
  
  if (price >= 10000000) {
    const crValue = price / 10000000;
    return `₹${crValue % 1 === 0 ? crValue : crValue.toFixed(2)} Cr`;
  }
  
  if (price >= 100000) {
    const lakhValue = price / 100000;
    return `₹${lakhValue % 1 === 0 ? lakhValue : lakhValue.toFixed(2)} Lakh`;
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatArea(area: number): string {
  return `${area.toLocaleString('en-IN')} Sq. Ft.`;
}

export function formatDate(dateString: string | Date): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
