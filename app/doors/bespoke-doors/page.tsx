import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/doors/bespoke-doors/Hero";
import HeroButtons from "@/components/doors/bespoke-doors/HeroButtons";
import Breadcrumb from "@/components/doors/bespoke-doors/Breadcrumb";
import BespokeContent from "@/components/doors/bespoke-doors/BespokeContent";
import { DEFAULT_OG_IMAGE } from "../../../lib/seo";

// Hero, buttons and breadcrumb use the Avada markup shared by /doors/* pages;
// the body is built from components/seo-content/SeoBlocks.

const TITLE = "Bespoke Doors and Front Door Manufacturers | Secure House";
const DESCRIPTION =
  "Bespoke front doors made to your size, style and security level by specialist UK door manufacturers. See our process and projects. Free consultation today.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://secure-house.co.uk/doors/bespoke-doors/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://secure-house.co.uk/doors/bespoke-doors/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function Page() {
  return (
    <div
      className="wp-singular page-template page-template-100-width page-template-100-width-php page wp-theme-Avada edd-js-none fusion-image-hovers fusion-pagination-sizing fusion-button_type-flat fusion-button_span-yes fusion-button_gradient-linear avada-image-rollover-circle-no avada-image-rollover-yes avada-image-rollover-direction-fade fusion-body ltr no-tablet-sticky-header no-mobile-sticky-header no-mobile-slidingbar fusion-disable-outline fusion-sub-menu-fade mobile-logo-pos-left layout-wide-mode avada-has-boxed-modal-shadow-none layout-scroll-offset-full avada-has-zero-margin-offset-top fusion-top-header menu-text-align-center mobile-menu-design-modern fusion-show-pagination-text fusion-header-layout-v6 avada-responsive avada-footer-fx-none avada-menu-highlight-style-bar fusion-search-form-classic fusion-main-menu-search-dropdown fusion-avatar-square avada-sticky-shrinkage avada-blog-layout-large avada-blog-archive-layout-large avada-header-shadow-no avada-menu-icon-position-left avada-has-mainmenu-dropdown-divider avada-has-header-100-width avada-has-mobile-menu-search avada-has-main-nav-search-icon avada-has-100-footer avada-has-titlebar-hide avada-header-border-color-full-transparent avada-social-full-transparent avada-has-pagination-padding avada-flyout-menu-direction-fade avada-ec-views-v1 awb-link-decoration"
      suppressHydrationWarning
    >
      <JsonLd path="/doors/bespoke-doors/" />
      <link rel="preload" href="/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/playfair-display-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link key="pl2" rel="stylesheet" href="/legacy-assets/page-css/bespoke-doors.css" />
      <div id="boxed-wrapper">
        <div className="fusion-wrapper" id="wrapper">
          <main className="clearfix width-100" id="main">
            <div
              className="fusion-row"
              style={{ maxWidth: '100%' } as unknown as React.CSSProperties}
            >
              <section className="full-width" id="content">
                <div className="page type-page status-publish hentry">
                  <div className="post-content">
      <Hero />
      <HeroButtons />
      <Breadcrumb />
      <BespokeContent />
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
