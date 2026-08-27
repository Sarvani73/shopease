// Formats a number as Indian Rupees, e.g. 4999 -> "₹4,999"
export function formatPrice(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

// Marketplaces relevant to each product category. Amazon and Flipkart are
// general marketplaces that carry almost everything, so they're included
// as a fallback for any category not explicitly listed below.
const CATEGORY_SITES = {
  Electronics: ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital', 'Vijay Sales'],
  Clothing: ['Myntra', 'Amazon', 'Flipkart', 'Meesho', 'Ajio', 'Snapdeal'],
  'Home & Kitchen': ['Amazon', 'Flipkart', 'Pepperfry', 'JioMart'],
  Stationery: ['Amazon', 'Flipkart', 'Meesho'],
  Fitness: ['Amazon', 'Flipkart', 'Decathlon'],
};

const SITE_URL_BUILDERS = {
  Amazon: (q) => `https://www.amazon.in/s?k=${q}`,
  Flipkart: (q) => `https://www.flipkart.com/search?q=${q}`,
  Myntra: (q) => `https://www.myntra.com/searchresult?searchQuery=${q}`,
  Meesho: (q) => `https://www.meesho.com/search?q=${q}`,
  Ajio: (q) => `https://www.ajio.com/search/?text=${q}`,
  Croma: (q) => `https://www.croma.com/searchB?q=${q}`,
  'Reliance Digital': (q) => `https://www.reliancedigital.in/search?q=${q}`,
  'Vijay Sales': (q) => `https://www.vijaysales.com/search/${q}`,
  Pepperfry: (q) => `https://www.pepperfry.com/site_product/search?q=${q}`,
  Decathlon: (q) => `https://www.decathlon.in/search?q=${q}`,
  Snapdeal: (q) => `https://www.snapdeal.com/search?keyword=${q}`,
  JioMart: (q) => `https://www.jiomart.com/search/${q}`,
};

// Builds search URLs for comparing this product on marketplaces relevant to its category
export function getMarketplaceLinks(productName, category) {
  const query = encodeURIComponent(productName);
  const sites = CATEGORY_SITES[category] || ['Amazon', 'Flipkart'];
  return sites.map((name) => ({ name, url: SITE_URL_BUILDERS[name](query) }));
}