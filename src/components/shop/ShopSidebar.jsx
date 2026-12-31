import { useState } from 'react';
import { products } from '../../data/products';
import { ProductDetails } from './ProductCard';

const MIN = 500;
const MAX = 5000;
const popular = [2, 1, 4].map((id) => products.find((p) => p.id === id));

const countBy = (key) => Object.entries(products.reduce((all, p) => ({ ...all, [p[key]]: (all[p[key]] ?? 0) + 1 }), {}))
  .map(([name, count]) => `${name} (${count})`);

function List({ title, items }) {
  return (
    <div className="shop-widget">
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

export default function ShopSidebar({ onSearch, onPrice }) {
  const [range, setRange] = useState([MIN, MAX]);
  const move = (index, value) => setRange((old) => (index ? [old[0], Math.max(value, old[0])] : [Math.min(value, old[1]), old[1]]));
  return (
    <aside className="shop-sidebar">
      <form className="shop-widget shop-search" role="search" onSubmit={(e) => { e.preventDefault(); onSearch(e.target.elements.query.value); }}>
        <input name="query" type="search" placeholder="Search products…" aria-label="Search for" />
        <button type="submit">Search</button>
      </form>
      <List title="Categories" items={countBy('category')} />
      <form className="shop-widget" onSubmit={(e) => { e.preventDefault(); onPrice(range); }}>
        <h3>Price filter</h3>
        {['Min price', 'Max price'].map((label, i) => <input key={label} type="range" min={MIN} max={MAX} step="1" value={range[i]} aria-label={label} onChange={(e) => move(i, Number(e.target.value))} />)}
        <p>Price: ₹{range[0]} to ₹{range[1]}</p>
        <button type="submit" className="shop-button">Filter</button>
      </form>
      <List title="Brands" items={countBy('brand')} />
      <div className="shop-widget">
        <h3>Popular products</h3>
        {popular.map((product) => (
          <div className="shop-popular" key={product.id}>
            <img src={product.image} width="90" height="90" alt="" style={{ objectFit: 'cover' }} />
            <div><ProductDetails product={product} /></div>
          </div>
        ))}
      </div>
    </aside>
  );
}
