import PageBanner from '../components/common/PageBanner';
import ShopCatalog from '../components/shop/ShopCatalog';

export default function Shop() {
  return (
    <div className="shop-page">
      <PageBanner title="Supliments" />
      <ShopCatalog />
    </div>
  );
}
