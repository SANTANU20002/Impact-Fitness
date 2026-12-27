import BmiSection from '../components/home/BmiSection';
import FeatureCardsSection from '../components/home/FeatureCardsSection';
import HeroSection from '../components/home/HeroSection';
import PricingSection from '../components/home/PricingSection';
import StatsSection from '../components/home/StatsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import TrainersHeadingSection from '../components/home/TrainersHeadingSection';
import WhyChooseUsHeadingSection from '../components/home/WhyChooseUsHeadingSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import WorkoutsSection from '../components/home/WorkoutsSection';

export default function Home() {
  return (
    <>
     
      <article id="home-content" className="page hentry">
       
        <div className="pxl-entry-content clearfix">
         
          <div data-layout-type="page" data-layout-id="home" className="page-layout home-page">
           
            <HeroSection />
           
            <FeatureCardsSection />
           
            <StatsSection />
           
            <WorkoutsSection />
           
            <WhyChooseUsHeadingSection />
           
            <WhyChooseUsSection />
           
            <BmiSection />
           
            <TrainersHeadingSection />
           
            <PricingSection />
           
            <TestimonialsSection />
           
          </div>
         
        </div>
       
      </article>
     
    </>
  );
}
