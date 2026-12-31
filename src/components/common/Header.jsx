import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
const logo = '/assets/images/logo/impact-fitness-logo.webp';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import GoogleIcon from '@mui/icons-material/Google';
import InstagramIcon from '@mui/icons-material/Instagram';
export default function Header() {
  const { key } = useLocation();

  // Close the mobile menu after every navigation
  useEffect(() => {
    document
      .querySelectorAll('.pxl-header-menu, .pxl-nav-mobile-button, .pxl-header-menu-backdrop')
      .forEach((el) => el.classList.remove('active'));

    document.body.classList.remove('body-overflow');
    document.body.style.overflow = '';
  }, [key]);

  return (
    <>
      <header id="pxl-header-elementor" className="is-sticky">

        <div className="pxl-header-layout-main px-header--transparent">
  
          <div className="pxl-header-content">
    
            <div className="row">
      
              <div className="col-12">
        
                <div data-layout-type="media-post" data-layout-id="6627" className="page-layout layout-6627">
          
                  <section className="content-section layout-top-section block block-header-row-1 layout-section-stretched layout-section-full_width backdrop-filter layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-full-content-with-space-none pxl-section-smoke_particles-no pxl-bg-color-none pxl-section-overlay-none pxl-column-overflow-hidden-no" data-id="header-row-1" data-element_type="section" data-e-type="section" data-settings={"{\"stretch_section\":\"section-stretched\",\"background_background\":\"classic\"}"}>
            
                    <div className="section-container layout-column-gap-extended ">
              
                      <div className="content-column layout-col-66 layout-top-column block block-header-column-1 pxl-column-none pxl-section-offset-none" data-id="header-column-1" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-link-1 layout-widget layout-widget-pxl_link" data-id="header-link-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_link.default">
                    
                            <div className="widget-content">
                      
                              <ul id="pxl-link-pxl_link-header-link-1-9676" className="pxl-link pxl-link-l1  style-line type-horizontal" data-wow-delay="ms">
                        
                                
                        
                                <li>
                          
                                  <a className="" href="tel:+919904824301">
                            
                                   < PhoneOutlinedIcon />
                            
                                    <span>
                                      +91 99048 24301
                                    </span>
                            
                                  </a>
                                </li>
                        
                                <li>
                          
                                  <a className="" href="https://share.google/EqrKqN1MRF5QX9wF0">
                            
                                    <LocationOnOutlinedIcon/>
                            
                                    <span>
                                      IMPACT FITNESS, Jyoti Tower, Near Haria School, Ranjit Nagar, Jamnagar, Gujarat 361006.
                                    </span>
                            
                                  </a>
                                </li>
                        
                              </ul>
                      
                            </div>
                    
                          </div>
                  
                        </div>
                
                      </div>
              
                      <div className="content-column layout-col-33 layout-top-column block block-header-column-2 pxl-column-none pxl-section-offset-none" data-id="header-column-2" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-icon-1 layout-widget layout-widget-pxl_icon" data-id="header-icon-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-icon1 style-default  " data-wow-delay="ms">
                        
                                <a href="https://www.instagram.com/impact_fitnes" className="social_media">
                                  < InstagramIcon />
                                </a>
                        
                                <a  href="https://share.google/EqrKqN1MRF5QX9wF0" className="social_media">
                          
                                  <GoogleIcon />
                          
                                </a>
                        
                                
                              </div>
                      
                            </div>
                    
                          </div>
                  
                        </div>
                
                      </div>
              
                    </div>
            
                  </section>
          
                  <section className="content-section layout-top-section block block-header-row-2 layout-section-full_width layout-section-stretched layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-full-content-with-space-none pxl-section-smoke_particles-no pxl-bg-color-none pxl-section-overlay-none pxl-column-overflow-hidden-no" data-id="header-row-2" data-element_type="section" data-e-type="section" data-settings={"{\"stretch_section\":\"section-stretched\",\"background_background\":\"classic\"}"}>
            
                    <div className="section-container layout-column-gap-extended ">
              
                      <div className="content-column layout-col-25 layout-top-column block block-header-column-3 pxl-column-none pxl-section-offset-none" data-id="header-column-3" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-logo-1 layout-widget layout-widget-pxl_logo" data-id="header-logo-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_logo.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-logo " data-wow-delay="ms">
                                <Link to="/">
                                  <img alt="logo" className="attachment-full" height="63" src={logo} width="271" />
                                </Link>
                              </div>
                      
                            </div>
                    
                          </div>
                  
                        </div>
                
                      </div>
              
                      <div className="content-column layout-col-50 layout-top-column block block-header-column-4 pxl-column-none pxl-section-offset-none" data-id="header-column-4" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-menu-1 layout-widget__width-auto layout-widget-laptop__width-inherit layout-widget layout-widget-pxl_menu" data-id="header-menu-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_menu.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-nav-menu pxl-nav-menu1 fr-style-default show-effect-slideup sub-style-default">
                        
                                <div className="menu-menu-one-page-container">
                          
                                  <ul id="menu-menu-one-page" className="pxl-menu-primary clearfix">
                            
                                    <li id="menu-item-6618" className="menu-item menu-item-type-custom menu-item-object-custom pxl-megamenu menu-item-6618">
                                      <Link to="/">Home</Link>
                              
                                      
                                    </li>
                            
                                    <li id="menu-item-6619" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6619">
                                    <Link to="/about">About</Link>
                                    </li>
                            
                                    <li id="menu-item-6620" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6620">
                                    <Link to="/services">Services</Link>
                                    </li>
                            
                                    <li id="menu-item-6622" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6622">
                                    <Link to="/membership">Membership</Link>
                                    </li>
                            
                                    <li id="menu-item-6621" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6621">
                                    <Link to="/supliments">Supplements</Link>
                                    </li>
                            
                                    <li id="menu-item-6623" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6623">
                                    <Link to="/contact">Contact</Link>
                                    </li>
                            
                                  </ul>
                          
                                </div>
                        
                              </div>
                      
                            </div>
                    
                          </div>
                  
                        </div>
                
                      </div>
              
                      <div className="content-column layout-col-25 layout-top-column block block-header-column-5 pxl-column-none pxl-section-offset-none" data-id="header-column-5" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-button-1 layout-widget__width-initial layout-widget-laptop__width-initial button-menu layout-widget layout-widget-pxl_button" data-id="header-button-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_button.default">
                    
                            <div className="widget-content">
                      
                              <div id="pxl-pxl_button-header-button-1-4802" className="pxl-button">
                        
                                <a href="tel:+919904824301" className="btn pxl-icon-active btn-primary  pxl-icon--left" data-wow-delay="ms">
                          
                                  <span className="pxl--btn-text pxl-wobble" data-animation="pxl-xspin">
                            
                                    <span>
                                      J
                                    </span>
                                    <span>
                                      O
                                    </span>
                                    <span>
                                      I
                                    </span>
                                    <span>
                                      N
                                    </span>
                                    <span>
                                      {" "}
                                    </span>
                                    <span>
                                      U
                                    </span>
                                    <span>
                                      S
                                    </span>
                                    <span>
                                      {" "}
                                    </span>
                                    <span>
                                      T
                                    </span>
                                    <span>
                                      O
                                    </span>
                                    <span>
                                      D
                                    </span>
                                    <span>
                                      A
                                    </span>
                                    <span>
                                      Y
                                    </span>
                                    <span>
                                      {" "}
                                    </span>
                            
                                  </span>
                          
                                </a>
                              </div>
                      
                            </div>
                    
                          </div>
                  
                          <div className="block block-header-hidden-panel-1 layout-widget__width-auto layout-widget layout-widget-pxl_hidden_panel" data-id="header-hidden-panel-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_hidden_panel.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-hidden-panel-button pxl-anchor-button pxl-cursor--cta style-2">
                        
                                <div className="pxl-icon-square">
                          
                                  <span />
                          
                                  <span />
                          
                                  <span />
                                </div>
                        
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

        <div className="pxl-header-layout-sticky pxl-onepage-sticky pxl-sticky-stb">
  
          <div className="container">
    
            <div className="row">
      
              <div className="col-12">
        
                <div data-layout-type="media-post" data-layout-id="6633" className="page-layout layout-6633">
          
                  <section className="content-section layout-top-section block block-header-row-3 layout-section-full_width layout-section-stretched layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-full-content-with-space-none pxl-section-smoke_particles-no pxl-bg-color-none pxl-section-overlay-none pxl-column-overflow-hidden-no" data-id="header-row-3" data-element_type="section" data-e-type="section" data-settings={"{\"stretch_section\":\"section-stretched\",\"background_background\":\"classic\"}"}>
            
                    <div className="section-container layout-column-gap-extended ">
              
                      <div className="content-column layout-col-25 layout-top-column block block-header-column-6 pxl-column-none pxl-section-offset-none" data-id="header-column-6" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-logo-2 layout-widget layout-widget-pxl_logo" data-id="header-logo-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_logo.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-logo " data-wow-delay="ms">

                                <Link to="/">
                                <img alt="" className="attachment-full" height="63" src={logo} width="271" />
                                </Link>
                              </div>
                      
                            </div>
                    
                          </div>
                  
                        </div>
                
                      </div>
              
                      <div className="content-column layout-col-50 layout-top-column block block-header-column-7 pxl-column-none pxl-section-offset-none" data-id="header-column-7" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-menu-2 layout-widget__width-auto layout-widget-laptop__width-inherit layout-widget layout-widget-pxl_menu" data-id="header-menu-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_menu.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-nav-menu pxl-nav-menu1 fr-style-default show-effect-slideup sub-style-default">
                        
                                <div className="menu-menu-one-page-container">
                          
                                  <ul id="menu-menu-one-page-1" className="pxl-menu-primary clearfix">
                            
                                    <li className="menu-item menu-item-type-custom menu-item-object-custom pxl-megamenu menu-item-6618">
                                    <Link to="/">Home</Link>
                              
                                    </li>
                            
                                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6619">
                                    <Link to="/about">About</Link>
                                    </li>
                            
                                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6620">
                                    <Link to="/services">Services</Link>
                                    </li>
                            
                                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6622">
                                    <Link to="/membership">Membership</Link>
                                    </li>
                            
                                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6621">
                                    <Link to="/supliments">Supplements</Link>
                                    </li>
                            
                                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-6623">
                                    <Link to="/contact">Contact</Link>
                                    </li>
                            
                                  </ul>
                          
                                </div>
                        
                              </div>
                      
                            </div>
                    
                          </div>
                  
                        </div>
                
                      </div>
              
                      <div className="content-column layout-col-25 layout-top-column block block-header-column-8 pxl-column-none pxl-section-offset-none" data-id="header-column-8" data-element_type="column" data-e-type="column">
                
                        <div className="layout-widget-wrap block-populated">
                  
                          <div className="block block-header-button-2 layout-widget__width-auto layout-widget-laptop__width-initial button-menu layout-widget layout-widget-pxl_button" data-id="header-button-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_button.default">
                    
                            <div className="widget-content">
                      
                              <div id="pxl-pxl_button-header-button-2-5600" className="pxl-button">
                        
                                <a href="#" className="btn pxl-icon-active btn-primary  pxl-icon--left" data-wow-delay="ms">
                          
                                  <span className="pxl--btn-text pxl-wobble" data-animation="pxl-xspin">
                            
                                    <span>
                                      J
                                    </span>
                                    <span>
                                      O
                                    </span>
                                    <span>
                                      I
                                    </span>
                                    <span>
                                      N
                                    </span>
                                    <span>
                                      {" "}
                                    </span>
                                    <span>
                                      U
                                    </span>
                                    <span>
                                      S
                                    </span>
                                    <span>
                                      {" "}
                                    </span>
                                    <span>
                                      T
                                    </span>
                                    <span>
                                      O
                                    </span>
                                    <span>
                                      D
                                    </span>
                                    <span>
                                      A
                                    </span>
                                    <span>
                                      Y
                                    </span>
                                    <span>
                                      {" "}
                                    </span>
                            
                                  </span>
                          
                                </a>
                              </div>
                      
                            </div>
                    
                          </div>
                  
                          <div className="block block-header-hidden-panel-2 layout-widget__width-auto layout-widget layout-widget-pxl_hidden_panel" data-id="header-hidden-panel-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_hidden_panel.default">
                    
                            <div className="widget-content">
                      
                              <div className="pxl-hidden-panel-button pxl-anchor-button pxl-cursor--cta style-2">
                        
                                <div className="pxl-icon-square">
                          
                                  <span />
                          
                                  <span />
                          
                                  <span />
                                </div>
                        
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

        <div id="pxl-header-mobile" className="style-dark">
  
          <div id="pxl-header-main" className="pxl-header-main">
    
            <div className="container">
      
              <div className="row">
        
                <div className="pxl-header-branding">
        
                  <Link to="/" title="Impact" rel="home">
                    <img src={logo} alt="Impact Fitness" />
                  </Link>
                </div>
        
                <div className="pxl-header-menu">
          
                  <div className="pxl-header-menu-scroll">
            
                    <div className="pxl-menu-close pxl-hide-xl pxl-close" />
            
                    <div className="pxl-logo-mobile pxl-hide-xl">
              
                    <Link to="/" title="Impact" rel="home">
                    <img src={logo} alt="Impact Fitness" />
                  </Link>
                    </div>
            
                    <div className="pxl-header-mobile-search pxl-hide-xl">
              
                      <form role="search" method="get" action="#">
                
                        <input type="text" placeholder="Search..." name="s" className="search-field" />
                
                        <button type="submit" className="search-submit">
                          <i className="caseicon-search" />
                        </button>
                      </form>
              
                    </div>
            
                    <nav className="pxl-header-nav">
              
                      <ul id="menu-menu-main" className="pxl-menu-primary clearfix">
                
                        <li id="menu-item-45" className="menu-item menu-item-type-custom menu-item-object-custom pxl-megamenu menu-item-45">
                          <Link to="/"><span>Home</span> </Link>
                          
                  
                        </li>
                
                        <li id="menu-item-53" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-53">
                          <Link to="/about"><span>
                              About
                            </span></Link>
                  
                  
                        </li>
                
                        <li id="menu-item-54" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-54">
                         
                          <Link to="/services"><span>
                            Services
                            </span></Link>
                
                  
                        </li>
                
                        <li id="menu-item-55" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-55">
                         
                          <Link to="/membership"><span>
                            Membership
                            </span></Link>
                  
                          
                  
                        </li>
                
                        <li id="menu-item-57" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-57">
                          
                          <Link to="/supliments"><span>
                            Supplements
                            </span></Link>
                  
                          
                  
                        </li>
                
                        <li id="menu-item-945" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-945">
                    
                          <Link to="/contact"><span>
                            Contact
                            </span></Link>
                  
                        </li>
                
                      </ul>
              
                    </nav>
            
                  </div>
          
                </div>
        
                <div className="pxl-header-menu-backdrop" />
        
              </div>
      
            </div>
    
            <div id="pxl-nav-mobile">
      
              <div className="pxl-nav-mobile-button">
                <span />
              </div>
      
            </div>
    
          </div>
  
        </div>

      </header>
    </>
  );
}
