import { productImage } from '../../data/pageImages';

export function ProductDetails({ product }) {
  return (
    <>
      <h2>{product.name}</h2>
      {product.rating && <p className="shop-rating" aria-label={`Rated ${product.rating} out of 5`}>★★★★★</p>}
      <p className="shop-price">{product.oldPrice && <del>$ {product.oldPrice}</del>} $ {product.price}</p>
    </>
  );
}

const actions = [['flaticon-shoping-bag', 'Add to cart'], ['fal fa-random', 'Compare'], ['fal fa-heart', 'Add to wishlist']];

export default function ProductCard({ product, onAction }) {
  return (
    <article className="shop-card">
      <div className="shop-photo">
        {product.oldPrice && <span className="shop-badge">Sale</span>}
        <img src={productImage(product.image)} width="310" height="310" alt={product.name} />
        <div className="shop-actions">
          {actions.map(([icon, label]) => (
            <button type="button" key={label} aria-label={label} title={label} onClick={() => onAction(label)}><i className={icon} aria-hidden="true" /></button>
          ))}
        </div>
      </div>
      <ProductDetails product={product} />
      <button type="button" className="shop-button" onClick={() => onAction('Add to cart')}>Add to cart</button>
    </article>
  );
}
