import Footer from '../components/common/Footer';
import Header from '../components/common/Header';
const logo = '/assets/images/logo/impact-fitness-logo.webp';
import InstagramIcon from '@mui/icons-material/Instagram';
import GoogleIcon from '@mui/icons-material/Google';

export default function MainLayout({ children }) {
  return (
    <>
    
      <div id="pxl-wapper" className="pxl-wapper">
      
        <div id="pxl-loadding" className="pxl-loader style-event">
        
          <div className="pxl-loader-effect">
          
            <div className="loader_line" />
          
          </div>
        
        </div>
      
        <Header />
      
        <div id="pxl-main">
        
          <div className="section-container">
          
            <div className="row pxl-content-wrap no-sidebar">
            
              <div id="pxl-content-area" className="pxl-content-area pxl-content-page col-12">
              
                <main id="pxl-content-main">{children}</main>
              
              </div>
            
            </div>
          
          </div>
        
        </div>
      
        <Footer />
      
        <a className="pxl-scroll-top" href="#">
          <i className="caseicon-long-arrow-right-three" />
        </a>
      
        <div className="pxl-cursor pxl-js-cursor style-default">
        
          <div className="pxl-cursor-wrapper">
          
            <div className="pxl-cursor--follower pxl-js-follower" />
          
            <div className="pxl-cursor--label pxl-js-label" />
          
            <div className="pxl-cursor--drap pxl-js-drap" />
          
            <div className="pxl-cursor--icon pxl-js-icon" />
          
          </div>
        
        </div>
      
        <div className="pxl-cursor-section" />
      
        <div id="pxl-hidden-panel-popup" className="pxl-popup-wrap">
        
          <div className="pxl-item--overlay pxl-cursor--cta" />
        
          <div className="pxl-item--conent header-dark-panel">
          
            <div className="pxl-item--close pxl-close pxl-cursor--cta" />
          
            <div className="pxl-conent-elementor">
            
              <div data-layout-type="media-post" data-layout-id="95" className="page-layout layout-95">
              
                <section className="content-section layout-top-section block block-layout-row-1 layout-section-boxed layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-section-smoke_particles-no pxl-bg-color-none pxl-section-overlay-none pxl-column-overflow-hidden-no" data-id="layout-row-1" data-element_type="section" data-e-type="section">
                
                  <div className="section-container layout-column-gap-default ">
                  
                    <div className="content-column layout-col-100 layout-top-column block block-layout-column-1 pxl-column-none pxl-section-offset-none" data-id="layout-column-1" data-element_type="column" data-e-type="column">
                    
                      <div className="layout-widget-wrap block-populated">
                      
                        <div className="block block-layout-image-1 layout-widget layout-widget-pxl_image" data-id="layout-image-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_image.default">
                        
                          <div className="widget-content">
                          
                            <div id="pxl_image-layout-image-1-8533" className="pxl-image-single  style-default " data-wow-delay="ms">
                            
                              <div className="pxl-item--inner " data-wow-delay="120ms">
                              
                                <div className="pxl-item--image">
                                
                                  <a href="#">
                                  
                                    <img alt="" className="sidebar_logo no-lazyload attachment-full" height="53" src={logo} width="100" />
                                  
                                  </a>
                                </div>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-text-editor-1 layout-widget layout-widget-pxl_text_editor" data-id="layout-text-editor-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_text_editor.default">
                        
                          <div className="widget-content">
                          
                            <div className="pxl-text-editor">
                            
                              <div className="pxl-item--inner " data-wow-delay="ms">
                              
                                <p>
                                Impact Fitness is your destination for strength, fitness, and a healthier lifestyle, offering expert guidance and modern workout facilities.
                                </p>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-heading-1 layout-widget layout-widget-pxl_heading" data-id="layout-heading-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_heading.default">
                        
                          <div className="widget-content">
                          
                            <div id="pxl-pxl_heading-layout-heading-1-5989" className="pxl-heading">
                            
                              <div className="pxl-heading--inner pxl-heading--top">
                              
                                <span className="icon-heading top">
                                
                                  <svg xmlns="http://www.w3.org/2000/svg" width="35" height="10" viewBox="0 0 35 10" fill="none">
                                    <path d="M15.1107 0H10.1259L0.954102 9.06122H5.93894L15.1107 0Z" fill="#FF4D24" />
                                    <path d="M24.7416 0H19.7567L10.585 9.06122H15.5698L24.7416 0Z" fill="#FF4D24" />
                                    <path d="M34.3724 0H29.3833L20.2158 9.06122H25.1964L34.3724 0Z" fill="#FF4D24" />
                                  </svg>
                                
                                </span>
                              
                                <h6 className="pxl-item--title  " data-wow-delay="ms">
                                  {" Contact us "}
                                </h6>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-icon-box-1 layout-widget layout-widget-pxl_icon_box" data-id="layout-icon-box-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                        
                          <div className="widget-content">
                          
                            <div className="pxl-icon-box pxl-icon-box1 style-2 " data-wow-delay="ms">
                            
                              <div className="pxl-item--inner">
                              
                                <div className="pxl-item--icon pxl-mr-20">
                                
                                  <i aria-hidden="true" className="fal fa-phone-rotary" />
                                </div>
                              
                                <div className="pxl-icon--number" />
                              
                                <div className="pxl-item--holder">
                                
                                  <p className="pxl-item--title el-empty">
                                    Phone
                                  </p>
                                
                                  <div className="pxl-item--description el-empty">
                                  +91 99048 24301
                                  </div>
                                
                                </div>
                              
                                <div className="pxl-item--link">
                                  <a href="tel:+919904824301">
                                    <i className="flaticon-right-chevron rtl-icon" />
                                  </a>
                                </div>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-icon-box-2 layout-widget layout-widget-pxl_icon_box" data-id="layout-icon-box-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                        
                          <div className="widget-content">
                          
                            <div className="pxl-icon-box pxl-icon-box1 style-2 " data-wow-delay="ms">
                            
                              <div className="pxl-item--inner">
                              
                                <div className="pxl-item--icon pxl-mr-20">
                                
                                  <i aria-hidden="true" className="fal fa-envelope" />
                                </div>
                              
                                <div className="pxl-icon--number" />
                              
                                <div className="pxl-item--holder">
                                
                                  <p className="pxl-item--title el-empty">
                                    Email
                                  </p>
                                
                                  <div className="pxl-item--description el-empty">
                                  tikadiyakishan@gmail.com
                                  </div>
                                
                                </div>
                              
                                <div className="pxl-item--link">
                                  <a href="mailto:tikadiyakishan@gmail.com">
                                    <i className="flaticon-right-chevron rtl-icon" />
                                  </a>
                                </div>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-icon-box-3 layout-widget layout-widget-pxl_icon_box" data-id="layout-icon-box-3" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                        
                          <div className="widget-content">
                          
                            <div className="pxl-icon-box pxl-icon-box1 style-2 " data-wow-delay="ms">
                            
                              <div className="pxl-item--inner">
                              
                                <div className="pxl-item--icon pxl-mr-20">
                                
                                  <i aria-hidden="true" className="fal fa-map-marker-alt" />
                                </div>
                              
                                <div className="pxl-icon--number" />
                              
                                <div className="pxl-item--holder">
                                
                                  <p className="pxl-item--title el-empty">
                                    Address
                                  </p>
                                
                                  <div className="pxl-item--description el-empty">
                                  IMPACT FITNESS, Jyoti Tower, Near Haria School, Ranjit Nagar, Jamnagar, Gujarat 361006.
                                  </div>
                                
                                </div>
                              
                                <div className="pxl-item--link">
                                  <a href="https://share.google/EYmvrKZMsVLGP0kwW">
                                    <i className="flaticon-right-chevron rtl-icon" />
                                  </a>
                                </div>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-heading-2 layout-widget layout-widget-pxl_heading" data-id="layout-heading-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_heading.default">
                        
                          <div className="widget-content">
                          
                            <div id="pxl-pxl_heading-layout-heading-2-9050" className="pxl-heading">
                            
                              <div className="pxl-heading--inner pxl-heading--top">
                              
                                <span className="icon-heading top">
                                
                                  <svg xmlns="http://www.w3.org/2000/svg" width="35" height="10" viewBox="0 0 35 10" fill="none">
                                    <path d="M15.1107 0H10.1259L0.954102 9.06122H5.93894L15.1107 0Z" fill="#FF4D24" />
                                    <path d="M24.7416 0H19.7567L10.585 9.06122H15.5698L24.7416 0Z" fill="#FF4D24" />
                                    <path d="M34.3724 0H29.3833L20.2158 9.06122H25.1964L34.3724 0Z" fill="#FF4D24" />
                                  </svg>
                                
                                </span>
                              
                                <h6 className="pxl-item--title  " data-wow-delay="ms">
                                  {" Stay Connected "}
                                </h6>
                              
                              </div>
                            
                            </div>
                          
                          </div>
                        
                        </div>
                      
                        <div className="block block-layout-icon-1 layout-widget layout-widget-pxl_icon" data-id="layout-icon-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon.default">
                        
                          <div className="widget-content">
                          
                            <div className="pxl-icon1 style-default  " data-wow-delay="ms">
                            
                              <a className="layout-repeater-item-layout-item-1" href="https://www.instagram.com/impact_fitnes">
                              
                                < InstagramIcon />
                              
                              </a>
                              <a className="layout-repeater-item-layout-item-1" href="https://maps.app.goo.gl/TLjMXGGxFvZ2ou6HA?g_st=ac">
                              
                                < GoogleIcon />
                              
                              </a>
                            
                              
                            </div>
                          
                          </div>
                        
                        </div>
                      
                      </div>
                    
                    </div>
                  
                  </div>
                
                </section>
              
              </div>
            
            </div>
          
          </div>
        
        </div>
      
      </div>
    
      
      <div className="woosc-popup woosc-search">
      
        <div className="woosc-popup-inner">
        
          <div className="woosc-popup-content">
          
            <div className="woosc-popup-content-inner">
            
              <div className="woosc-popup-close" />
            
              <div className="woosc-search-input">
              
                <label htmlFor="woosc_search_input" />
                <input type="search" id="woosc_search_input" placeholder="Type any keyword to search..." />
              </div>
            
              <div className="woosc-search-result" />
            
            </div>
          
          </div>
        
        </div>
      
      </div>
    
      <div className="woosc-popup woosc-settings">
      
        <div className="woosc-popup-inner">
        
          <div className="woosc-popup-content">
          
            <div className="woosc-popup-content-inner">
            
              <div className="woosc-popup-close" />
            
              <ul className="woosc-settings-tools">
              
                <li>
                
                  <label>
                    <input type="checkbox" className="woosc-settings-tool" value="hide_similarities" id="woosc_hide_similarities" />
                    {" Hide similarities "}
                  </label>
                </li>
              
                <li>
                
                  <label>
                    <input type="checkbox" className="woosc-settings-tool" value="highlight_differences" id="woosc_highlight_differences" />
                    {" Highlight differences "}
                  </label>
                </li>
              
              </ul>
              {" Select the fields to be shown. Others will be hidden. Drag and drop to rearrange the order. "}
              <ul className="woosc-settings-fields">
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="m8wp" defaultChecked />
                  <span className="move">
                    Image
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="nsfh" defaultChecked />
                  <span className="move">
                    SKU
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="uzn3" defaultChecked />
                  <span className="move">
                    Rating
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="c5rf" defaultChecked />
                  <span className="move">
                    Price
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="b1ma" defaultChecked />
                  <span className="move">
                    Stock
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="d0co" defaultChecked />
                  <span className="move">
                    Availability
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="mtbs" defaultChecked />
                  <span className="move">
                    Add to cart
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="eja2" defaultChecked />
                  <span className="move">
                    Description
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="36g2" defaultChecked />
                  <span className="move">
                    Content
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="u2yg" defaultChecked />
                  <span className="move">
                    Weight
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="q03r" defaultChecked />
                  <span className="move">
                    Dimensions
                  </span>
                </li>
              
                <li className="woosc-settings-field-li">
                  <input type="checkbox" className="woosc-settings-field" value="xdww" defaultChecked />
                  <span className="move">
                    Additional information
                  </span>
                </li>
              
              </ul>
            
            </div>
          
          </div>
        
        </div>
      
      </div>
    
      <div className="woosc-popup woosc-share">
      
        <div className="woosc-popup-inner">
        
          <div className="woosc-popup-content">
          
            <div className="woosc-popup-content-inner">
            
              <div className="woosc-popup-close" />
            
              <div className="woosc-share-content" />
            
            </div>
          
          </div>
        
        </div>
      
      </div>
    
      <div id="woosc-area" className="woosc-area woosc-bar-bottom woosc-bar-right woosc-bar-hide-closed-no woosc-bar-click-outside-yes woosc-hide-checkout" data-bg-color="#292a30" data-btn-color="#00a0d2">
      
        <div className="woosc-inner">
        
          <div className="woosc-table">
          
            <div className="woosc-table-inner">
            
              <a href="#close" id="woosc-table-close" className="woosc-table-close hint--left" aria-label="Close">
                <span className="woosc-table-close-icon" />
              </a>
            
              <div className="woosc-table-items" />
            
            </div>
          
          </div>
        
          <div className="woosc-bar">
          
            <div className="woosc-bar-notice">
              {" Click outside to hide the comparison bar"}
            </div>
          
            <a href="#print" className="woosc-bar-print hint--top" aria-label="Print" />
          
            <a href="#share" className="woosc-bar-share hint--top" aria-label="Share" />
          
            <a href="#search" className="woosc-bar-search hint--top" aria-label="Add product" />
          
            <div className="woosc-bar-items" />
          
            <div className="woosc-bar-btn woosc-bar-btn-text">
            
              <div className="woosc-bar-btn-icon-wrapper">
              
                <div className="woosc-bar-btn-icon-inner">
                  <span />
                  <span />
                  <span />
                </div>
              
              </div>
              {" Compare"}
            </div>
          
          </div>
        
        </div>
      
      </div>
    
      <div id="woosw_wishlist" className="woosw-popup woosw-popup-center" />
    
    
    
    </>
  );
}
