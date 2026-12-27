import PageBanner from '../components/common/PageBanner';
import FeatureCardsSection from '../components/home/FeatureCardsSection';
import PageCta from "../components/common/PageCta";

export default function Services() {
  return (
    <>
      <div className="services-page">
        <PageBanner title="Services" />
      </div>
      {/* home-page applies the Home card styling; keep the cards outside .services-page */}
      <div className="page-layout home-page services-feature-cards">
        <FeatureCardsSection layout="grid" />
      </div>
    < PageCta />
    </>
  );
}
