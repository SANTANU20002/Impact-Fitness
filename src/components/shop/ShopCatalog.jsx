import { useState } from 'react';
import { products } from '../../data/products';
import ProductCard from './ProductCard';
import ShopSidebar from './ShopSidebar';

const sorts = {
  menu_order: ['Default sorting'],
  popularity: ['Sort by popularity'],
  rating: ['Sort by average rating', (a, b) => (b.rating ?? 0) - (a.rating ?? 0)],
  date: ['Sort by latest', (a, b) => b.id - a.id],
  price: ['Sort by price: low to high', (a, b) => a.price - b.price],
  'price-desc': ['Sort by price: high to low', (a, b) => b.price - a.price],
};

export default function ShopCatalog() {
  const [sort, setSort] = useState('menu_order');
  const [query, setQuery] = useState('');
  const [range, setRange] = useState(null);
  const [notice, setNotice] = useState('');

  const found = products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase())
    && (!range || (p.price >= range[0] && p.price <= range[1])));
  const compare = sorts[sort][1];
  const shown = compare ? [...found].sort(compare) : found;
  // Cart, compare and wishlist were WooCommerce features; connect a store API here
  const onAction = (label) => setNotice(`“${label}” isn’t available yet: online ordering is not connected.`);

  return (
    <section className="shop-container shop-layout">
      <div>
        <div className="shop-toolbar">
          <p>{query || range ? `${shown.length} result${shown.length === 1 ? '' : 's'}` : 'Showing 1–9 of 10 results'}</p>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            {Object.entries(sorts).map(([value, [label]]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <div className="shop-grid">
          {shown.map((product) => <ProductCard key={product.id} product={product} onAction={onAction} />)}
        </div>
        {!shown.length && <p>No products were found matching your selection.</p>}
        <nav className="shop-pages" aria-label="Pagination">
          <span aria-current="page">1</span><span aria-disabled="true">2</span><span aria-disabled="true">→</span>
        </nav>
      </div>
      <ShopSidebar onSearch={setQuery} onPrice={setRange} />
      <p className="shop-notice" role="status">{notice}</p>
    </section>
  );
}
