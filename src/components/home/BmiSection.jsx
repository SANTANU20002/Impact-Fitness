
export default function BmiSection() {
  return (
    <>
      <section className="content-section layout-top-section block block-bmi-row-1 layout-section-stretched pxl-section-smoke_particles-yes pxl-section-overlay-image layout-section-boxed layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-bg-color-none pxl-column-overflow-hidden-no" data-id="bmi-row-1" data-element_type="section" data-e-type="section" data-settings={"{\"stretch_section\":\"section-stretched\"}"}>
        {" "}
        <div className="pxl-overlay--image bg-image bg-top-red-glow" data-parallax="[]" />
        <canvas className="smoke-canvas" id="smoke-canvas6b2ce3ebd003a" />
        {" "}
        <div className="section-container layout-column-gap-extended ">
          {" "}
          <div className="content-column layout-col-100 layout-top-column block block-bmi-column-1 pxl-column-none pxl-section-offset-none" data-id="bmi-column-1" data-element_type="column" data-e-type="column">
            {" "}
            <div className="layout-widget-wrap block-populated">
              {" "}
              <div className="block block-bmi-heading-1 layout-widget layout-widget-pxl_heading" data-id="bmi-heading-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_heading.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div id="pxl-pxl_heading-bmi-heading-1-5465" className="pxl-heading">
                    {" "}
                    <div className="pxl-heading--inner pxl-heading--top">
                      {" "}
                      <span className="icon-heading top">
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="18" viewBox="0 0 64 18" fill="none">
                          <path d="M27.4791 0.857422H18.0483L0.696289 18.0003H10.1271L27.4791 0.857422Z" fill="#FF4D24" />
                          <path d="M45.6998 0.857422H36.269L18.917 18.0003H28.3478L45.6998 0.857422Z" fill="#FF4D24" />
                          <path d="M63.9195 0.857422H54.4806L37.1367 18.0003H46.5594L63.9195 0.857422Z" fill="#FF4D24" />
                        </svg>
                        {" "}
                      </span>
                      {" "}
                      <h3 className="pxl-item--title  " data-wow-delay="ms">
                        {" CALCULATE YOUR BMI NOW!!"}
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="block block-bmi-bmi-calculator-1 layout-widget layout-widget-pxl_bmi_calculator" data-id="bmi-bmi-calculator-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_bmi_calculator.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className="pxl-bmi-bmr style-2">
                    {" "}
                    <div className="left-content">
                      {" "}
                      <form className="m-form">
                        {" "}
                        <div className="row ct-row">
                          {" "}
                          <div className="ct-input col-lg-6">
                            {" "}
                            <span>
                              Height / cm
                            </span>
                            {" "}
                            <input type="number" step="0.01" min="1" className="height" defaultValue="" required onInvalid={(e) => e.currentTarget.setCustomValidity("Please fill out height field")} onInput={(e) => e.currentTarget.setCustomValidity("")} placeholder="Height / cm" />
                          </div>
                          {" "}
                          <div className="ct-input col-lg-6">
                            {" "}
                            <span>
                              Weight / kg
                            </span>
                            {" "}
                            <input type="number" step="0.01" min="1" className="weight" defaultValue="" required onInvalid={(e) => e.currentTarget.setCustomValidity("Please fill out weight field")} onInput={(e) => e.currentTarget.setCustomValidity("")} placeholder="Weight / kg" />
                          </div>
                          {" "}
                          <div className="ct-input col-lg-6">
                            {" "}
                            <span>
                              Age of you
                            </span>
                            {" "}
                            <input type="number" step="1" min="1" className="age" defaultValue="" required onInvalid={(e) => e.currentTarget.setCustomValidity("Please fill out age field")} onInput={(e) => e.currentTarget.setCustomValidity("")} placeholder="Age of you" />
                          </div>
                          {" "}
                          <div className="ct-input col-lg-6">
                            {" "}
                            <span>
                              Gender
                            </span>
                            {" "}
                            <select defaultValue={""} className="gender" required onInvalid={(e) => e.currentTarget.setCustomValidity("Please select a gender")} onInput={(e) => e.currentTarget.setCustomValidity("")}>
                              <option value="">
                                Select a gender
                              </option>
                              <option value="f">
                                Female
                              </option>
                              <option value="m">
                                Male
                              </option>
                            </select>
                          </div>
                          {" "}
                          <div className="ct-input col-lg-6">
                            {" "}
                            <span>
                              Activity Factor
                            </span>
                            {" "}
                            <select defaultValue={""} className="activity" required onInvalid={(e) => e.currentTarget.setCustomValidity("Please select an activity")} onInput={(e) => e.currentTarget.setCustomValidity("")}>
                              <option value="">
                                Select an activity factor
                              </option>
                              <option value="1.2">
                                I do little or no exercise (0 - 1 time a week)
                              </option>
                              <option value="1.4">
                                I do some exercise (twice a week)
                              </option>
                              <option value="1.5">
                                I do some exercise (three times a week)
                              </option>
                              <option value="1.6">
                                I exercise regularly (4 times a week)
                              </option>
                              <option value="1.7">
                                I exercise regularly (5 times a week)
                              </option>
                              <option value="1.8">
                                I exercise regularly (6 times a week)
                              </option>
                              <option value="1.9">
                                I exercise every day, and/or I have an intense job (fire, bricklayer, etc.)
                              </option>
                            </select>
                          </div>
                          {" "}
                          <div className="ct-input col-lg-6">
                            {" "}
                            <span>
                              I want...
                            </span>
                            {" "}
                            <select defaultValue={""} className="goal" required onInvalid={(e) => e.currentTarget.setCustomValidity("Please choose an option")} onInput={(e) => e.currentTarget.setCustomValidity("")}>
                              <option value="">
                                I want (choose an option)
                              </option>
                              <option value="lose">
                                Weight Loss
                              </option>
                              <option value="gain">
                                Weight Gain
                              </option>
                            </select>
                          </div>
                          {" "}
                          <div className="ct-input col-lg-12 cms-button">
                            {" "}
                            <button type="submit" className="bmi-bmr-calc btn btn-primary pxl-wobble" data-animation="pxl-xspin">
                              CALCULATE BMI
                            </button>
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </form>
                      {" "}
                    </div>
                    {" "}
                    <div className="result-wrap font-smooth" data-chart="Underweight,Normal,Overweight,Obese">
                      {" "}
                      <div className="r-heading">
                        {" "}
                        <div className="image-wrap">
                          {" "}
                          <img decoding="async" src="/assets/images/icons/notepad-pencil.webp" alt="bmi-icon" />
                        </div>
                        {" "}
                        <span>
                          Result
                        </span>
                      </div>
                      {" "}
                      <p>
                        {" Based on the data you gave us, your BMI is: "}
                        <span className="r-item r-bmi" />
                        {", the total energy expended for someone your stature is "}
                        <span className="r-item r-bmr" />
                        {" "}
                        <mark>
                          Kcal
                        </mark>
                        {" (BMR), this is the calories your body needs per day just to survive (Energy for the brain and bodily functions), taking into account your physical activity, you will need "}
                        <span className="r-item r-tdee" />
                        {" "}
                        <mark>
                          Kcal
                        </mark>
                        {" (TDEE) perday, this is the calories your body needs per day to maintain your weight."}
                      </p>
                      {" "}
                      <p className="goal">
                        {" "}
                        <span className="g-icon">
                          {" "}
                          <i className="far fa-long-arrow-right" />
                          {" "}
                        </span>
                        {" To achieve your goal we recommend "}
                        <span className="r-item r-total" />
                        {" "}
                        <mark>
                          Kcal
                        </mark>
                        {" per day."}
                      </p>
                      {" "}
                      <div className="r-heading food">
                        {" "}
                        <div className="image-wrap">
                          {" "}
                          <img decoding="async" src="/assets/images/icons/apple-ruler-nutrition.webp" alt="bmi-icon" />
                        </div>
                        {" "}
                        <span>
                          Food
                        </span>
                      </div>
                      {" "}
                      <p>
                        {" We recommend "}
                        <span className="r-item r-protein" />
                        {" "}
                        <mark>
                          g
                        </mark>
                        {" of protein, "}
                        <span className="r-item r-fat" />
                        {" "}
                        <mark>
                          g
                        </mark>
                        {" of fat, and "}
                        <span className="r-item r-carbs" />
                        {" "}
                        <mark>
                          g
                        </mark>
                        {" of carbohydrates."}
                      </p>
                      {" "}
                      <p>
                        {" Aim for a ratio of 1/3 saturated fat (meat, milk, etc), and 2/3 unsaturated fat (fish, avocado, coconut milk)"}
                      </p>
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
