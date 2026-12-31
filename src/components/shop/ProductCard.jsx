import { PHONE, PHONE_LABEL, formatPrice } from '../../data/products';

export function ProductDetails({ product }) {
  return (
    <>
      <h2>{product.name}</h2>
      <p className="shop-price">{formatPrice(product.price)}</p>
    </>
  );
}

export default function ProductCard({ product }) {
  return (
    <article className="shop-card">
      <div>
      <div className="shop-photo">
        <img className="shop-product-image" src={product.image} alt={product.name} loading="lazy" />
      </div>
      <ProductDetails product={product} />
      </div>
      <a className="shop-button shop-contact" href={`tel:${PHONE}`} aria-label={`Contact to buy ${product.name}, call ${PHONE_LABEL}`}>Contact to buy</a>
    </article>
  );
}
