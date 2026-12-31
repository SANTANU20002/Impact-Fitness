import { useState } from 'react';
import { PHONE, PHONE_LABEL, products } from '../../data/products';
import ProductCard from './ProductCard';
import ShopSidebar from './ShopSidebar';

const sorts = {
  menu_order: ['Default sorting'],
  price: ['Sort by price: low to high', (a, b) => a.price - b.price],
  'price-desc': ['Sort by price: high to low', (a, b) => b.price - a.price],
};

export default function ShopCatalog() {
  const [sort, setSort] = useState('menu_order');
  const [query, setQuery] = useState('');
  const [range, setRange] = useState(null);

  const search = query.trim().toLowerCase();
  const found = products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(search)
    && (!range || (p.price >= range[0] && p.price <= range[1])));
  const compare = sorts[sort][1];
  const shown = compare ? [...found].sort(compare) : found;

  return (
    <section className="shop-container shop-layout">
      <div>
        <div className="shop-toolbar">
          <p>Showing {shown.length} of {products.length} products</p>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            {Object.entries(sorts).map(([value, [label]]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <div className="shop-grid">
          {shown.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        {!shown.length && <p>No products match your search or price range.</p>}
        <p style={{paddingTop: "20px"}} >To order, call <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>.</p>
      </div>
      <ShopSidebar onSearch={setQuery} onPrice={setRange} />
    </section>
  );
}
