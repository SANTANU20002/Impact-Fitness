
// layout="grid" shows the same cards in a static grid; the default is the carousel.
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
                          <div className="pxl-swiper-slide">
                            {" "}
                            <div className="pxl-item--inner ">
                              {" "}
                              <div className="pxl-item--featured">
                                {" "}
                                <a href="#">
                                  {" "}
                                  <img loading="lazy" decoding="async" alt="service1" className="" height="340" src="/assets/images/sections/group-squat-training.webp" title="service1" width="598" />
                                  {" "}
                                </a>
                              </div>
                              {" "}
                              <div className="pxl-item--holder">
                                {" "}
                                <h4 className="pxl-item--title">
                                  {" "}
                                  <a href="#">
                                    group workout
                                  </a>
                                </h4>
                                {" "}
                                <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                  <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                    {" 01 "}
                                  </text>
                                </svg>
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className="pxl-swiper-slide">
                            {" "}
                            <div className="pxl-item--inner ">
                              {" "}
                              <div className="pxl-item--featured">
                                {" "}
                                <a href="#">
                                  {" "}
                                  <img loading="lazy" decoding="async" alt="service2" className="" height="340" src="/assets/images/sections/rowing-machine-training.webp" title="service2" width="598" />
                                  {" "}
                                </a>
                              </div>
                              {" "}
                              <div className="pxl-item--holder">
                                {" "}
                                <h4 className="pxl-item--title">
                                  {" "}
                                  <a href="#">
                                    Personal Training
                                  </a>
                                </h4>
                                {" "}
                                <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                  <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                    {" 02 "}
                                  </text>
                                </svg>
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className="pxl-swiper-slide">
                            {" "}
                            <div className="pxl-item--inner ">
                              {" "}
                              <div className="pxl-item--featured">
                                {" "}
                                <a href="#">
                                  {" "}
                                  <img loading="lazy" decoding="async" alt="service3" className="" height="340" src="/assets/images/sections/overhead-barbell-press.webp" title="service3" width="598" />
                                  {" "}
                                </a>
                              </div>
                              {" "}
                              <div className="pxl-item--holder">
                                {" "}
                                <h4 className="pxl-item--title">
                                  {" "}
                                  <a href="#">
                                    Muscle Building
                                  </a>
                                </h4>
                                {" "}
                                <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                  <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                    {" 03 "}
                                  </text>
                                </svg>
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className="pxl-swiper-slide">
                            {" "}
                            <div className="pxl-item--inner ">
                              {" "}
                              <div className="pxl-item--featured">
                                {" "}
                                <a href="#">
                                  {" "}
                                  <img loading="lazy" decoding="async" alt="service4" className="" height="340" src="/assets/images/sections/ab-crunch-workout.webp" title="service4" width="598" />
                                  {" "}
                                </a>
                              </div>
                              {" "}
                              <div className="pxl-item--holder">
                                {" "}
                                <h4 className="pxl-item--title">
                                  {" "}
                                  <a href="#">
                                    DIGITAL COACHING
                                  </a>
                                </h4>
                                {" "}
                                <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                  <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                    {" 04 "}
                                  </text>
                                </svg>
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className="pxl-swiper-slide">
                            {" "}
                            <div className="pxl-item--inner ">
                              {" "}
                              <div className="pxl-item--featured">
                                {" "}
                                <a href="#">
                                  {" "}
                                  <img loading="lazy" decoding="async" alt="service5" className="" height="340" src="/assets/images/sections/spotted-bench-press.webp" title="service5" width="598" />
                                  {" "}
                                </a>
                              </div>
                              {" "}
                              <div className="pxl-item--holder">
                                {" "}
                                <h4 className="pxl-item--title">
                                  {" "}
                                  <a href="#">
                                    {"PERSONAL TRAINING"}
                                  </a>
                                </h4>
                                {" "}
                                <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                  <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                    {" 05 "}
                                  </text>
                                </svg>
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className="pxl-swiper-slide">
                            {" "}
                            <div className="pxl-item--inner ">
                              {" "}
                              <div className="pxl-item--featured">
                                {" "}
                                <a href="#">
                                  {" "}
                                  <img loading="lazy" decoding="async" alt="service6" className="" height="340" src="/assets/images/sections/woman-lunge-exercise.webp" title="service6" width="598" />
                                  {" "}
                                </a>
                              </div>
                              {" "}
                              <div className="pxl-item--holder">
                                {" "}
                                <h4 className="pxl-item--title">
                                  {" "}
                                  <a href="#">
                                    {"WEIGHLOSS PROGRAM"}
                                  </a>
                                </h4>
                                {" "}
                                <svg className="pxl-item--svg-stroke" strokeWidth="1.2">
                                  <text className="pxl-item-text--svg-stroke" x="50%" dominantBaseline="middle" textAnchor="middle" y="50%">
                                    {" 06 "}
                                  </text>
                                </svg>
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
