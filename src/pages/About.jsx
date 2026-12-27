import AboutBanner from '../components/about/AboutBanner';
import AboutIntro from '../components/about/AboutIntro';
import AboutFeatures from '../components/about/AboutFeatures';
import TrainersHeadingSection from '../components/home/TrainersHeadingSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import PageCta from "../components/common/PageCta";
import { Margin } from '@mui/icons-material';

export default function About() {
  return (
    <>
      <div className="about-page">
        <AboutBanner />
        <AboutIntro />
        <AboutFeatures />
      </div>
      <div className="page-layout home-page" style={{ margin: "100px 0" }}>
        <TrainersHeadingSection />
        <TestimonialsSection />
      </div>
      < PageCta />
    </>
  );
}
