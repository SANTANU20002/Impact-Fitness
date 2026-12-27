import PageBanner from '../components/common/PageBanner';
import PricingSection from '../components/home/PricingSection';
import PageCta from "../components/common/PageCta";

export default function Membership() {
  return (
    <div className="membership-page">
      <PageBanner title="Membership" />
      {/* home-page applies the Home styling to the pricing section */}
      <div className="page-layout home-page">
        <PricingSection />
      </div>

      < PageCta />
    </div>
  );
}
