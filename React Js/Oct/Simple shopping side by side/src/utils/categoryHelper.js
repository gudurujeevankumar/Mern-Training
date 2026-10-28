export function getCategoryBadgeClass(category) {
  if (!category) return 'category-default';
  const cat = category.toLowerCase();
  if (cat.includes("men's")) return 'category-men';
  if (cat.includes("women's")) return 'category-women';
  if (cat.includes('jewelery')) return 'category-jewelery';
  if (cat.includes('electronic')) return 'category-electronics';
  return 'category-default';
}

export function formatPrice(price) {
  if (typeof price !== 'number') return '$0.00';
  return `$${price.toFixed(2)}`;
}
