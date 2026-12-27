import { useState } from 'react';
import { productImage } from '../../data/pageImages';
import { products } from '../../data/products';
import { ProductDetails } from './ProductCard';

// Archive links need the store backend, so these are listed without links
const categories = ['Accessories', 'Fashion', 'Fitness', 'Indoor', 'Outdoor', 'Weight loss', 'Yoga'];
const types = ['Deadlift (3)', 'Fitness (3)'];
const brands = ['Adidas (3)', 'Chevron (3)', 'Crossfit (3)', 'GYM Sans (3)', 'Powerpack (3)', 'Walmart (3)'];
const popular = [2423, 2401, 2400].map((id) => products.find((p) => p.id === id));

function List({ title, items }) {
  return (
    <div className="shop-widget">
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

export default function ShopSidebar({ onSearch, onPrice }) {
  const [range, setRange] = useState([10, 330]);
  const move = (index, value) => setRange((old) => (index ? [old[0], Math.max(value, old[0])] : [Math.min(value, old[1]), old[1]]));
  return (
    <aside className="shop-sidebar">
      <form className="shop-widget shop-search" role="search" onSubmit={(e) => { e.preventDefault(); onSearch(e.target.elements.query.value); }}>
        <input name="query" type="search" placeholder="Search products…" aria-label="Search for" />
        <button type="submit">Search</button>
      </form>
      <List title="Categories" items={categories} />
      <form className="shop-widget" onSubmit={(e) => { e.preventDefault(); onPrice(range); }}>
        <h3>Price filter</h3>
        {['Min price', 'Max price'].map((label, i) => <input key={label} type="range" min="10" max="330" step="10" value={range[i]} aria-label={label} onChange={(e) => move(i, Number(e.target.value))} />)}
        <p>Price: ${range[0]} — ${range[1]}</p>
        <button type="submit" className="shop-button">Filter</button>
      </form>
      <List title="Filter by type" items={types} />
      <List title="Filter by brand" items={brands} />
      <div className="shop-widget">
        <h3>Popular product</h3>
        {popular.map((product) => (
          <div className="shop-popular" key={product.id}>
            <img src={productImage(product.image)} width="90" height="90" alt="" />
            <div><ProductDetails product={product} /></div>
          </div>
        ))}
      </div>
    </aside>
  );
}
