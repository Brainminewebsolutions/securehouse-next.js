import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SectionalGarageDoors from "@/components/garage-doors/sectional-garage-doors/SectionalGarageDoors";
import Row4 from "@/components/garage-doors/sectional-garage-doors/Row4";
import SectionalGarageDoorsGallery from "@/components/garage-doors/sectional-garage-doors/SectionalGarageDoorsGallery";
import LetsSecurePropertyTogether from "@/components/garage-doors/sectional-garage-doors/LetsSecurePropertyTogether";
import SectionalContent from "@/components/garage-doors/sectional-garage-doors/SectionalContent";
import { DEFAULT_OG_IMAGE } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "Sectional Garage Doors Supplier UK | Secure House",
  description: "Insulated, secure sectional garage doors made to measure. Speak to a trusted sectional garage door seller about supply and fitting. Get a free quote.",
  alternates: {
    canonical:
      "https://secure-house.co.uk/garage-doors/sectional-garage-doors/",
  },
  openGraph: {
    title: "Sectional Garage Doors Supplier UK | Secure House",
    description: "Insulated, secure sectional garage doors made to measure. Speak to a trusted sectional garage door seller about supply and fitting. Get a free quote.",
    url: "https://secure-house.co.uk/garage-doors/sectional-garage-doors/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sectional Garage Doors Supplier UK | Secure House",
    description: "Insulated, secure sectional garage doors made to measure. Speak to a trusted sectional garage door seller about supply and fitting. Get a free quote.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function Page() {
  return (
    <div
      className="wp-singular page-template page-template-100-width page-template-100-width-php page page-id-2196 page-child parent-pageid-2124 wp-theme-Avada edd-js-none fusion-image-hovers fusion-pagination-sizing fusion-button_type-flat fusion-button_span-yes fusion-button_gradient-linear avada-image-rollover-circle-no avada-image-rollover-yes avada-image-rollover-direction-fade fusion-body ltr no-tablet-sticky-header no-mobile-sticky-header no-mobile-slidingbar fusion-disable-outline fusion-sub-menu-fade mobile-logo-pos-left layout-wide-mode avada-has-boxed-modal-shadow-none layout-scroll-offset-full avada-has-zero-margin-offset-top fusion-top-header menu-text-align-center mobile-menu-design-modern fusion-show-pagination-text fusion-header-layout-v6 avada-responsive avada-footer-fx-none avada-menu-highlight-style-bar fusion-search-form-classic fusion-main-menu-search-dropdown fusion-avatar-square avada-sticky-shrinkage avada-blog-layout-large avada-blog-archive-layout-large avada-header-shadow-no avada-menu-icon-position-left avada-has-mainmenu-dropdown-divider avada-has-header-100-width avada-has-mobile-menu-search avada-has-main-nav-search-icon avada-has-100-footer avada-has-titlebar-hide avada-header-border-color-full-transparent avada-social-full-transparent avada-has-pagination-padding avada-flyout-menu-direction-fade avada-ec-views-v1 awb-link-decoration"
      suppressHydrationWarning
    >
      <JsonLd path="/garage-doors/sectional-garage-doors/" />
      <link key="pl2" rel="stylesheet" href="/legacy-assets/uploads/fusion-styles/204df758eb3b02ccb4b196bc9ff47862.min.css" />
      <link key="pl3" rel="stylesheet" href="https://fonts.googleapis.com/css?family=Megrim" />
      <div
        id="boxed-wrapper"
      >
        <div
          className="fusion-wrapper"
          id="wrapper"
        >
          <main
            className="clearfix width-100"
            id="main"
          >
            <div
              className="fusion-row"
              style={{ maxWidth: '100%' } as unknown as React.CSSProperties}
            >
              <section
                className="full-width"
                id="content"
              >
                <div
                  className="post-2196 page type-page status-publish has-post-thumbnail hentry"
                  id="post-2196"
                >
                  <div
                    className="post-content"
                  >
      <SectionalGarageDoors />
      <Row4 />
      <SectionalContent />
      <SectionalGarageDoorsGallery />
      <LetsSecurePropertyTogether />
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
