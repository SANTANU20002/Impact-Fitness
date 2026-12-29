// layout="grid" shows the same cards in a static grid; the default is the carousel.
import BodyTransformation from "../../../public/assets/images/services/Body-Transformation-Programs.png";
import CardioTraining from "../../../public/assets/images/services/Cardio-Training.png";
import CrossFit from "../../../public/assets/images/services/CrossFit.png";
import DietNutrition from "../../../public/assets/images/services/Diet-Nutrition-Guidance.png";
import FunctionalTraining from "../../../public/assets/images/services/Functional-Training.png";
import PersonalTraining from "../../../public/assets/images/services/Personal-Training.png";
import StrengthTraining from "../../../public/assets/images/services/Strength-Training.png";
import SupplementGuidance from "../../../public/assets/images/services/Supplement-Guidance.png";
import WeightGain from "../../../public/assets/images/services/Weight-Gain.png";
import WeightLoss from "../../../public/assets/images/services/Weight-Loss.png";
import WeightTraining from "../../../public/assets/images/services/Weight-Training.png";

// Cards are shown and numbered in this order.
const featureCards = [
  { title: "Weight Training", image: WeightTraining },
  { title: "Personal Training", image: PersonalTraining },
  { title: "Cardio Training", image: CardioTraining },
  { title: "Strength Training", image: StrengthTraining },
  { title: "Functional Training", image: FunctionalTraining },
  { title: "CrossFit Programs", image: CrossFit },
  { title: "Body Sculpting", image: BodyTransformation },
  { title: "Weight Loss Programs", image: WeightLoss },
  { title: "Weight Gain Programs", image: WeightGain },
  { title: "Diet Guidance", image: DietNutrition },
  { title: "Supplement Guidance", image: SupplementGuidance },
];

export default function FeatureCardsSection({ layout = 'carousel' }) {
  const isGrid = layout === 'grid';

  return (
    <>
      <section className="content-section layout-top-section block block-feature-cards-row-1 layout-section-stretched layout-section-full_width layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-full-content-with-space-none pxl-section-smoke_particles-no pxl-bg-color-none pxl-section-overlay-none pxl-column-overflow-hidden-no" data-id="feature-cards-row-1" data-element_type="section" data-e-type="section" id="service" data-settings={"{\"stretch_section\":\"section-stretched\"}"}>
        {" "}
        <div className="section-container layout-column-gap-no ">
          {" "}
          <div className="content-column layout-col-100 layout-top-column block block-feature-cards-column-1 pxl-column-none pxl-section-offset-none" data-id="feature-cards-column-1" data-element_type="column" data-e-type="column">
            {" "}
            <div className="layout-widget-wrap block-populated">
              {" "}
              <div className="block block-feature-cards-post-carousel-1 post-layout-service-1 layout-widget layout-widget-pxl_post_carousel" data-id="feature-cards-post-carousel-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_post_carousel.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className={isGrid ? "pxl-service-carousel pxl-service-carousel1 feature-cards-grid" : "pxl-swiper-sliders pxl-service-carousel pxl-service-carousel1 pxl-swiper-boxshadow "} data-cursor-drap={isGrid ? undefined : "DRAG"}>
                    {" "}
                    <div className={isGrid ? undefined : "pxl-carousel-inner"}>
                      {" "}
                      <div className={isGrid ? undefined : "pxl-swiper-container"} dir="ltr" data-settings={isGrid ? undefined : "{\"slide_direction\":\"horizontal\",\"slide_percolumn\":\"1\",\"slide_percolumnfill\":\"1\",\"slide_mode\":\"slide\",\"slides_to_show\":\"3\",\"slides_to_show_xxl\":\"3\",\"slides_to_show_lg\":\"2\",\"slides_to_show_md\":\"2\",\"slides_to_show_sm\":\"2\",\"slides_to_show_xs\":\"1\",\"slides_to_scroll\":\"1\",\"slides_gutter\":30,\"arrow\":\"false\",\"pagination\":\"false\",\"pagination_type\":\"bullets\",\"autoplay\":\"false\",\"pause_on_hover\":\"true\",\"pause_on_interaction\":\"true\",\"delay\":5000,\"loop\":\"true\",\"speed\":500}"}>
                        {" "}
                        <div className={isGrid ? "feature-cards-grid-list" : "pxl-swiper-wrapper"}>
                          {" "}
                          {featureCards.map(({ title, image }, index) => (
                            <div className="pxl-swiper-slide" key={title}>
                              {" "}
                              <div className="pxl-item--inner ">
                                {" "}
                                <div className="pxl-item--featured">
                                  {" "}
                                  <a>
                                    {" "}
                                    {/* image.src covers Next.js imports; Vite/CRA imports are already strings */}
                                    <img loading="lazy" decoding="async" alt={`service${index + 1}`} className="" height="340" src={image.src ?? image} title={`service${index + 1}`} width="598" />
                                    {" "}
                                  </a>
                                </div>
                                {" "}
                                <div className="pxl-item--holder">
                                  {" "}
                                  <h4 className="pxl-item--title">
                                    {" "}
                                    <a>
                                      {title}
                                    </a>
                                  </h4>
                                  {" "}
                                  <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                    <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                      {` ${String(index + 1).padStart(2, "0")} `}
                                    </text>
                                  </svg>
                                </div>
                                {" "}
                              </div>
                              {" "}
                            </div>
                          ))}
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
    </>
  );
}